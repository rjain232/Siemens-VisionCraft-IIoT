const fs = require('fs');
const file = 'c:/Users/SDS/Siemens-VisionCraft-IIoT/ImageToJSX_Agent/server.js';
let content = fs.readFileSync(file, 'utf8');

const replacement = `/**
 * Multi-Backup Management APIs
 * Lists available backup projects and their isolated screens & tags
 */
app.get('/api/backups', (req, res) => {
  try {
    const backupsDir = path.resolve(__dirname, '../BACKUPS');
    if (!fs.existsSync(backupsDir)) {
      return res.json({ success: true, backups: [] });
    }
    const entries = fs.readdirSync(backupsDir, { withFileTypes: true })
      .filter(d => d.isDirectory())
      .map(d => {
        const screensPath = path.join(backupsDir, d.name, 'screens');
        const tagsPath = path.join(backupsDir, d.name, 'tags');
        const screens = fs.existsSync(screensPath) ? fs.readdirSync(screensPath).filter(f => f.endsWith('.jsx')) : [];
        const tags = fs.existsSync(tagsPath) ? fs.readdirSync(tagsPath).filter(f => f.endsWith('.xlsx')) : [];
        return {
          id: d.name,
          name: d.name === 'MB020_080_REV03' ? 'Station MB020-080 (Rev03 WinCC Unified)' : 'Station MB150-160 (Baseline Comfort)',
          screenCount: screens.length,
          hasTags: tags.length > 0,
          tagFile: tags[0] || null
        };
      });
    res.json({ success: true, backups: entries, defaultBackup: 'MB020_080_REV03' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/tia/xml-screens', (req, res) => {
  try {
    const backupId = req.query.backup || 'MB020_080_REV03';
    const backupDir = path.resolve(__dirname, '../BACKUPS', backupId, 'screens');
    const xmlDir = fs.existsSync(backupDir) ? backupDir : path.resolve(__dirname, '../ALL_SCREENS_XML');
    
    if (!require('fs').existsSync(xmlDir)) {
      return res.json({ success: false, screens: [] });
    }
    const files = require('fs').readdirSync(xmlDir).filter(f => f.endsWith('.xml') || f.endsWith('.jsx'));
    const screenNames = Array.from(new Set(files.map(f => f.replace(/\\.(xml|jsx)$/, ''))));
    res.json({ success: true, backup: backupId, count: screenNames.length, screens: screenNames.map(s => \`\${s}.xml\`) });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});`;

content = content.replace(/app\.get\('\/api\/tia\/xml-screens'[\s\S]*?\}\);\r?\n/, replacement + '\r\n');
fs.writeFileSync(file, content, 'utf8');
console.log('Update successful!');
