/**
 * End-to-end TIA v20 Backup Processor
 * Usage: node process_tia_backup.js <BACKUP_NAME>
 * Example: node process_tia_backup.js MB020_080_REV03
 */
const fs = require('fs');
const path = require('path');
const { parseSimaticXmlToJsx } = require('./ImageToJSX_Agent/simaticXmlParser.js');

const backupName = process.argv[2] || 'MB020_080_REV03';
const backupRoot = path.resolve('BACKUPS', backupName);
const screensDir = path.join(backupRoot, 'screens');
const tagsXlsx = path.join(backupRoot, 'tags', 'HMITags.xlsx');

async function main() {
  console.log(`=== Processing TIA v20 Backup: ${backupName} ===`);
  if (!fs.existsSync(screensDir)) {
    console.error(`[ERROR] Screens directory not found: ${screensDir}`);
    process.exit(1);
  }

  const xmlFiles = fs.readdirSync(screensDir).filter(f => f.endsWith('.xml'));
  console.log(`[1/4] Found ${xmlFiles.length} SimaticML XML screens`);

  let transpiled = 0;
  let withOpcUaPoll = 0;
  let withRdfBindings = 0;
  let empty = 0;

  for (const file of xmlFiles) {
    const baseName = file.replace('.xml', '');
    const xml = fs.readFileSync(path.join(screensDir, file), 'utf8');
    const jsx = parseSimaticXmlToJsx(xml, baseName);
    fs.writeFileSync(path.join(screensDir, `${baseName}.jsx`), jsx, 'utf8');
    transpiled++;
    if (!jsx.trim()) empty++;
    if (jsx.includes('/api/opcua/hmitags')) withOpcUaPoll++;
    if (jsx.includes('RDF Tags:')) withRdfBindings++;
  }

  console.log(`[2/4] Transpiled: ${transpiled} | Empty: ${empty}`);
  console.log(`[3/4] Live OPC UA Poll: ${withOpcUaPoll}/${transpiled} | RDF Tag Bindings: ${withRdfBindings}/${transpiled}`);
  console.log(`[3/4] HMITags.xlsx: ${fs.existsSync(tagsXlsx) ? 'Found' : 'Missing (' + tagsXlsx + ')'}`);

  try {
    const res = await fetch('http://localhost:4080/api/opcua/hmitags');
    const data = await res.json();
    const good = (data.tags || []).filter(t => t.status && t.status.startsWith('Good')).length;
    console.log(`[4/4] Live OPC UA Check: ok=${data.ok} | Good=${good}/${data.count}`);
  } catch (e) {
    console.log(`[4/4] Live OPC UA Check skipped (server not reachable: ${e.message})`);
  }

  console.log(`=== Done: ${backupName} ===`);
}

main();
