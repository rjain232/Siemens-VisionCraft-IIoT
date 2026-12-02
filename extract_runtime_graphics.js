const fs = require('fs');
const path = require('path');

const outDir = path.resolve('ImageToJSX_Agent/public/tia_graphics');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

const files = [
  'D:/TIA v20/MB020_080_14062026_REV03/MB020_080_14062026_REV03/IM/HMI/I/2/Saved/graphics/imageLibrary_1033.rdf',
  'D:/TIA v20/MB020_080_14062026_REV03/MB020_080_14062026_REV03/IM/HMI/I/2/Saved/graphics/imageLibrary_127.rdf',
  'D:/TIA v20/MB020_080_14062026_REV03/MB020_080_14062026_REV03/IM/HMI/I/3/Saved/graphics/imageLibrary_1033.rdf',
  'D:/TIA v20/MB020_080_14062026_REV03/MB020_080_14062026_REV03/IM/HMI/I/3/Saved/graphics/imageLibrary_127.rdf'
];

let extractedPngs = 0;
let extractedSvgs = 0;

files.forEach((file, fIdx) => {
  if (!fs.existsSync(file)) return;
  const buf = fs.readFileSync(file);
  const str = buf.toString('latin1');
  
  // 1. Extract PNGs by header (89 50 4E 47 0D 0A 1A 0A) and IEND trailer (49 45 4E 44 AE 42 60 82)
  let pos = 0;
  while (pos < buf.length - 8) {
    if (buf[pos] === 0x89 && buf[pos+1] === 0x50 && buf[pos+2] === 0x4E && buf[pos+3] === 0x47) {
      // Find IEND
      let endPos = pos + 8;
      while (endPos < buf.length - 8) {
        if (buf[endPos] === 0x49 && buf[endPos+1] === 0x45 && buf[endPos+2] === 0x4E && buf[endPos+3] === 0x44) {
          endPos += 8; // include IEND chunk & CRC
          break;
        }
        endPos++;
      }
      if (endPos > pos && endPos <= buf.length) {
        const pngBuf = buf.slice(pos, endPos);
        if (pngBuf.length > 100 && pngBuf.length < 5000000) {
          extractedPngs++;
          const outName = `siemens_runtime_asset_${fIdx}_${extractedPngs}.png`;
          fs.writeFileSync(path.join(outDir, outName), pngBuf);
        }
        pos = endPos;
        continue;
      }
    }
    pos++;
  }

  // 2. Extract SVGs
  const svgRegex = /<svg[\s\S]*?<\/svg>/gi;
  let match;
  while ((match = svgRegex.exec(str)) !== null) {
    extractedSvgs++;
    const outName = `siemens_runtime_vector_${fIdx}_${extractedSvgs}.svg`;
    fs.writeFileSync(path.join(outDir, outName), match[0], 'utf8');
  }
});

console.log(`[+] Successfully extracted ${extractedPngs} PNG icons and ${extractedSvgs} SVG vector graphics from WinCC Unified runtime libraries!`);
