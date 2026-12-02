const fs = require('fs');
const file = 'c:/Users/SDS/Siemens-VisionCraft-IIoT/ImageToJSX_Agent/server.js';
let lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);

const idx = lines.findIndex(l => l.includes('fromXml: true') && lines[lines.indexOf(l)+2] && lines[lines.indexOf(l)+2].includes('});'));
if (idx !== -1) {
  const endIdx = idx + 2;
  // Look forward for duplicate block
  const dupEnd = lines.findIndex((l, i) => i > endIdx && l.includes('});'));
  if (dupEnd !== -1 && dupEnd - endIdx < 15) {
    lines.splice(endIdx + 1, dupEnd - endIdx);
    fs.writeFileSync(file, lines.join('\n'), 'utf8');
    console.log('Removed duplicate block around line', endIdx);
  }
}
