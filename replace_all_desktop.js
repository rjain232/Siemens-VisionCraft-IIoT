const fs = require('fs');
const file = 'c:/Users/SDS/Siemens-VisionCraft-IIoT/ImageToJSX_Agent/server.js';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(/C:\\\\Users\\\\SDS\\\\Desktop\\\\ALL_SCREENS_XML/g, 'c:/Users/SDS/Siemens-VisionCraft-IIoT/ALL_SCREENS_XML');
content = content.replace("C:\\\\Users\\\\SDS\\\\Desktop\\\\ALL_SCREENS_XML", "c:/Users/SDS/Siemens-VisionCraft-IIoT/ALL_SCREENS_XML");

fs.writeFileSync(file, content, 'utf8');
console.log('Replaced all Desktop\\ALL_SCREENS_XML paths with local project path!');
