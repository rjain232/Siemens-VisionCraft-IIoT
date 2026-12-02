using System;
using System.IO;
using System.Linq;
using System.Xml.Linq;
using Siemens.Engineering;
using Siemens.Engineering.Compiler;
using Siemens.Engineering.HW;
using Siemens.Engineering.HW.Features;
using Siemens.Engineering.SW;
using Siemens.Engineering.SW.Blocks;

namespace EnableOpcUaDBs
{
    internal class Program
    {
        static int updated = 0;
        static int skipped = 0;
        static int failed = 0;

        static void Main(string[] args)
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
                PlcSoftware plcSoftware = null;
                foreach (var device in project.Devices)
                {
                    foreach (var item in device.DeviceItems)
                    {
                        var container = item.GetService<SoftwareContainer>();
                        if (container?.Software is PlcSoftware sw && sw.Name.Contains("PLC_CPU1_MB"))
                        {
                            plcSoftware = sw;
                            break;
                        }
                        if (container?.Software is PlcSoftware swAny && plcSoftware == null)
                        {
                            plcSoftware = swAny;
                        }
                    }
                    if (plcSoftware != null && plcSoftware.Name.Contains("PLC_CPU1_MB")) break;
                }

                if (plcSoftware == null)
                {
                    Console.WriteLine("ERROR: No PlcSoftware found.");
                    return;
                }

                Console.WriteLine($"Target PLC: {plcSoftware.Name}");
                string tempDir = Path.Combine(Path.GetTempPath(), "TiaOpcUaEnable");
                Directory.CreateDirectory(tempDir);

                ProcessBlockGroup(plcSoftware.BlockGroup, tempDir);

                Console.WriteLine($"\nSummary: Updated={updated}, Skipped={skipped}, Failed={failed}");

                Console.WriteLine("Compiling PLC software...");
                var compiler = plcSoftware.GetService<ICompilable>();
                if (compiler != null)
                {
                    var result = compiler.Compile();
                    Console.WriteLine($"Compile State: {result.State}, Errors: {result.ErrorCount}, Warnings: {result.WarningCount}");
                }
            }
        }

        static void ProcessBlockGroup(PlcBlockGroup group, string tempDir)
        {
            foreach (var block in group.Blocks.ToList())
            {
                if (!(block is DataBlock db)) continue;

                if (db.IsKnowHowProtected)
                {
                    skipped++;
                    continue;
                }

                string xmlPath = Path.Combine(tempDir, $"{Sanitize(db.Name)}_{db.Number}.xml");
                try
                {
                    if (File.Exists(xmlPath)) File.Delete(xmlPath);
                    db.Export(new FileInfo(xmlPath), ExportOptions.WithDefaults);

                    var doc = XDocument.Load(xmlPath);
                    bool changed = false;

                    // Enable DB-level and Member-level OPC UA / HMI attributes
                    foreach (var attr in doc.Descendants("BooleanAttribute"))
                    {
                        var name = attr.Attribute("Name")?.Value;
                        if (name == "ExternalAccessible" ||
                            name == "ExternalWritable" ||
                            name == "ExternalVisible" ||
                            name == "DataBlockAccessibleFromOpcUa")
                        {
                            if (attr.Value != "true")
                            {
                                attr.Value = "true";
                                changed = true;
                            }
                        }
                    }

                    if (changed)
                    {
                        doc.Save(xmlPath);
                        group.Blocks.Import(new FileInfo(xmlPath), ImportOptions.Override);
                        updated++;
                        Console.WriteLine($"  [UPDATED] {db.Name} (DB{db.Number})");
                    }
                    else
                    {
                        skipped++;
                    }
                }
                catch (Exception ex)
                {
                    failed++;
                    Console.WriteLine($"  [SKIP/ERR] {db.Name} (DB{db.Number}): {ex.Message.Split('\n')[0]}");
                }
            }

            foreach (var subGroup in group.Groups)
            {
                ProcessBlockGroup(subGroup, tempDir);
            }
        }

        static string Sanitize(string name)
        {
            foreach (var c in Path.GetInvalidFileNameChars())
                name = name.Replace(c, '_');
            return name;
        }
    }
}
