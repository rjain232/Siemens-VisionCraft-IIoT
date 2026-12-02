using System;
using System.IO;
using System.Linq;
using Siemens.Engineering;
using Siemens.Engineering.Hmi;
using Siemens.Engineering.HW;
using Siemens.Engineering.HW.Features;

class Test {
    static void Main() {
        var processes = TiaPortal.GetProcesses();
        foreach (var p in processes) {
            var tia = p.Attach();
            foreach (var proj in tia.Projects) {
                Console.WriteLine("PROJECT: " + proj.Name);
                foreach (var dev in proj.Devices) {
                    Console.WriteLine(" DEVICE: " + dev.Name + " (" + dev.TypeIdentifier + ")");
                    CheckItems(dev.DeviceItems, 1);
                }
            }
        }
    }
    static void CheckItems(DeviceItemComposition items, int depth) {
        foreach (var it in items) {
            var sw = it.GetService<SoftwareContainer>();
            if (sw != null) {
                Console.WriteLine(new string(' ', depth*2) + "ITEM: " + it.Name + " -> Software: " + (sw.Software != null ? sw.Software.GetType().FullName : "null"));
            }
            CheckItems(it.DeviceItems, depth + 1);
        }
    }
}
