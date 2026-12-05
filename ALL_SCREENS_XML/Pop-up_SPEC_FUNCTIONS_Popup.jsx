import React, { useState, useEffect, useRef } from 'react';

function PopupSPECFUNCTIONSPopupComponent({ apiBaseUrl = '', wsBaseUrl = '', onNavigate = null } = {}) {
  const [activeTab, setActiveTab] = useState('main');
  const [activeActuator, setActiveActuator] = useState(1);
  const [liveTags, setLiveTags] = useState({});
  const [opcUaCount, setOpcUaCount] = useState(0);

  useEffect(() => {
    if (onNavigate && typeof window !== 'undefined') window.navigateToHmiScreen = onNavigate;
    let alive = true;
    const apiBase = apiBaseUrl || '';
    fetch(apiBase + '/api/opcua/hmitags').then(r => r.json()).then(d => {
      if (!alive || !d || !d.ok || !Array.isArray(d.tags)) return;
      const initMap = {}; let g = 0;
      for (const t of d.tags) { if (t.status && t.status.startsWith('Good')) { g++; initMap[t.name] = t.value; if (t.plcTag) initMap[t.plcTag] = t.value; } }
      setLiveTags(prev => ({ ...initMap, ...prev }));
      setOpcUaCount(g);
    }).catch(() => {});
    const wsTarget = wsBaseUrl || (typeof window !== 'undefined' ? window.location.origin.replace(/^http/, 'ws') : 'ws://localhost:4080');
    const ws = new WebSocket(wsTarget);
    ws.onopen = () => {
      ws.send(JSON.stringify({ type: 'SUBSCRIBE_OPCUA_TAGS', screen: "Pop-up_SPEC_FUNCTIONS_Popup", tags: ["interfaceHmi.stateOpmodeBitCoded","HMI_No","interfaceHmi.stateDisableOpSelect"] }));
    };
    ws.onmessage = (evt) => {
      if (!alive) return;
      try {
        const msg = JSON.parse(evt.data);
        if (msg.type === 'OPCUA_TAG_UPDATE') {
          setLiveTags(prev => ({ ...prev, ...(msg.tags || {}) }));
          setOpcUaCount(msg.goodCount || 0);
        }
      } catch (_) {}
    };
    return () => { alive = false; try { ws.close(); } catch (_) {} };
  }, [wsBaseUrl]);

  return (
    <div className="relative bg-[#CED3D7] text-[#262221] font-sans border border-[#9CAFB7] shadow-2xl overflow-hidden select-none" style={{ width: '572px', height: '211px', minHeight: '211px' }}>
      {/* Siemens TIA Portal Engineering Background */}
      <div className="absolute inset-0 bg-[#CED3D7]" />
      <div className="absolute inset-0 bg-[radial-gradient(#9CAFB7_1.2px,transparent_1.2px)] bg-[size:16px_16px] opacity-70 pointer-events-none" />

      {/* Group Container Rectangle: Background */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '0px', top: '0px', width: '532px', height: '171px' }} />
      {/* Action Button: Cancel Mode */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Cancel Mode')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-sm rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '408px', top: '-3px', width: '116px', height: '58px' }}>
        <span className="truncate w-full text-center">Cancel Mode</span>
      </button>
      {/* Action Button: Button_1 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_1')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-sm rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '408px', top: '103px', width: '116px', height: '58px' }}>
        <span className="truncate w-full text-center">1</span>
      </button>
      {/* Action Button: Stop Mode */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Stop Mode')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '10px', top: '38px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Stop Mode</span>
      </button>
      {/* Action Button: Mode Home Position */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Mode Home Position')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '10px', top: '101px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Mode Home Position</span>
      </button>
      {/* Action Button: Mode End of Cycle */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Mode End of Cycle')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '103px', top: '38px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Mode End of Cycle</span>
      </button>
      {/* Action Button: Mode Release Enty */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Mode Release Enty')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '103px', top: '101px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Mode Release Enty</span>
      </button>
      {/* Action Button: Mode Single Step */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Mode Single Step')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '196px', top: '38px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Mode Single Step</span>
      </button>
      {/* Action Button: Mode SingleStep plus1 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Mode SingleStep plus1')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '196px', top: '101px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Mode SingleStep plus1</span>
      </button>
      {/* Action Button: Mode Empty Position */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Mode Empty Position')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '289px', top: '38px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Mode Empty Position</span>
      </button>
      {/* Action Button: Mode WithoutPart Dryrun */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Mode WithoutPart Dryrun')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '289px', top: '101px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Mode WithoutPart Dryrun</span>
      </button>
      {/* Siemens Graphic View: stop_Foreground_Blocked */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '10px', top: '38px', width: '90px', height: '60px' }}>
        <img src="/tia_graphics/SICAR_BackForground_LightGrey_R1.png" alt="stop_Foreground_Blocked" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Siemens Graphic View: home_Foreground_Blocked */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '11px', top: '101px', width: '90px', height: '60px' }}>
        <img src="/tia_graphics/Home.png" alt="home_Foreground_Blocked" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Siemens Graphic View: eoc_Foreground_Blocked */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '103px', top: '38px', width: '90px', height: '60px' }}>
        <img src="/tia_graphics/SICAR_BackForground_LightGrey_R1.png" alt="eoc_Foreground_Blocked" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Siemens Graphic View: relEntry_Foreground_Blocked */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '103px', top: '101px', width: '90px', height: '60px' }}>
        <img src="/tia_graphics/SICAR_BackForground_LightGrey_R1.png" alt="relEntry_Foreground_Blocked" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Siemens Graphic View: singleStep_Foreground_Blocked */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '196px', top: '38px', width: '90px', height: '60px' }}>
        <img src="/tia_graphics/SICAR_BackForground_LightGrey_R1.png" alt="singleStep_Foreground_Blocked" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Siemens Graphic View: stepPlus_Foreground_Blocked */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '196px', top: '101px', width: '90px', height: '60px' }}>
        <img src="/tia_graphics/SICAR_BackForground_LightGrey_R1.png" alt="stepPlus_Foreground_Blocked" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Diagonal Trace: emptyLine_Foreground_Blocked */}
      <svg viewBox="0 0 90 60" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '289px', top: '37px', width: '90px', height: '60px' }}>
        <line x1="0" y1="0" x2="90" y2="60" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Siemens Graphic View: noPart_Foreground_Blocked */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '289px', top: '101px', width: '90px', height: '60px' }}>
        <img src="/tia_graphics/SICAR_BackForground_LightGrey_R1.png" alt="noPart_Foreground_Blocked" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Header Label: Textfield_SelectedOPMode */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '196px', top: '1px', width: '34px', height: '24px' }}>
        <span className="truncate">Textfield SelectedOPMode</span>
      </div>
      {/* Siemens Graphic View: stop_Blocked */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '13px', top: '43px', width: '14px', height: '14px' }}>
        <img src="/tia_graphics/SICAR_Blocked-Orange-14x14_1.png" alt="stop_Blocked" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Siemens Graphic View: home_Blocked */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '13px', top: '103px', width: '14px', height: '14px' }}>
        <img src="/tia_graphics/Home.png" alt="home_Blocked" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Siemens Graphic View: eoc_Blocked */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '105px', top: '43px', width: '14px', height: '14px' }}>
        <img src="/tia_graphics/SICAR_Blocked-Orange-14x14_1.png" alt="eoc_Blocked" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Siemens Graphic View: relEntry_Blocked */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '104px', top: '103px', width: '14px', height: '14px' }}>
        <img src="/tia_graphics/SICAR_Blocked-Orange-14x14_1.png" alt="relEntry_Blocked" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Siemens Graphic View: singleStep_Blocked */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '197px', top: '43px', width: '14px', height: '14px' }}>
        <img src="/tia_graphics/SICAR_Blocked-Orange-14x14_1.png" alt="singleStep_Blocked" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Siemens Graphic View: stepPlus_Blocked */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '198px', top: '103px', width: '14px', height: '14px' }}>
        <img src="/tia_graphics/SICAR_Blocked-Orange-14x14_1.png" alt="stepPlus_Blocked" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Diagonal Trace: emptyLine_Blocked */}
      <svg viewBox="0 0 14 14" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '293px', top: '43px', width: '14px', height: '14px' }}>
        <line x1="0" y1="0" x2="14" y2="14" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Siemens Graphic View: noPart_Blocked */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '292px', top: '103px', width: '14px', height: '14px' }}>
        <img src="/tia_graphics/SICAR_Blocked-Orange-14x14_1.png" alt="noPart_Blocked" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Live OPC UA Status Badge */}
      <div className="absolute bottom-1 right-2 z-30 px-2 py-0.5 rounded bg-slate-900/80 text-emerald-300 text-[10px] font-mono border border-emerald-500/40 flex items-center gap-2">
        <span>OPC UA Live: {opcUaCount} tags</span>
      </div>
    </div>
  );
}

export default PopupSPECFUNCTIONSPopupComponent;
