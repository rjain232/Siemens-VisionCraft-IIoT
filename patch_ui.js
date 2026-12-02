const fs = require('fs');
const file = 'c:/Users/SDS/Siemens-VisionCraft-IIoT/ImageToJSX_Agent/public/index.html';
let content = fs.readFileSync(file, 'utf8');

// 1. Add Backup Selector UI above tiaScreenSelector
const targetUI = `<select id="tiaScreenSelector" class="w-full bg-slate-900 border border-cyan-500/30 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-cyan-400 font-mono">`;

const replacementUI = `<!-- Multi-Backup Project Selector -->
            <div class="mb-2">
              <label class="block text-[10px] font-bold uppercase tracking-wider text-cyan-400/90 mb-1 font-mono">📁 Select Active Siemens Backup</label>
              <select id="backupSelector" class="w-full bg-slate-950 border border-brand-500/50 rounded-lg p-2 text-xs text-cyan-300 focus:outline-none focus:border-brand-400 font-mono font-semibold shadow-inner">
                <option value="MB020_080_REV03" selected>⚡ Station MB020-080 (Rev03 WinCC Unified - 219 Screens)</option>
                <option value="MB150_160_BASELINE">📦 Station MB150-160 (Baseline Comfort - 211 Screens)</option>
              </select>
            </div>
            <label class="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1 font-mono">🖥️ Station HMI Screen</label>
            <select id="tiaScreenSelector" class="w-full bg-slate-900 border border-cyan-500/30 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-cyan-400 font-mono">`;

content = content.replace(targetUI, replacementUI);

// 2. Update initTiaScreensDropdown to support dynamic backup loading
const targetJs = `async function initTiaScreensDropdown() {
      const select = document.getElementById('tiaScreenSelector');
      if (!select) return;
      try {
        const res = await fetch('/api/tia/xml-screens');`;

const replacementJs = `async function initTiaScreensDropdown(backupId = 'MB020_080_REV03') {
      const select = document.getElementById('tiaScreenSelector');
      if (!select) return;
      try {
        const res = await fetch('/api/tia/xml-screens?backup=' + encodeURIComponent(backupId));`;

content = content.replace(targetJs, replacementJs);

// 3. Hook backupSelector change event
const targetInitCall = `initTiaScreensDropdown();
    // Auto-select and trigger Station 150 on first page load
    setTimeout(() => {
      const select = document.getElementById("tiaScreenSelector");
      if (select && (!select.value || select.value === "")) {
        select.value = "150FX1Layout_Lifter.xml";
        select.dispatchEvent(new Event("change"));
      }
    }, 300);`;

const replacementInitCall = `const backupSelect = document.getElementById('backupSelector');
    if (backupSelect) {
      backupSelect.addEventListener('change', async (e) => {
        const selectedBackup = e.target.value;
        console.log('[Backup Switch] Loading isolated screens for:', selectedBackup);
        await initTiaScreensDropdown(selectedBackup);
        setTimeout(() => {
          const select = document.getElementById("tiaScreenSelector");
          if (select && select.options.length > 1) {
            select.selectedIndex = 1;
            select.dispatchEvent(new Event("change"));
          }
        }, 150);
      });
    }

    initTiaScreensDropdown('MB020_080_REV03');
    setTimeout(() => {
      const select = document.getElementById("tiaScreenSelector");
      if (select && (!select.value || select.value === "")) {
        select.value = "020FX1Layout.xml";
        if (!select.value && select.options.length > 1) select.selectedIndex = 1;
        select.dispatchEvent(new Event("change"));
      }
    }, 300);`;

content = content.replace(targetInitCall, replacementInitCall);

// 4. Update renderScreen fetch call to pass selected backup
const targetFetchScreen = `const response = await fetch(\`/api/tia/render-screen/\${encodeURIComponent(screenName)}\`);`;
const replacementFetchScreen = `const activeBackup = document.getElementById('backupSelector') ? document.getElementById('backupSelector').value : 'MB020_080_REV03';
        const response = await fetch(\`/api/tia/render-screen/\${encodeURIComponent(screenName)}?backup=\${encodeURIComponent(activeBackup)}\`);`;

content = content.replace(targetFetchScreen, replacementFetchScreen);

fs.writeFileSync(file, content, 'utf8');
console.log('HTML and UI updated for Multi-Backup isolation!');
