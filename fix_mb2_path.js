const fs = require('fs');
const file = 'c:/Users/SDS/Siemens-VisionCraft-IIoT/ImageToJSX_Agent/server.js';
let content = fs.readFileSync(file, 'utf8');

content = content.replace("require('c:/Users/SDS/OneDrive - dacpl.in/Desktop/JSW/JSW_Backend/src/routes/mb2StationRoutes.js')", "require('../JSW_Backend/src/routes/mb2StationRoutes.js')");
fs.writeFileSync(file, content, 'utf8');
console.log('Fixed mb2StationRoutes path!');
