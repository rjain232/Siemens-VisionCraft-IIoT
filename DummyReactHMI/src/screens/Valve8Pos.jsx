import React, { useState, useEffect, useRef } from 'react';

function Valve8PosComponent({ apiBaseUrl = '', wsBaseUrl = '', onNavigate = null } = {}) {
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
      ws.send(JSON.stringify({ type: 'SUBSCRIBE_OPCUA_TAGS', screen: "Valve8Pos", tags: ["Valve1To8_State","Valve1To8_Alarm","Index_ Valve1To8Diag","Valve1To8_Pos","Index_ Valve1To8"] }));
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
    <div className="relative bg-[#CED3D7] text-[#262221] font-sans border border-[#9CAFB7] shadow-2xl overflow-hidden select-none" style={{ width: '1317px', height: '673px', minHeight: '673px' }}>
      {/* Siemens TIA Portal Engineering Background */}
      <div className="absolute inset-0 bg-[#CED3D7]" />
      <div className="absolute inset-0 bg-[radial-gradient(#9CAFB7_1.2px,transparent_1.2px)] bg-[size:16px_16px] opacity-70 pointer-events-none" />

      {/* Diagnostic Row: OBJECT_37 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '2px', top: '226px', width: '635px', height: '25px' }}>
        <span className="truncate font-sans">Enable HOME</span>
      </div>
      {/* Diagnostic Row: OBJECT_40 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '642px', top: '96px', width: '635px', height: '25px' }}>
        <span className="truncate font-sans">pair monitoring</span>
      </div>
      {/* Diagnostic Row: OBJECT_42 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '642px', top: '70px', width: '635px', height: '25px' }}>
        <span className="truncate font-sans">"hardwareOK" missing</span>
      </div>
      {/* Diagnostic Row: OBJECT_47 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '642px', top: '174px', width: '635px', height: '25px' }}>
        <span className="truncate font-sans">Time monitoring expired, position Work not reached</span>
      </div>
      {/* Diagnostic Row: OBJECT_48 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '642px', top: '226px', width: '635px', height: '25px' }}>
        <span className="truncate font-sans">Position Home left without command</span>
      </div>
      {/* Diagnostic Row: OBJECT_51 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '642px', top: '252px', width: '635px', height: '25px' }}>
        <span className="truncate font-sans">Position Home left without command</span>
      </div>
      {/* Diagnostic Row: OBJECT_15 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '2px', top: '252px', width: '635px', height: '25px' }}>
        <span className="truncate font-sans">Position WORK</span>
      </div>
      {/* Diagnostic Row: OBJECT_24 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '2px', top: '278px', width: '635px', height: '25px' }}>
        <span className="truncate font-sans">Position HOME</span>
      </div>
      {/* Diagnostic Row: OBJECT_27 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '2px', top: '356px', width: '635px', height: '25px' }}>
        <span className="truncate font-sans">Output WORK</span>
      </div>
      {/* Diagnostic Row: OBJECT_28 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '2px', top: '382px', width: '635px', height: '25px' }}>
        <span className="truncate font-sans">Output HOME</span>
      </div>
      {/* Diagnostic Row: OBJECT_30 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '2px', top: '122px', width: '635px', height: '25px' }}>
        <span className="truncate font-sans">Manual mode active</span>
      </div>
      {/* Diagnostic Row: OBJECT_31 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '2px', top: '96px', width: '635px', height: '25px' }}>
        <span className="truncate font-sans">Automatic mode active</span>
      </div>
      {/* Diagnostic Row: OBJECT_33 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '2px', top: '174px', width: '635px', height: '25px' }}>
        <span className="truncate font-sans">Start HOME in automatic mode</span>
      </div>
      {/* Diagnostic Row: OBJECT_34 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '2px', top: '148px', width: '635px', height: '25px' }}>
        <span className="truncate font-sans">Start WORK in automatic mode</span>
      </div>
      {/* Diagnostic Row: OBJECT_35 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '2px', top: '200px', width: '635px', height: '25px' }}>
        <span className="truncate font-sans">Enable WORK</span>
      </div>
      {/* Diagnostic Row: OBJ1 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '642px', top: '122px', width: '635px', height: '25px' }}>
        <span className="truncate font-sans">No enable Work, "enableWork" missing</span>
      </div>
      {/* Diagnostic Row: OBJECT_2 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '642px', top: '148px', width: '635px', height: '25px' }}>
        <span className="truncate font-sans">No enable Home, "enableHome" missing</span>
      </div>
      {/* Diagnostic Row: OBJECT_3 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '642px', top: '200px', width: '635px', height: '25px' }}>
        <span className="truncate font-sans">Time monitoring expired, position Home not reached</span>
      </div>
      {/* Diagnostic Row: OBJECT_4 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '642px', top: '278px', width: '635px', height: '25px' }}>
        <span className="truncate font-sans">Time monitoring expired, position Work not left</span>
      </div>
      {/* Diagnostic Row: OBJECT_5 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '642px', top: '304px', width: '635px', height: '25px' }}>
        <span className="truncate font-sans">Time monitoring expired, position Home not left</span>
      </div>
      {/* Diagnostic Row: OBJECT_1 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '2px', top: '330px', width: '635px', height: '25px' }}>
        <span className="truncate font-sans">Hardware OK</span>
      </div>
      {/* Diagnostic Row: OBJECT_6 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '2px', top: '304px', width: '635px', height: '25px' }}>
        <span className="truncate font-sans">Enable Block</span>
      </div>
      {/* Diagnostic Row: Reserved_2 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '642px', top: '330px', width: '635px', height: '25px' }}>
        <span className="truncate font-sans">safetyOK missing</span>
      </div>
      {/* Diagnostic Row: OBJECT_7 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '2px', top: '70px', width: '635px', height: '25px' }}>
        <span className="truncate font-sans">safetyOK</span>
      </div>
      {/* Siemens Graphic View: Grafik_Cylinder_23 */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '1150px', top: '470px', width: '60px', height: '112px' }}>
        <img src="/tia_graphics/SICAR_Zylinder_60x112.png" alt="Grafik_Cylinder_23" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Siemens Graphic View: Grafik_Cylinder_22 */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '995px', top: '470px', width: '60px', height: '112px' }}>
        <img src="/tia_graphics/SICAR_Zylinder_60x112.png" alt="Grafik_Cylinder_22" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Siemens Graphic View: Grafik_Cylinder_21 */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '841px', top: '471px', width: '60px', height: '112px' }}>
        <img src="/tia_graphics/SICAR_Zylinder_60x112.png" alt="Grafik_Cylinder_21" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Siemens Graphic View: Grafik_Cylinder_20 */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '687px', top: '470px', width: '60px', height: '112px' }}>
        <img src="/tia_graphics/SICAR_Zylinder_60x112.png" alt="Grafik_Cylinder_20" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Siemens Graphic View: Grafik_Cylinder_19 */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '532px', top: '470px', width: '60px', height: '112px' }}>
        <img src="/tia_graphics/SICAR_Zylinder_60x112.png" alt="Grafik_Cylinder_19" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Siemens Graphic View: Grafik_Cylinder_18 */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '378px', top: '470px', width: '60px', height: '112px' }}>
        <img src="/tia_graphics/SICAR_Zylinder_60x112.png" alt="Grafik_Cylinder_18" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Siemens Graphic View: Grafik_Cylinder_17 */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '224px', top: '470px', width: '60px', height: '112px' }}>
        <img src="/tia_graphics/SICAR_Zylinder_60x112.png" alt="Grafik_Cylinder_17" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Siemens Graphic View: Grafik_Cylinder_16 */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '101px', top: '467px', width: '60px', height: '112px' }}>
        <img src="/tia_graphics/SICAR_Zylinder_60x112.png" alt="Grafik_Cylinder_16" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Action Button: Tec-Unit-Diag_Legend */}
      <button onClick={() => window.openSiemensLegendPopup && window.openSiemensLegendPopup()} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '1184px', top: '2px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Legend</span>
      </button>
      {/* Action Button: Button_Back */}
      <button onClick={() => window.historyBackOrStation && window.historyBackOrStation()} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '2px', top: '2px', width: '90px', height: '60px' }}>
        <span className="flex items-center gap-1.5 truncate"><img src="/tia_graphics/SICAR_Back01_Black_24x12.png" alt="" className="w-3.5 h-2.5 brightness-200 invert" onError={(e)=>{e.target.style.display='none';}} /><span className="truncate">Back</span></span>
      </button>
      {/* Header Interactive Selector Dropdown: Title_ScreenOverview_X390_Y2_1 */}
      <select value={liveTags["Title_ScreenOverview_X390_Y2_1"] ?? liveTags["Index_ Valve1To8"] !== undefined ? String(liveTags["Title_ScreenOverview_X390_Y2_1"] ?? liveTags["Index_ Valve1To8"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('Title_ScreenOverview_X390_Y2_1', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-medium text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '511px', top: '5px', width: '162px', height: '30px' }}>
        {(liveTags["Title_ScreenOverview_X390_Y2_1"] ?? liveTags["Index_ Valve1To8"]) !== undefined && <option value={String(liveTags["Title_ScreenOverview_X390_Y2_1"] ?? liveTags["Index_ Valve1To8"])}>{String(liveTags["Title_ScreenOverview_X390_Y2_1"] ?? liveTags["Index_ Valve1To8"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Header Label: TecUnit_Type */}
      <div className="absolute bg-transparent text-[#262221] font-bold text-xs tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '571px', top: '35px', width: '200px', height: '22px' }}>
        <span className="truncate">TecUnit: Valve1To8Pos</span>
      </div>
      {/* Header Interactive Selector Dropdown: Title_ScreenOverview_X390_Y2 */}
      <select value={liveTags["Title_ScreenOverview_X390_Y2"] ?? liveTags["Index_ Valve1To8Diag"] !== undefined ? String(liveTags["Title_ScreenOverview_X390_Y2"] ?? liveTags["Index_ Valve1To8Diag"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('Title_ScreenOverview_X390_Y2', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-medium text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '687px', top: '5px', width: '144px', height: '30px' }}>
        {(liveTags["Title_ScreenOverview_X390_Y2"] ?? liveTags["Index_ Valve1To8Diag"]) !== undefined && <option value={String(liveTags["Title_ScreenOverview_X390_Y2"] ?? liveTags["Index_ Valve1To8Diag"])}>{String(liveTags["Title_ScreenOverview_X390_Y2"] ?? liveTags["Index_ Valve1To8Diag"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Header Label: Textfield_Overview_Alarms */}
      <div className="absolute bg-[#F5DCDD] text-[#dc2626] border border-[#dc2626] font-bold text-xs rounded-sm shadow-sm flex items-center justify-center px-1.5 z-20" style={{ left: '910px', top: '32px', width: '100px', height: '25px' }}>
        <span className="truncate">Alarms</span>
      </div>
      {/* Header Label: Textfield_Overview_State_1 */}
      <div className="absolute bg-[#E2F0E5] text-[#15803d] border border-[#15803d] font-bold text-xs rounded-sm shadow-sm flex items-center justify-center px-1.5 z-20" style={{ left: '284px', top: '32px', width: '100px', height: '25px' }}>
        <span className="truncate">State</span>
      </div>
      {/* Siemens Graphic View: Text_Cylinder_23 */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '1156px', top: '474px', width: '50px', height: '21px' }}>
        <img src="/tia_graphics/SICAR_Zylinder_60x112.png" alt="Text_Cylinder_23" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Siemens Graphic View: Text_Cylinder_22 */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '1001px', top: '474px', width: '50px', height: '21px' }}>
        <img src="/tia_graphics/SICAR_Zylinder_60x112.png" alt="Text_Cylinder_22" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Siemens Graphic View: Text_Cylinder_21 */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '847px', top: '475px', width: '50px', height: '21px' }}>
        <img src="/tia_graphics/SICAR_Zylinder_60x112.png" alt="Text_Cylinder_21" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Siemens Graphic View: Text_Cylinder_20 */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '693px', top: '474px', width: '50px', height: '21px' }}>
        <img src="/tia_graphics/SICAR_Zylinder_60x112.png" alt="Text_Cylinder_20" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Siemens Graphic View: Text_Cylinder_19 */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '538px', top: '474px', width: '50px', height: '21px' }}>
        <img src="/tia_graphics/SICAR_Zylinder_60x112.png" alt="Text_Cylinder_19" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Siemens Graphic View: Text_Cylinder_18 */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '384px', top: '474px', width: '50px', height: '21px' }}>
        <img src="/tia_graphics/SICAR_Zylinder_60x112.png" alt="Text_Cylinder_18" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Siemens Graphic View: Text_Cylinder_17 */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '230px', top: '474px', width: '50px', height: '21px' }}>
        <img src="/tia_graphics/SICAR_Zylinder_60x112.png" alt="Text_Cylinder_17" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Siemens Graphic View: Text_Cylinder_16 */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '107px', top: '471px', width: '50px', height: '21px' }}>
        <img src="/tia_graphics/SICAR_Zylinder_60x112.png" alt="Text_Cylinder_16" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Actuator Badge: Position_Left_9 */}
      <div className="absolute bg-[#DEDFE1] text-[#15803d] border-[#15803d] font-bold text-[9px] shadow-sm border rounded-sm flex items-center justify-center text-[10px] leading-tight px-0.5 z-20" style={{ left: '10px', top: '542px', width: '45px', height: '20px' }}>
        <span className="truncate">HOME</span>
      </div>
      {/* Actuator Badge: Position_Left_10 */}
      <div className="absolute bg-[#DEDFE1] text-[#15803d] border-[#15803d] font-bold text-[9px] shadow-sm border rounded-sm flex items-center justify-center text-[10px] leading-tight px-0.5 z-20" style={{ left: '10px', top: '498px', width: '45px', height: '20px' }}>
        <span className="truncate">WORK</span>
      </div>
      {/* Actuator Badge: Position_Left_11 */}
      <div className="absolute bg-[#DEDFE1] text-[#dc2626] border-[#dc2626] font-bold text-[9px] shadow-sm border rounded-sm flex items-center justify-center text-[10px] leading-tight px-0.5 z-20" style={{ left: '10px', top: '520px', width: '45px', height: '20px' }}>
        <span className="truncate">ALARM</span>
      </div>
      {/* Actuator Badge: Position_Left_8 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border-[#B0B7BD] font-semibold shadow-sm border rounded-sm flex items-center justify-center text-[10px] leading-tight px-0.5 z-20" style={{ left: '1164px', top: '542px', width: '30px', height: '20px' }}>
        <span className="truncate">8H</span>
      </div>
      {/* Actuator Badge: Position_Right_8 */}
      <div className="absolute bg-[#D2D9BA] text-[#4A5320] border-[#838C5F] font-bold shadow-sm border rounded-sm flex items-center justify-center text-[10px] leading-tight px-0.5 z-20" style={{ left: '1164px', top: '498px', width: '30px', height: '20px' }}>
        <span className="truncate">8W</span>
      </div>
      {/* Actuator Badge: Position_Y8 */}
      <div className="absolute bg-[#FFFFFF] text-[#262221] border-[#B0B7BD] font-bold shadow-sm border rounded-sm flex items-center justify-center text-[10px] leading-tight px-0.5 z-20" style={{ left: '1164px', top: '520px', width: '30px', height: '20px' }}>
        <span className="truncate">Y8</span>
      </div>
      {/* Actuator Badge: Position_Left_7 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border-[#B0B7BD] font-semibold shadow-sm border rounded-sm flex items-center justify-center text-[10px] leading-tight px-0.5 z-20" style={{ left: '1009px', top: '542px', width: '30px', height: '20px' }}>
        <span className="truncate">7H</span>
      </div>
      {/* Actuator Badge: Position_Right_7 */}
      <div className="absolute bg-[#D2D9BA] text-[#4A5320] border-[#838C5F] font-bold shadow-sm border rounded-sm flex items-center justify-center text-[10px] leading-tight px-0.5 z-20" style={{ left: '1009px', top: '498px', width: '30px', height: '20px' }}>
        <span className="truncate">7W</span>
      </div>
      {/* Actuator Badge: Position_Y7 */}
      <div className="absolute bg-[#FFFFFF] text-[#262221] border-[#B0B7BD] font-bold shadow-sm border rounded-sm flex items-center justify-center text-[10px] leading-tight px-0.5 z-20" style={{ left: '1009px', top: '520px', width: '30px', height: '20px' }}>
        <span className="truncate">Y7</span>
      </div>
      {/* Actuator Badge: Position_Left_6 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border-[#B0B7BD] font-semibold shadow-sm border rounded-sm flex items-center justify-center text-[10px] leading-tight px-0.5 z-20" style={{ left: '855px', top: '542px', width: '30px', height: '20px' }}>
        <span className="truncate">6H</span>
      </div>
      {/* Actuator Badge: Position_Right_6 */}
      <div className="absolute bg-[#D2D9BA] text-[#4A5320] border-[#838C5F] font-bold shadow-sm border rounded-sm flex items-center justify-center text-[10px] leading-tight px-0.5 z-20" style={{ left: '855px', top: '498px', width: '30px', height: '20px' }}>
        <span className="truncate">6W</span>
      </div>
      {/* Actuator Badge: Position_Y6 */}
      <div className="absolute bg-[#FFFFFF] text-[#262221] border-[#B0B7BD] font-bold shadow-sm border rounded-sm flex items-center justify-center text-[10px] leading-tight px-0.5 z-20" style={{ left: '855px', top: '520px', width: '30px', height: '20px' }}>
        <span className="truncate">Y6</span>
      </div>
      {/* Actuator Badge: Position_Left_5 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border-[#B0B7BD] font-semibold shadow-sm border rounded-sm flex items-center justify-center text-[10px] leading-tight px-0.5 z-20" style={{ left: '701px', top: '542px', width: '30px', height: '20px' }}>
        <span className="truncate">5H</span>
      </div>
      {/* Actuator Badge: Position_Right_5 */}
      <div className="absolute bg-[#D2D9BA] text-[#4A5320] border-[#838C5F] font-bold shadow-sm border rounded-sm flex items-center justify-center text-[10px] leading-tight px-0.5 z-20" style={{ left: '701px', top: '498px', width: '30px', height: '20px' }}>
        <span className="truncate">5W</span>
      </div>
      {/* Actuator Badge: Position_Y5 */}
      <div className="absolute bg-[#FFFFFF] text-[#262221] border-[#B0B7BD] font-bold shadow-sm border rounded-sm flex items-center justify-center text-[10px] leading-tight px-0.5 z-20" style={{ left: '701px', top: '520px', width: '30px', height: '20px' }}>
        <span className="truncate">Y5</span>
      </div>
      {/* Actuator Badge: Position_Left_4 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border-[#B0B7BD] font-semibold shadow-sm border rounded-sm flex items-center justify-center text-[10px] leading-tight px-0.5 z-20" style={{ left: '546px', top: '542px', width: '30px', height: '20px' }}>
        <span className="truncate">4H</span>
      </div>
      {/* Actuator Badge: Position_Right_4 */}
      <div className="absolute bg-[#D2D9BA] text-[#4A5320] border-[#838C5F] font-bold shadow-sm border rounded-sm flex items-center justify-center text-[10px] leading-tight px-0.5 z-20" style={{ left: '546px', top: '498px', width: '30px', height: '20px' }}>
        <span className="truncate">4W</span>
      </div>
      {/* Actuator Badge: Position_Y4 */}
      <div className="absolute bg-[#FFFFFF] text-[#262221] border-[#B0B7BD] font-bold shadow-sm border rounded-sm flex items-center justify-center text-[10px] leading-tight px-0.5 z-20" style={{ left: '546px', top: '520px', width: '30px', height: '20px' }}>
        <span className="truncate">Y4</span>
      </div>
      {/* Actuator Badge: Position_Left_3 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border-[#B0B7BD] font-semibold shadow-sm border rounded-sm flex items-center justify-center text-[10px] leading-tight px-0.5 z-20" style={{ left: '392px', top: '542px', width: '30px', height: '20px' }}>
        <span className="truncate">3H</span>
      </div>
      {/* Actuator Badge: Position_Right_3 */}
      <div className="absolute bg-[#D2D9BA] text-[#4A5320] border-[#838C5F] font-bold shadow-sm border rounded-sm flex items-center justify-center text-[10px] leading-tight px-0.5 z-20" style={{ left: '392px', top: '498px', width: '30px', height: '20px' }}>
        <span className="truncate">3W</span>
      </div>
      {/* Actuator Badge: Position_Y3 */}
      <div className="absolute bg-[#FFFFFF] text-[#262221] border-[#B0B7BD] font-bold shadow-sm border rounded-sm flex items-center justify-center text-[10px] leading-tight px-0.5 z-20" style={{ left: '392px', top: '520px', width: '30px', height: '20px' }}>
        <span className="truncate">Y3</span>
      </div>
      {/* Actuator Badge: Position_Left_2 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border-[#B0B7BD] font-semibold shadow-sm border rounded-sm flex items-center justify-center text-[10px] leading-tight px-0.5 z-20" style={{ left: '238px', top: '542px', width: '30px', height: '20px' }}>
        <span className="truncate">2H</span>
      </div>
      {/* Actuator Badge: Position_Right_2 */}
      <div className="absolute bg-[#D2D9BA] text-[#4A5320] border-[#838C5F] font-bold shadow-sm border rounded-sm flex items-center justify-center text-[10px] leading-tight px-0.5 z-20" style={{ left: '238px', top: '498px', width: '30px', height: '20px' }}>
        <span className="truncate">2W</span>
      </div>
      {/* Actuator Badge: Position_Y2 */}
      <div className="absolute bg-[#FFFFFF] text-[#262221] border-[#B0B7BD] font-bold shadow-sm border rounded-sm flex items-center justify-center text-[10px] leading-tight px-0.5 z-20" style={{ left: '238px', top: '520px', width: '30px', height: '20px' }}>
        <span className="truncate">Y2</span>
      </div>
      {/* Actuator Badge: Position_Right_1 */}
      <div className="absolute bg-[#D2D9BA] text-[#4A5320] border-[#838C5F] font-bold shadow-sm border rounded-sm flex items-center justify-center text-[10px] leading-tight px-0.5 z-20" style={{ left: '115px', top: '495px', width: '30px', height: '20px' }}>
        <span className="truncate">1W</span>
      </div>
      {/* Actuator Badge: Position_Left_1 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border-[#B0B7BD] font-semibold shadow-sm border rounded-sm flex items-center justify-center text-[10px] leading-tight px-0.5 z-20" style={{ left: '115px', top: '539px', width: '30px', height: '20px' }}>
        <span className="truncate">1H</span>
      </div>
      {/* Actuator Badge: Position_Y1 */}
      <div className="absolute bg-[#FFFFFF] text-[#262221] border-[#B0B7BD] font-bold shadow-sm border rounded-sm flex items-center justify-center text-[10px] leading-tight px-0.5 z-20" style={{ left: '115px', top: '517px', width: '30px', height: '20px' }}>
        <span className="truncate">Y1</span>
      </div>
      {/* Top Header Divider Line */}
      <div className="absolute border-t-2 border-[#9CAFB7] z-10" style={{ left: '0px', top: '64px', width: '100%' }} />
      {/* Live OPC UA Status Badge */}
      <div className="absolute bottom-1 right-2 z-30 px-2 py-0.5 rounded bg-slate-900/80 text-emerald-300 text-[10px] font-mono border border-emerald-500/40 flex items-center gap-2">
        <span>OPC UA Live: {opcUaCount} tags</span>
      </div>
    </div>
  );
}

export default Valve8PosComponent;
