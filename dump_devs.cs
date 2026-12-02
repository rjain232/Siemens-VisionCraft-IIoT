using System;
using System.IO;
using System.Linq;
using Siemens.Engineering;
using Siemens.Engineering.Hmi;
using Siemens.Engineering.HW;

class DeviceDumper {
    static void Main() {
        var tia = TiaPortal.GetProcesses()[0].Attach();
        var proj = tia.Projects[0];
        Console.WriteLine("PROJECT: " + proj.Name);
        foreach (var dev in proj.Devices) {
            Console.WriteLine("DEV: " + dev.Name + " (" + dev.TypeIdentifier + ")");
        }
    }
}
