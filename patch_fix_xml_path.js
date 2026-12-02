const fs = require('fs');
const file = 'c:/Users/SDS/Siemens-VisionCraft-IIoT/ImageToJSX_Agent/server.js';
let content = fs.readFileSync(file, 'utf8');

const target = `      const rawName = req.params.screenName.replace(/\\.(xml|jsx)$/, '');
      const backupId = req.query.backup || 'MB020_080_REV03';
      
      let xmlPath = path.resolve(__dirname, '../BACKUPS', backupId, 'screens', \`\${rawName}.xml\`);
      if (!fs.existsSync(xmlPath)) {
        xmlPath = path.resolve(__dirname, '../ALL_SCREENS_XML', \`\${rawName}.xml\`);
      }`;

const replacement = `      const rawName = req.params.screenName.replace(/\\.(xml|jsx)$/, '');
      const backupId = req.query.backup || 'MB020_080_REV03';
      
      // Prioritize full SimaticML XML from JSW_HMI or BACKUPS
      let xmlPath = path.resolve(__dirname, '../JSW_HMI/hmi-ui/xml-sources', \`\${rawName}.xml\`);
      if (!fs.existsSync(xmlPath)) {
        xmlPath = path.resolve(__dirname, '../BACKUPS', backupId, 'screens', \`\${rawName}.xml\`);
      }
      if (!fs.existsSync(xmlPath)) {
        xmlPath = path.resolve(__dirname, '../ALL_SCREENS_XML', \`\${rawName}.xml\`);
      }`;

content = content.replace(target, replacement);
fs.writeFileSync(file, content, 'utf8');
console.log('Fixed render-screen route XML path prioritization!');
