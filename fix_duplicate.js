const fs = require('fs');
const file = 'c:/Users/SDS/Siemens-VisionCraft-IIoT/ImageToJSX_Agent/server.js';
let lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);

// Remove the duplicate block from lines 428 to 438
const badIndex = lines.findIndex((l, idx) => idx > 420 && l.trim() === '});' && lines[idx+1] && lines[idx+1].trim() === '}');
if (badIndex !== -1) {
  lines.splice(badIndex + 1, 8);
  fs.writeFileSync(file, lines.join('\n'), 'utf8');
  console.log('Cleaned up duplicate lines around', badIndex);
}
