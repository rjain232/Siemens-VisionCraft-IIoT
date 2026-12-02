const fs = require('fs');
const file = 'c:/Users/SDS/Siemens-VisionCraft-IIoT/ImageToJSX_Agent/server.js';
let lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);

// Remove the dangling catch block at line 487-490
if (lines[487] && lines[487].includes('} catch (err) {')) {
  lines.splice(487, 4);
  fs.writeFileSync(file, lines.join('\n'), 'utf8');
  console.log('Cleaned dangling catch block');
}
