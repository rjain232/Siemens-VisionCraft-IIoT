import React, { useState, useEffect, useRef } from 'react';

function SWEServoHelpComponent({ apiBaseUrl = '', wsBaseUrl = '', onNavigate = null } = {}) {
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
      ws.send(JSON.stringify({ type: 'SUBSCRIBE_OPCUA_TAGS', screen: "SWEServoHelp", tags: ["HelpNumber"] }));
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
    <div className="relative bg-[#CED3D7] text-[#262221] font-sans border border-[#9CAFB7] shadow-2xl overflow-hidden select-none" style={{ width: '1316px', height: '681px', minHeight: '681px' }}>
      {/* Siemens TIA Portal Engineering Background */}
      <div className="absolute inset-0 bg-[#CED3D7]" />
      <div className="absolute inset-0 bg-[radial-gradient(#9CAFB7_1.2px,transparent_1.2px)] bg-[size:16px_16px] opacity-70 pointer-events-none" />

      {/* Group Container Rectangle: 矩形_24 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '16px', top: '90px', width: '1246px', height: '551px' }} />
      {/* Header Interactive Selector Dropdown: 符号 IO 域_8 */}
      <select value={liveTags["符号 IO 域_8"] ?? liveTags["HelpNumber"] !== undefined ? String(liveTags["符号 IO 域_8"] ?? liveTags["HelpNumber"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('符号 IO 域_8', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-sm rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '579px', top: '239px', width: '653px', height: '291px' }}>
        {(liveTags["符号 IO 域_8"] ?? liveTags["HelpNumber"]) !== undefined && <option value={String(liveTags["符号 IO 域_8"] ?? liveTags["HelpNumber"])}>{String(liveTags["符号 IO 域_8"] ?? liveTags["HelpNumber"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Header Interactive Selector Dropdown: 符号 IO 域_14 */}
      <select value={liveTags["符号 IO 域_14"] ?? liveTags["HelpNumber"] !== undefined ? String(liveTags["符号 IO 域_14"] ?? liveTags["HelpNumber"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('符号 IO 域_14', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-sm rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '61px', top: '239px', width: '490px', height: '293px' }}>
        {(liveTags["符号 IO 域_14"] ?? liveTags["HelpNumber"]) !== undefined && <option value={String(liveTags["符号 IO 域_14"] ?? liveTags["HelpNumber"])}>{String(liveTags["符号 IO 域_14"] ?? liveTags["HelpNumber"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Header Label: Title_ScreenOverview_X390_Y2 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '241px', top: '4px', width: '768px', height: '57px' }}>
        <span className="truncate">SWEServoHelp</span>
      </div>
      {/* Header Interactive Selector Dropdown: 符号 IO 域_15 */}
      <select value={liveTags["符号 IO 域_15"] ?? liveTags["HelpNumber"] !== undefined ? String(liveTags["符号 IO 域_15"] ?? liveTags["HelpNumber"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('符号 IO 域_15', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '454px', top: '130px', width: '696px', height: '39px' }}>
        {(liveTags["符号 IO 域_15"] ?? liveTags["HelpNumber"]) !== undefined && <option value={String(liveTags["符号 IO 域_15"] ?? liveTags["HelpNumber"])}>{String(liveTags["符号 IO 域_15"] ?? liveTags["HelpNumber"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Diagnostic Row: 文本域_1 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '65px', top: '187px', width: '487px', height: '52px' }}>
        <span className="truncate font-sans">Home Pos Sensor [E1.0]</span>
      </div>
      {/* Diagnostic Row: 文本域_39 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '62px', top: '132px', width: '260px', height: '43px' }}>
        <span className="truncate font-sans">Sensor Channel #39</span>
      </div>
      {/* Diagnostic Row: 文本域_2 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '590px', top: '193px', width: '383px', height: '29px' }}>
        <span className="truncate font-sans">Home Pos Sensor [E2.0]</span>
      </div>
      {/* Action Button: Button_Back */}
      <button onClick={() => window.historyBackOrStation && window.historyBackOrStation()} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '2px', top: '2px', width: '90px', height: '60px' }}>
        <span className="flex items-center gap-1.5 truncate"><img src="/tia_graphics/SICAR_Back01_Black_24x12.png" alt="" className="w-3.5 h-2.5 brightness-200 invert" onError={(e)=>{e.target.style.display='none';}} /><span className="truncate">Back</span></span>
      </button>
      {/* Process Value IOField: IO Field_ROBOT INFO_1 */}
      <div title={String((liveTags["IO Field_ROBOT INFO_1"] ?? liveTags["IO Field_ROBOT INFO_1"] ?? liveTags["HelpNumber"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '332px', top: '132px', width: '76px', height: '45px' }}>
        <span className="truncate">{String((liveTags["IO Field_ROBOT INFO_1"] ?? liveTags["IO Field_ROBOT INFO_1"] ?? liveTags["HelpNumber"] ?? '0.00'))}</span>
      </div>
      {/* Top Header Divider Line */}
      <div className="absolute border-t-2 border-[#9CAFB7] z-10" style={{ left: '0px', top: '65px', width: '100%' }} />
      {/* Live OPC UA Status Badge */}
      <div className="absolute bottom-1 right-2 z-30 px-2 py-0.5 rounded bg-slate-900/80 text-emerald-300 text-[10px] font-mono border border-emerald-500/40 flex items-center gap-2">
        <span>OPC UA Live: {opcUaCount} tags</span>
      </div>
    </div>
  );
}

export default SWEServoHelpComponent;
