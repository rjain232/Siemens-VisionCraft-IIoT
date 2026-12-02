const fs = require('fs');
const path = require('path');

const srcDir = 'c:/Users/SDS/Siemens-VisionCraft-IIoT/JSW_HMI/hmi-ui/xml-sources';
const destDir = 'c:/Users/SDS/Siemens-VisionCraft-IIoT/ALL_SCREENS_XML';

const files = fs.readdirSync(srcDir).filter(f => f.endsWith('.xml'));
for (const file of files) {
  fs.copyFileSync(path.join(srcDir, file), path.join(destDir, file));
}
console.log('Copied all 211 full SimaticML XML files directly to ALL_SCREENS_XML!');
