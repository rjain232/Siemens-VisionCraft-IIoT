const fs = require('fs');
const file = 'c:/Users/SDS/Siemens-VisionCraft-IIoT/ImageToJSX_Agent/server.js';
let content = fs.readFileSync(file, 'utf8');

const targetRegex = /app\.get\('\/api\/tia\/render-screen\/:screenName'[\s\S]*?\}\);\r?\n/;

const newRoute = `app.get('/api/tia/render-screen/:screenName', (req, res) => {
    try {
      const rawName = req.params.screenName.replace(/\\.(xml|jsx)$/, '');
      const backupId = req.query.backup || 'MB020_080_REV03';
      
      let xmlPath = path.resolve(__dirname, '../BACKUPS', backupId, 'screens', \`\${rawName}.xml\`);
      if (!fs.existsSync(xmlPath)) {
        xmlPath = path.resolve(__dirname, '../ALL_SCREENS_XML', \`\${rawName}.xml\`);
      }
      
      if (!fs.existsSync(xmlPath)) {
        return res.status(404).json({ success: false, error: \`Screen \${rawName}.xml not found.\` });
      }

      const xmlContent = fs.readFileSync(xmlPath, 'utf8');
      const jsxCode = parseSimaticXmlToJsx(xmlContent, rawName);
      const astCompile = sanitizeAndCompileAST(jsxCode);
      
      res.json({
        success: true,
        screenName: rawName,
        backup: backupId,
        compName: astCompile.componentName || 'GeneratedScreen',
        jsxCode,
        compiledJs: astCompile.compiledJs,
        xmlContent,
        fromXml: true
      });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  });
`;

content = content.replace(targetRegex, newRoute);
fs.writeFileSync(file, content, 'utf8');
console.log('Successfully updated /api/tia/render-screen route!');
