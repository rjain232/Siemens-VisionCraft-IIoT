using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Reflection;
using System.Web.Script.Serialization;
using Siemens.Engineering;
using Siemens.Engineering.HW;
using Siemens.Engineering.HW.Features;
using Siemens.Engineering.HmiUnified;
using Siemens.Engineering.HmiUnified.UI;
using Siemens.Engineering.HmiUnified.UI.Dynamization;
using Siemens.Engineering.HmiUnified.UI.Screens;

namespace ExportScreenTagBindings
{
    internal class Program
    {
        static void Main(string[] args)
        {
            AppDomain.CurrentDomain.AssemblyResolve += ResolveOpennessAssembly;
            Run(args);
        }

        private static Assembly ResolveOpennessAssembly(object sender, ResolveEventArgs args)
        {
            var requestedName = new AssemblyName(args.Name).Name;
            if (!requestedName.StartsWith("Siemens.Engineering", StringComparison.OrdinalIgnoreCase))
                return null;

            var tiaProcs = System.Diagnostics.Process.GetProcessesByName("Siemens.Automation.Portal");
            if (tiaProcs.Length > 0)
            {
                try
                {
                    var binDir = Path.GetDirectoryName(tiaProcs[0].MainModule.FileName);
                    var publicApiRoot = Path.GetFullPath(Path.Combine(binDir, "..", "PublicAPI"));
                    if (Directory.Exists(publicApiRoot))
                    {
                        foreach (var verDir in Directory.GetDirectories(publicApiRoot).OrderByDescending(d => d))
                        {
                            var candidate = Path.Combine(verDir, requestedName + ".dll");
                            if (File.Exists(candidate)) return Assembly.LoadFrom(candidate);
                        }
                    }
                }
                catch { }
            }
            return null;
        }

