const fs = require('fs');
const path = require('path');
const { parseSimaticXmlToJsx } = require('./ImageToJSX_Agent/simaticXmlParser.js');

const inDir = path.resolve('JSW_HMI/hmi-ui/xml-sources');
const outDir = path.resolve('BACKUPS/MB020_080_REV03/screens');

const xmlFiles = fs.readdirSync(inDir).filter(f => f.endsWith('.xml'));
console.log('Generating rich pixel-perfect JSX components for all:', xmlFiles.length);

let count = 0;
for (const file of xmlFiles) {
  const xml = fs.readFileSync(path.join(inDir, file), 'utf8');
  const baseName = file.replace('.xml', '');
  const jsx = parseSimaticXmlToJsx(xml, baseName);
  fs.writeFileSync(path.join(outDir, `${baseName}.xml`), xml, 'utf8');
  fs.writeFileSync(path.join(outDir, `${baseName}.jsx`), jsx, 'utf8');
  count++;
}
console.log(`[SUCCESS] Transpiled ${count} rich Siemens screens into BACKUPS/MB020_080_REV03/screens!`);
