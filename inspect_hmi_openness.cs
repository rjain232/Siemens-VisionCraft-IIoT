using System;
using System.IO;
using System.Linq;
using System.Reflection;
using Siemens.Engineering;
using Siemens.Engineering.Hmi;
using Siemens.Engineering.HW;
using Siemens.Engineering.HW.Features;

class ScreenExporter {
    static void Main(string[] args) {
        Console.WriteLine("[*] Attaching to TIA Portal to inspect HMI Screens...");
        var processes = TiaPortal.GetProcesses();
        if (processes.Count == 0) {
            Console.WriteLine("[-] No TIA processes found.");
            return;
        }

        var tia = processes[0].Attach();
        if (tia.Projects.Count == 0) {
            Console.WriteLine("[-] No open project.");
            return;
        }

        var proj = tia.Projects[0];
        Console.WriteLine("[+] Project: " + proj.Name);

        foreach (var dev in proj.Devices) {
            Console.WriteLine("DEVICE: " + dev.Name + " (" + dev.TypeIdentifier + ")");
            InspectItems(dev.DeviceItems, 1);
        }
    }

    static void InspectItems(DeviceItemComposition items, int depth) {
        foreach (var it in items) {
            var sw = it.GetService<SoftwareContainer>();
            if (sw != null && sw.Software != null) {
                Console.WriteLine(new string(' ', depth*2) + "ITEM: " + it.Name + " => SW Type: " + sw.Software.GetType().FullName);
                
                // Inspect all properties of the software object
                var props = sw.Software.GetType().GetProperties();
                foreach (var p in props) {
                    try {
                        var val = p.GetValue(sw.Software, null);
                        Console.WriteLine(new string(' ', depth*2 + 2) + "PROP: " + p.Name + " (" + p.PropertyType.Name + ") = " + (val != null ? val.ToString() : "null"));
                    } catch {}
                }
            }
            InspectItems(it.DeviceItems, depth + 1);
        }
    }
}