        static void Run(string[] args)
        {
            var processes = TiaPortal.GetProcesses();
            if (processes.Count == 0)
            {
                Console.WriteLine("ERROR: No running TIA Portal instance found.");
                return;
            }

            var proc = processes.First();
            Console.WriteLine($"Attaching to TIA Portal PID {proc.Id}...");
            using (var tia = proc.Attach())
            {
                var project = tia.Projects.FirstOrDefault();
                if (project == null)
                {
                    Console.WriteLine("ERROR: No project open in TIA Portal.");
                    return;
                }
                Console.WriteLine($"Project: {project.Name}");

                HmiSoftware hmi = null;
                foreach (var device in project.Devices)
                {
                    hmi = FindHmiSoftware(device.DeviceItems);
                    if (hmi != null) break;
                }

                if (hmi == null)
                {
                    Console.WriteLine("ERROR: No HmiSoftware (WinCC Unified) found in project.");
                    return;
                }

                Console.WriteLine($"Found HmiSoftware: {hmi.Name}, root Screens={hmi.Screens?.Count ?? 0}");
                var ser = new JavaScriptSerializer { MaxJsonLength = int.MaxValue };
                bool metaOnly = args.Contains("--meta-only");
                string exportBackupDir = null;
                for (int i = 0; i < args.Length - 1; i++)
                {
                    if (args[i] == "--export-backup") exportBackupDir = args[i + 1];
                }
                if (!metaOnly)
                {
                    var result = new Dictionary<string, Dictionary<string, List<Dictionary<string, string>>>>();
                    ProcessScreenGroup(hmi.Screens, hmi.ScreenGroups, result, exportBackupDir);

                    string outPath = Path.Combine("ImageToJSX_Agent", "schemas", "screen_widget_tag_bindings.json");
                    Directory.CreateDirectory(Path.GetDirectoryName(outPath));
                    File.WriteAllText(outPath, ser.Serialize(result));

                    int widgetCount = result.Values.Sum(w => w.Count);
                    Console.WriteLine($"Done Screens: Screens={result.Count}, WidgetsWithTags={widgetCount} -> {outPath}");
                }

                // Export HMI Discrete/Analog Alarms & TextLists
                var hmiMeta = new Dictionary<string, object>();
                try
                {
                    var dAlarms = new List<Dictionary<string, string>>();
                    foreach (var a in hmi.DiscreteAlarms)
                        dAlarms.Add(new Dictionary<string, string> { ["name"] = a.Name ?? "", ["tag"] = a.GetType().GetProperty("RaisedStateTag")?.GetValue(a)?.ToString() ?? "" });
                    var aAlarms = new List<Dictionary<string, string>>();
                    foreach (var a in hmi.AnalogAlarms)
                        aAlarms.Add(new Dictionary<string, string> { ["name"] = a.Name ?? "" });
                    var tLists = new List<string>();
                    foreach (var tl in hmi.HmiTextLists) tLists.Add(tl.Name ?? "");
                    hmiMeta["discreteAlarmsCount"] = dAlarms.Count;
                    hmiMeta["analogAlarmsCount"] = aAlarms.Count;
                    hmiMeta["textLists"] = tLists;
                    hmiMeta["discreteAlarms"] = dAlarms.Take(200).ToList();
                }
                catch { }
                string hmiMetaPath = Path.Combine("ImageToJSX_Agent", "schemas", "hmi_alarms_textlists.json");
                File.WriteAllText(hmiMetaPath, ser.Serialize(hmiMeta));
                Console.WriteLine($"Done HMI Meta -> {hmiMetaPath}");

                // Export Full Project Info (HMI Scripts, Connections, DataLogs, AlarmClasses + PLC TagTables, UDTs, Blocks, Devices)
                var fullInfo = new Dictionary<string, object>();
                try
                {
                    var scripts = new List<string>();
                    foreach (var s in hmi.Scripts) scripts.Add(s.Name ?? "");
                    var conns = new List<string>();
                    foreach (var c in hmi.Connections) conns.Add(c.Name ?? "");
                    var logs = new List<string>();
                    foreach (var l in hmi.DataLogs) logs.Add(l.Name ?? "");
                    var aClasses = new List<string>();
                    foreach (var ac in hmi.AlarmClasses) aClasses.Add(ac.Name ?? "");
                    var hmiTables = new List<string>();
                    foreach (var tt in hmi.TagTables) hmiTables.Add(tt.Name ?? "");

                    fullInfo["hmi"] = new Dictionary<string, object>
                    {
                        ["name"] = hmi.Name,
                        ["scripts"] = scripts,
                        ["connections"] = conns,
                        ["dataLogs"] = logs,
                        ["alarmClasses"] = aClasses,
                        ["tagTables"] = hmiTables
                    };

                    var devices = new List<string>();
                    foreach (var d in project.Devices) devices.Add(d.Name ?? "");
                    fullInfo["devices"] = devices;
                }
                catch { }
                string fullPath = Path.Combine("ImageToJSX_Agent", "schemas", "tia_full_project_info.json");
                File.WriteAllText(fullPath, ser.Serialize(fullInfo));
                Console.WriteLine($"Done Full Info -> {fullPath}");
            }
        }

        static HmiSoftware FindHmiSoftware(DeviceItemComposition items)
        {
            foreach (var item in items)
            {
                var container = item.GetService<SoftwareContainer>();
                if (container?.Software is HmiSoftware hmi) return hmi;
                var nested = FindHmiSoftware(item.DeviceItems);
                if (nested != null) return nested;
            }
            return null;
        }

