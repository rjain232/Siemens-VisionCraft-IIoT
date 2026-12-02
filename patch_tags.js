const fs = require('fs');
const file = 'c:/Users/SDS/Siemens-VisionCraft-IIoT/ImageToJSX_Agent/server.js';
let content = fs.readFileSync(file, 'utf8');

const target = `      const screenName = rawScreenName.replace(/\\.(xml|jsx|html)$/, '');
      const possiblePaths = [`;

const replacement = `      const screenName = rawScreenName.replace(/\\.(xml|jsx|html)$/, '');
      const backupId = req.query.backup || 'MB020_080_REV03';
      const possiblePaths = [
        path.resolve(__dirname, '../BACKUPS', backupId, 'tags/HMITags.xlsx'),
        path.resolve(__dirname, '../BACKUPS', backupId, 'tags/hmi tags.xlsx'),`;

content = content.replace(target, replacement);
fs.writeFileSync(file, content, 'utf8');
console.log('Screen tag mapping updated for multi-backup!');
