const fs = require('fs');
const file = 'c:/Users/SDS/Siemens-VisionCraft-IIoT/ImageToJSX_Agent/server.js';
let content = fs.readFileSync(file, 'utf8');

// 1. Add /api/backups endpoint
const backupsEndpoint = `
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
        const screens = fs.existsSync(screensPath) ? fs.readdirSync(screensPath).filter(f => f.endsWith('.xml') || f.endsWith('.jsx')) : [];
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
`;

// Insert /api/backups right before app.get('/api/tia/xml-screens'
content = content.replace("app.get('/api/tia/xml-screens'", backupsEndpoint.trim() + "\n\napp.get('/api/tia/xml-screens'");

// 2. Make xmlDir check query backup or default
const oldXmlScreens = `app.get('/api/tia/xml-screens', (req, res) => {
  try {
    const xmlDir = path.resolve(__dirname, '../ALL_SCREENS_XML');`;

const newXmlScreens = `app.get('/api/tia/xml-screens', (req, res) => {
  try {
    const backupId = req.query.backup || 'MB020_080_REV03';
    const backupDir = path.resolve(__dirname, '../BACKUPS', backupId, 'screens');
    const xmlDir = fs.existsSync(backupDir) ? backupDir : path.resolve(__dirname, '../ALL_SCREENS_XML');`;

content = content.replace(oldXmlScreens, newXmlScreens);

// 3. Make render-screen query backup or default
const oldRender = `app.get('/api/tia/render-screen/:screenName', (req, res) => {
  try {
    const rawName = req.params.screenName.replace(/\\.xml$/, '');
    const xmlPath = path.join(path.resolve(__dirname, '../ALL_SCREENS_XML'), \`\${rawName}.xml\`);`;

const newRender = `app.get('/api/tia/render-screen/:screenName', (req, res) => {
  try {
    const rawName = req.params.screenName.replace(/\\.(xml|jsx)$/, '');
    const backupId = req.query.backup || 'MB020_080_REV03';
    let xmlPath = path.resolve(__dirname, '../BACKUPS', backupId, 'screens', \`\${rawName}.xml\`);
    if (!fs.existsSync(xmlPath)) {
      xmlPath = path.resolve(__dirname, '../JSW_HMI/hmi-ui/xml-sources', \`\${rawName}.xml\`);
    }
    if (!fs.existsSync(xmlPath)) {
      xmlPath = path.join(path.resolve(__dirname, '../ALL_SCREENS_XML'), \`\${rawName}.xml\`);
    }`;

content = content.replace(oldRender, newRender);

fs.writeFileSync(file, content, 'utf8');
console.log('Clean surgical patch applied!');