        static void ProcessScreenGroup(
            HmiScreenComposition screens,
            System.Collections.IEnumerable groups,
            Dictionary<string, Dictionary<string, List<Dictionary<string, string>>>> result,
            string exportBackupDir = null)
        {
            if (screens != null)
            {
                foreach (var screen in screens)
                {
                    var widgets = new Dictionary<string, List<Dictionary<string, string>>>();
                    foreach (var item in screen.ScreenItems)
                    {
                        var bindings = new List<Dictionary<string, string>>();
                        try
                        {
                            foreach (var dyn in item.Dynamizations)
                            {
                                if (dyn is TagDynamization td)
                                {
                                    bindings.Add(new Dictionary<string, string>
                                    {
                                        ["type"] = "Tag",
                                        ["property"] = td.PropertyName ?? "",
                                        ["tag"] = td.Tag ?? ""
                                    });
                                }
                                else
                                {
                                    bindings.Add(new Dictionary<string, string>
                                    {
                                        ["type"] = dyn.GetType().Name,
                                        ["property"] = dyn.PropertyName ?? ""
                                    });
                                }
                            }
                        }
                        catch { }

                        // Also read HmiFaceplateContainer.Properties interface bindings if present
                        if (item.GetType().Name.Contains("FaceplateContainer"))
                        {
                            try
                            {
                                var propsObj = item.GetType().GetProperty("Properties")?.GetValue(item) as System.Collections.IEnumerable;
                                if (propsObj != null)
                                {
                                    foreach (var p in propsObj)
                                    {
                                        var pName = p.GetType().GetProperty("Name")?.GetValue(p)?.ToString() ?? "";
                                        var dyns = p.GetType().GetProperty("Dynamizations")?.GetValue(p) as System.Collections.IEnumerable;
                                        if (dyns != null)
                                        {
                                            foreach (var dyn in dyns)
                                            {
                                                if (dyn is TagDynamization td)
                                                {
                                                    bindings.Add(new Dictionary<string, string>
                                                    {
                                                        ["type"] = "FaceplateInterface",
                                                        ["property"] = pName,
                                                        ["tag"] = td.Tag ?? ""
                                                    });
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                            catch { }
                        }

                        if (bindings.Count > 0)
                        {
                            widgets[item.Name] = bindings;
                        }
                    }

                    if (widgets.Count > 0)
                    {
                        result[screen.Name] = widgets;
                        Console.WriteLine($"  {screen.Name}: {widgets.Count} widgets");
                    }

                    if (!string.IsNullOrEmpty(exportBackupDir))
                    {
                        string scrDir = Path.Combine(exportBackupDir, "screens");
                        Directory.CreateDirectory(scrDir);
                        string safeName = string.Join("_", screen.Name.Split(Path.GetInvalidFileNameChars()));
                        var sb = new System.Text.StringBuilder();
                        sb.AppendLine("<?xml version=\"1.0\" encoding=\"utf-8\"?>");
                        sb.AppendLine("<Document>");
                        int sw = 1280, sh = 800;
                        try { sw = Convert.ToInt32(screen.GetType().GetProperty("Width")?.GetValue(screen) ?? 1280); } catch { }
                        try { sh = Convert.ToInt32(screen.GetType().GetProperty("Height")?.GetValue(screen) ?? 800); } catch { }
                        sb.AppendLine($"  <Hmi.Screen.Screen ID=\"0\"><AttributeList><Name>{System.Security.SecurityElement.Escape(screen.Name)}</Name><Width>{sw}</Width><Height>{sh}</Height></AttributeList><ObjectList>");
                        int idx = 1;
                        foreach (var item in screen.ScreenItems)
                        {
                            string rawType = item.GetType().Name;
                            int l = 0, tp = 0, w = 100, h = 30;
                            try { l = Convert.ToInt32(item.GetType().GetProperty("Left")?.GetValue(item) ?? 0); } catch { }
                            try { tp = Convert.ToInt32(item.GetType().GetProperty("Top")?.GetValue(item) ?? 0); } catch { }
                            try { w = Convert.ToInt32(item.GetType().GetProperty("Width")?.GetValue(item) ?? 100); } catch { }
                            try { h = Convert.ToInt32(item.GetType().GetProperty("Height")?.GetValue(item) ?? 30); } catch { }
                            string itemText = "";
                            foreach (var textPropName in new[] { "Text", "Content", "TextOff", "TextOn", "AlternateText" })
                            {
                                if (!string.IsNullOrWhiteSpace(itemText)) break;
                                try
                                {
                                    var tProp = item.GetType().GetProperty(textPropName)?.GetValue(item);
                                    if (tProp != null)
                                    {
                                        var itemsProp = tProp.GetType().GetProperty("Items")?.GetValue(tProp) as System.Collections.IEnumerable;
                                        if (itemsProp != null)
                                        {
                                            foreach (var ml in itemsProp)
                                            {
                                                var txt = ml.GetType().GetProperty("Text")?.GetValue(ml)?.ToString();
                                                if (!string.IsNullOrWhiteSpace(txt)) { itemText = txt; break; }
                                            }
                                        }
                                        else itemText = tProp.ToString();
                                    }
                                }
                                catch { }
                            }
                            string itemGraphic = "";
                            try
                            {
                                var gProp = item.GetType().GetProperty("Graphic")?.GetValue(item);
                                if (gProp != null) itemGraphic = gProp.ToString();
                            }
                            catch { }
                            string backColor = "", foreColor = "", borderColor = "", visibleStr = "true";
                            try { var bc = item.GetType().GetProperty("BackColor")?.GetValue(item); if (bc is System.Drawing.Color c && !c.IsEmpty) backColor = $"#{c.R:X2}{c.G:X2}{c.B:X2}"; else if (bc != null) backColor = bc.ToString(); } catch { }
                            try { var fc = item.GetType().GetProperty("ForeColor")?.GetValue(item); if (fc is System.Drawing.Color c && !c.IsEmpty) foreColor = $"#{c.R:X2}{c.G:X2}{c.B:X2}"; else if (fc != null) foreColor = fc.ToString(); } catch { }
                            try { var brc = item.GetType().GetProperty("BorderColor")?.GetValue(item); if (brc is System.Drawing.Color c && !c.IsEmpty) borderColor = $"#{c.R:X2}{c.G:X2}{c.B:X2}"; else if (brc != null) borderColor = brc.ToString(); } catch { }
                            try { var vis = item.GetType().GetProperty("Visible")?.GetValue(item); if (vis != null) visibleStr = vis.ToString().ToLowerInvariant(); } catch { }
                            sb.AppendLine($"    <Hmi.ScreenItem ID=\"{idx++}\"><AttributeList><Name>{System.Security.SecurityElement.Escape(item.Name ?? "")}</Name><Type>{System.Security.SecurityElement.Escape(rawType)}</Type><Text>{System.Security.SecurityElement.Escape(itemText)}</Text><Graphic>{System.Security.SecurityElement.Escape(itemGraphic)}</Graphic><Left>{l}</Left><Top>{tp}</Top><Width>{w}</Width><Height>{h}</Height><BackColor>{System.Security.SecurityElement.Escape(backColor)}</BackColor><ForeColor>{System.Security.SecurityElement.Escape(foreColor)}</ForeColor><BorderColor>{System.Security.SecurityElement.Escape(borderColor)}</BorderColor><Visible>{visibleStr}</Visible></AttributeList></Hmi.ScreenItem>");
                        }
                        sb.AppendLine("  </ObjectList></Hmi.Screen.Screen>");
                        sb.AppendLine("</Document>");
                        File.WriteAllText(Path.Combine(scrDir, safeName + ".xml"), sb.ToString());
                    }
                }
            }

            if (groups != null)
            {
                foreach (var g in groups)
                {
                    var sProp = g.GetType().GetProperty("Screens")?.GetValue(g) as HmiScreenComposition;
                    var gProp = g.GetType().GetProperty("Groups")?.GetValue(g) as System.Collections.IEnumerable;
                    ProcessScreenGroup(sProp, gProp, result, exportBackupDir);
                }
            }
        }
    }
}
