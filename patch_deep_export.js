const fs = require('fs');
const file = 'c:/Users/SDS/Siemens-VisionCraft-IIoT/JSW_Backend/TIA_Antigravity/TIA_Openness_Bridge/Program.cs';
let content = fs.readFileSync(file, 'utf8');

const target = `                        foreach (var device in _activeProject.Devices)
                        {
                            foreach (var item in device.DeviceItems)
                            {
                                var swContainer = item.GetService<SoftwareContainer>();
                                if (swContainer != null && swContainer.Software is Siemens.Engineering.Hmi.HmiTarget hmi)
                                {
                                    ExportHmiFolder(hmi.ScreenFolder, outDir, exported, errors);
                                }
                            }
                        }`;

const replacement = `                        foreach (var device in _activeProject.Devices)
                        {
                            Console.WriteLine("[DEBUG] Checking Device: " + device.Name + " (" + device.TypeIdentifier + ")");
                            InspectAndExportDeviceItems(device.DeviceItems, outDir, exported, errors);
                        }`;

content = content.replace(target, replacement);

const helperMethods = `        static void InspectAndExportDeviceItems(DeviceItemComposition items, string outDir, List<string> exported, List<string> errors)
        {
            foreach (var item in items)
            {
                var swContainer = item.GetService<SoftwareContainer>();
                if (swContainer != null && swContainer.Software != null)
                {
                    Console.WriteLine("[DEBUG] Found SoftwareContainer on: " + item.Name + " => " + swContainer.Software.GetType().FullName);
                    if (swContainer.Software is Siemens.Engineering.Hmi.HmiTarget hmi)
                    {
                        ExportHmiFolder(hmi.ScreenFolder, outDir, exported, errors);
                    }
                    else
                    {
                        // Check if it has a ScreenFolder or Screens property via reflection
                        var prop = swContainer.Software.GetType().GetProperty("ScreenFolder") ?? swContainer.Software.GetType().GetProperty("Screens");
                        if (prop != null)
                        {
                            Console.WriteLine("[DEBUG] Found Screen property: " + prop.Name);
                        }
                    }
                }
                InspectAndExportDeviceItems(item.DeviceItems, outDir, exported, errors);
            }
        }
`;

content = content.replace('        static void ExportHmiFolder', helperMethods + '        static void ExportHmiFolder');
fs.writeFileSync(file, content, 'utf8');
console.log('Program.cs updated with deep DeviceItem traversal!');
