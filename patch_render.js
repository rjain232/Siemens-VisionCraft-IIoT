const fs = require('fs');
const file = 'c:/Users/SDS/Siemens-VisionCraft-IIoT/ImageToJSX_Agent/server.js';
let content = fs.readFileSync(file, 'utf8');

const target = `    const screenName = req.params.screenName.replace(/\\.(xml|jsx)$/, '');
    const jsxPath = path.resolve(__dirname, '../ALL_SCREENS_XML', \`\${screenName}.jsx\`);
    const xmlPath = path.resolve(__dirname, '../ALL_SCREENS_XML', \`\${screenName}.xml\`);`;

const replacement = `    const screenName = req.params.screenName.replace(/\\.(xml|jsx)$/, '');
    const backupId = req.query.backup || 'MB020_080_REV03';
    let jsxPath = path.resolve(__dirname, '../BACKUPS', backupId, 'screens', \`\${screenName}.jsx\`);
    let xmlPath = path.resolve(__dirname, '../BACKUPS', backupId, 'screens', \`\${screenName}.xml\`);
    if (!fs.existsSync(jsxPath)) {
      jsxPath = path.resolve(__dirname, '../ALL_SCREENS_XML', \`\${screenName}.jsx\`);
      xmlPath = path.resolve(__dirname, '../ALL_SCREENS_XML', \`\${screenName}.xml\`);
    }`;

content = content.replace(target, replacement);
fs.writeFileSync(file, content, 'utf8');
console.log('Screen rendering updated for multi-backup!');
