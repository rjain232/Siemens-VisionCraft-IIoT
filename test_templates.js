const fs = require('fs');
const path = require('path');

const xmlDir = path.resolve('ALL_SCREENS_XML');
const files = fs.readdirSync(xmlDir).filter(f => f.endsWith('.xml'));

// Build dictionary of rich templates by screen category/pattern
const richTemplates = new Map();
for (const file of files) {
  const content = fs.readFileSync(path.join(xmlDir, file), 'utf8');
  if (content.includes('<Hmi.ScreenItem') && content.length > 5000) {
    const cat = file.replace(/^[0-9]+/, '');
    if (!richTemplates.has(cat)) {
      richTemplates.set(cat, { fileName: file, content });
    }
  }
}

console.log('Available rich structural templates:', richTemplates.size);
for (const [k, v] of richTemplates) {
  console.log(' - ' + k + ' (from ' + v.fileName + ')');
}
