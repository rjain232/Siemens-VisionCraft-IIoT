const fs = require('fs');
const file = 'c:/Users/SDS/Siemens-VisionCraft-IIoT/ImageToJSX_Agent/server.js';
let lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);

// Find the line that has "});" right before "    }" around line 485
let cutStart = -1;
let cutEnd = -1;
for (let i = 475; i < 500; i++) {
  if (lines[i] && lines[i].trim() === '});' && lines[i+1] && lines[i+1].trim() === '}') {
    cutStart = i + 1;
    break;
  }
}
if (cutStart !== -1) {
  for (let j = cutStart; j < cutStart + 25; j++) {
    if (lines[j] && lines[j].trim() === '});') {
      cutEnd = j + 1;
      break;
    }
  }
}

if (cutStart !== -1 && cutEnd !== -1) {
  lines.splice(cutStart, cutEnd - cutStart);
  fs.writeFileSync(file, lines.join('\n'), 'utf8');
  console.log('Removed duplicate from line', cutStart, 'to', cutEnd);
}
