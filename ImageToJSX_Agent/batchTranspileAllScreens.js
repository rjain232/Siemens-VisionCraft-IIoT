/**
 * Export and Transpile Runner for Fresh Siemens Backups
 * Reads all exported XMLs and updates all 211 JSX components with dynamic tag bindings
 */
const fs = require('fs');
const path = require('path');
const { parseSimaticXmlToJsx } = require('./simaticXmlParser');

const screensDir = path.resolve(__dirname, '../ALL_SCREENS_XML');

console.log('[*] VisionCraft Pipeline: Scanning XML screens in:', screensDir);

if (!fs.existsSync(screensDir)) {
    console.error('[-] Error: Directory ALL_SCREENS_XML does not exist.');
    process.exit(1);
}

const files = fs.readdirSync(screensDir).filter(f => f.endsWith('.xml'));
console.log(`[+] Found ${files.length} Siemens HMI Screen XML files.`);

let successCount = 0;
let failCount = 0;
const startTime = Date.now();

for (const file of files) {
    try {
        const xmlPath = path.join(screensDir, file);
        const xmlContent = fs.readFileSync(xmlPath, 'utf8');
        const screenName = path.basename(file, '.xml');
        const jsxCode = parseSimaticXmlToJsx(xmlContent, screenName);
        
        const jsxPath = path.join(screensDir, `${screenName}.jsx`);
        fs.writeFileSync(jsxPath, jsxCode, 'utf8');
        successCount++;
    } catch (err) {
        console.error(`[-] Failed parsing ${file}:`, err.message);
        failCount++;
    }
}

const elapsed = Date.now() - startTime;
console.log('=======================================================================');
console.log(`[SUCCESS] Transpiled ${successCount} screens to dynamic JSX in ${elapsed}ms.`);
if (failCount > 0) {
    console.log(`[WARNING] ${failCount} screens had errors.`);
}
console.log('=======================================================================');
