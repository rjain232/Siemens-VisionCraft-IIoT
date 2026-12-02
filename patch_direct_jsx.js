const fs = require('fs');
const file = 'c:/Users/SDS/Siemens-VisionCraft-IIoT/ImageToJSX_Agent/server.js';
let content = fs.readFileSync(file, 'utf8');

const target = `    let jsxPath = path.resolve(__dirname, '../BACKUPS', backupId, 'screens', \`\${screenName}.jsx\`);
    let xmlPath = path.resolve(__dirname, '../BACKUPS', backupId, 'screens', \`\${screenName}.xml\`);
    if (!fs.existsSync(jsxPath)) {
      jsxPath = path.resolve(__dirname, '../ALL_SCREENS_XML', \`\${screenName}.jsx\`);
      xmlPath = path.resolve(__dirname, '../ALL_SCREENS_XML', \`\${screenName}.xml\`);
    }`;

const replacement = `    let jsxPath = path.resolve(__dirname, '../BACKUPS', backupId, 'screens', \`\${screenName}.jsx\`);
    let xmlPath = path.resolve(__dirname, '../BACKUPS', backupId, 'screens', \`\${screenName}.xml\`);
    if (!fs.existsSync(jsxPath)) {
      jsxPath = path.resolve(__dirname, '../ALL_SCREENS_XML', \`\${screenName}.jsx\`);
      xmlPath = path.resolve(__dirname, '../ALL_SCREENS_XML', \`\${screenName}.xml\`);
    }

    if (fs.existsSync(jsxPath)) {
      const jsxCode = fs.readFileSync(jsxPath, 'utf8');
      return res.json({
        success: true,
        screenName,
        backup: backupId,
        jsx: jsxCode,
        transpiled: true,
        source: 'VisionCraft Dynamic JSX'
      });
    }`;

content = content.replace(target, replacement);
fs.writeFileSync(file, content, 'utf8');
console.log('Direct JSX dispatch enabled!');
