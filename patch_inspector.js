const fs = require('fs');
const file = 'c:/Users/SDS/Siemens-VisionCraft-IIoT/JSW_Backend/TIA_Antigravity/TIA_CLI_Inspector/Program.cs';
let content = fs.readFileSync(file, 'utf8');

const target = `                    var project = tia.Projects[0];
                    var blocksList = new List<object>();`;

const replacement = `                    var project = tia.Projects[0];
                    var devDump = new List<object>();
                    foreach (Device d in project.Devices) {
                        var items = new List<string>();
                        foreach (DeviceItem di in d.DeviceItems) items.Add(di.Name);
                        devDump.Add(new { name = d.Name, type = d.TypeIdentifier, items });
                    }
                    Console.WriteLine("PROJECT_DEVICES:" + JsonSerializer.Serialize(devDump));
                    var blocksList = new List<object>();`;

content = content.replace(target, replacement);
fs.writeFileSync(file, content, 'utf8');
