const fs = require('fs');
const file = 'c:/Users/SDS/Siemens-VisionCraft-IIoT/ImageToJSX_Agent/server.js';
let content = fs.readFileSync(file, 'utf8');

const target = `const xmlPath = path.join('C:\\Users\\SDS\\Desktop\\ALL_SCREENS_XML', \`\${rawName}.xml\`);`;

const replacement = `const backupId = req.query.backup || 'MB020_080_REV03';
      const searchDirs = [
        path.resolve(__dirname, '../BACKUPS', backupId, 'screens'),
        path.resolve(__dirname, '../JSW_HMI/hmi-ui/xml-sources'),
        path.resolve(__dirname, '../ALL_SCREENS_XML'),
        'C:\\\\Users\\\\SDS\\\\Desktop\\\\ALL_SCREENS_XML'
      ];
      let xmlPath = null;
      for (const d of searchDirs) {
        const candidate = path.join(d, \`\${rawName}.xml\`);
        if (fs.existsSync(candidate)) {
          xmlPath = candidate;
          break;
        }
      }`;

content = content.replace(target, replacement);
fs.writeFileSync(file, content, 'utf8');
console.log('Fixed hardcoded Desktop path in render-screen route!');
