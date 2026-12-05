import React, { useState, useEffect, useRef } from 'react';

function Screen_190RB02V23Component({ apiBaseUrl = '', wsBaseUrl = '', onNavigate = null } = {}) {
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
      ws.send(JSON.stringify({ type: 'SUBSCRIBE_OPCUA_TAGS', screen: "190RB02_V23", tags: [] }));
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
    <div className="relative bg-[#CED3D7] text-[#262221] font-sans border border-[#9CAFB7] shadow-2xl overflow-hidden select-none" style={{ width: '1316px', height: '674px', minHeight: '674px' }}>
      {/* Siemens TIA Portal Engineering Background */}
      <div className="absolute inset-0 bg-[#CED3D7]" />
      <div className="absolute inset-0 bg-[radial-gradient(#9CAFB7_1.2px,transparent_1.2px)] bg-[size:16px_16px] opacity-70 pointer-events-none" />

      {/* Siemens Graphic View: Graphic view_2 */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '215px', top: '99px', width: '741px', height: '526px' }}>
        <img src="/tia_graphics/190RB02_J5_Gripper.png" alt="Graphic view_2" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_2 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '392px', top: '5px', width: '510px', height: '57px' }}>
        <span className="truncate">190RB02 V23</span>
      </div>
      {/* Diagonal Trace: Line_7 */}
      <svg viewBox="0 0 186 145" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '327px', top: '373px', width: '186px', height: '145px' }}>
        <line x1="0" y1="0" x2="186" y2="145" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagonal Trace: Line_5 */}
      <svg viewBox="0 0 172 149" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '691px', top: '377px', width: '172px', height: '149px' }}>
        <line x1="0" y1="0" x2="172" y2="149" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagonal Trace: Line_13 */}
      <svg viewBox="0 0 121 209" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '218px', top: '149px', width: '121px', height: '209px' }}>
        <line x1="0" y1="0" x2="121" y2="209" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagonal Trace: Line_3 */}
      <svg viewBox="0 0 154 97" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '807px', top: '368px', width: '154px', height: '97px' }}>
        <line x1="0" y1="0" x2="154" y2="97" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagonal Trace: Line_14 */}
      <svg viewBox="0 0 96 148" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '326px', top: '196px', width: '96px', height: '148px' }}>
        <line x1="0" y1="0" x2="96" y2="148" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagonal Trace: Line_9 */}
      <svg viewBox="0 0 130 67" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '148px', top: '411px', width: '130px', height: '67px' }}>
        <line x1="0" y1="0" x2="130" y2="67" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_1 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1130px', top: '78px', width: '139px', height: '57px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 1</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_3 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1130px', top: '144px', width: '139px', height: '57px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 3</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_4 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1130px', top: '144px', width: '139px', height: '57px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 4</span>
      </div>
      {/* Diagonal Trace: Line_10 */}
      <svg viewBox="0 0 105 69" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '858px', top: '213px', width: '105px', height: '69px' }}>
        <line x1="0" y1="0" x2="105" y2="69" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagonal Trace: Line_4 */}
      <svg viewBox="0 0 56 114" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '603px', top: '164px', width: '56px', height: '114px' }}>
        <line x1="0" y1="0" x2="56" y2="114" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagonal Trace: Line_11 */}
      <svg viewBox="0 0 113 52" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '164px', top: '361px', width: '113px', height: '52px' }}>
        <line x1="0" y1="0" x2="113" y2="52" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagonal Trace: Line_6 */}
      <svg viewBox="0 0 73 74" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '612px', top: '444px', width: '73px', height: '74px' }}>
        <line x1="0" y1="0" x2="73" y2="74" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Action Button: Button_Back */}
      <button onClick={() => window.historyBackOrStation && window.historyBackOrStation()} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '2px', top: '2px', width: '90px', height: '60px' }}>
        <span className="flex items-center gap-1.5 truncate"><img src="/tia_graphics/SICAR_Back01_Black_24x12.png" alt="" className="w-3.5 h-2.5 brightness-200 invert" onError={(e)=>{e.target.style.display='none';}} /><span className="truncate">Back</span></span>
      </button>
      {/* Action Button: Fusszeile_Button_ManualOPMode1_4 */}
      <button onClick={() => window.togglePlcManualMode && window.togglePlcManualMode('Fusszeile_Button_ManualOPMode1_4')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '1181px', top: '2px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Manual OP 4</span>
      </button>
      {/* Action Button: Fusszeile_Button_ManualOPMode1_1 */}
      <button onClick={() => window.togglePlcManualMode && window.togglePlcManualMode('Fusszeile_Button_ManualOPMode1_1')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '1088px', top: '2px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Manual OP 1</span>
      </button>
      {/* Diagnostic Row: 文本域_11 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '623px', top: '75px', width: '134px', height: '40px' }}>
        <span className="truncate font-sans">ST190 Sensor Channel #11</span>
      </div>
      {/* Diagnostic Row: 文本域_1 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '990px', top: '242px', width: '134px', height: '40px' }}>
        <span className="truncate font-sans">ST190 Home Pos Sensor [E1.0]</span>
      </div>
      {/* Diagnostic Row: 文本域_2 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '990px', top: '334px', width: '134px', height: '40px' }}>
        <span className="truncate font-sans">ST190 Home Pos Sensor [E2.0]</span>
      </div>
      {/* Diagnostic Row: 文本域_3 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '971px', top: '431px', width: '134px', height: '40px' }}>
        <span className="truncate font-sans">ST190 Part Present Sensor [B3]</span>
      </div>
      {/* Diagnostic Row: 文本域_4 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '874px', top: '515px', width: '134px', height: '40px' }}>
        <span className="truncate font-sans">ST190 Work Pos Sensor [A4.0]</span>
      </div>
      {/* Diagnostic Row: 文本域_5 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '640px', top: '526px', width: '134px', height: '40px' }}>
        <span className="truncate font-sans">ST190 Home Pos Sensor [E5.0]</span>
      </div>
      {/* Diagnostic Row: 文本域_6 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '258px', top: '526px', width: '134px', height: '40px' }}>
        <span className="truncate font-sans">ST190 Work Pos Sensor [A6.0]</span>
      </div>
      {/* Diagnostic Row: 文本域_7 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '398px', top: '552px', width: '134px', height: '40px' }}>
        <span className="truncate font-sans">ST190 Sensor Channel #7</span>
      </div>
      {/* Diagnostic Row: 文本域_8 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '75px', top: '482px', width: '134px', height: '40px' }}>
        <span className="truncate font-sans">ST190 Part Present Sensor [B8]</span>
      </div>
      {/* Diagnostic Row: 文本域_9 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '28px', top: '377px', width: '134px', height: '40px' }}>
        <span className="truncate font-sans">ST190 Part Present Sensor [B9]</span>
      </div>
      {/* Diagnostic Row: 文本域_10 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '14px', top: '268px', width: '134px', height: '40px' }}>
        <span className="truncate font-sans">ST190 Home Pos Sensor [E10.0]</span>
      </div>
      {/* Diagnostic Row: 文本域_13 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '245px', top: '99px', width: '134px', height: '40px' }}>
        <span className="truncate font-sans">ST190 Sensor Channel #13</span>
      </div>
      {/* Diagnostic Row: 文本域_14 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '399px', top: '92px', width: '134px', height: '40px' }}>
        <span className="truncate font-sans">ST190 Sensor Channel #14</span>
      </div>
      {/* Diagonal Trace: Line_15 */}
      <svg viewBox="0 0 36 83" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '463px', top: '182px', width: '36px', height: '83px' }}>
        <line x1="0" y1="0" x2="36" y2="83" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagonal Trace: Line_1 */}
      <svg viewBox="0 0 81 29" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '912px', top: '300px', width: '81px', height: '29px' }}>
        <line x1="0" y1="0" x2="81" y2="29" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagonal Trace: Line_8 */}
      <svg viewBox="0 0 23 91" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '466px', top: '452px', width: '23px', height: '91px' }}>
        <line x1="0" y1="0" x2="23" y2="91" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_44 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '285px', top: '139px', width: '52px', height: '19px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 44</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_5 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '437px', top: '132px', width: '52px', height: '19px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 5</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_9 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1034px', top: '282px', width: '52px', height: '19px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 9</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_12 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '669px', top: '115px', width: '52px', height: '19px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 12</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_14 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1033px', top: '374px', width: '52px', height: '19px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 14</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_17 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1015px', top: '471px', width: '52px', height: '19px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 17</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_20 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '922px', top: '556px', width: '52px', height: '19px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 20</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_23 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '688px', top: '566px', width: '52px', height: '19px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 23</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_28 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '432px', top: '593px', width: '52px', height: '19px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 28</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_29 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '297px', top: '566px', width: '52px', height: '19px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 29</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_32 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '115px', top: '526px', width: '52px', height: '19px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 32</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_35 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '72px', top: '423px', width: '52px', height: '19px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 35</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_39 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '56px', top: '313px', width: '52px', height: '19px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 39</span>
      </div>
      {/* Diagonal Trace: Line_12 */}
      <svg viewBox="0 0 124 7" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '150px', top: '304px', width: '124px', height: '7px' }}>
        <line x1="0" y1="0" x2="124" y2="7" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_45 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '285px', top: '159px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 45</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_46 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '312px', top: '159px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 46</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_6 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '437px', top: '152px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 6</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_7 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '464px', top: '152px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 7</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_8 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1061px', top: '302px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 8</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_10 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1034px', top: '302px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 10</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_11 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '696px', top: '135px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 11</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_13 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '669px', top: '135px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 13</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_15 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1033px', top: '394px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 15</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_16 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1060px', top: '394px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 16</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_18 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1015px', top: '491px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 18</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_19 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1042px', top: '491px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 19</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_21 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '922px', top: '576px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 21</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_22 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '949px', top: '576px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 22</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_24 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '688px', top: '586px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 24</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_25 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '715px', top: '586px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 25</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_26 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '432px', top: '613px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 26</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_27 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '459px', top: '613px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 27</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_30 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '297px', top: '586px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 30</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_31 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '324px', top: '586px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 31</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_33 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '115px', top: '546px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 33</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_34 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '142px', top: '546px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 34</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_36 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '72px', top: '443px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 36</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_37 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '99px', top: '443px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 37</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_38 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '83px', top: '333px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 38</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_40 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '56px', top: '333px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 40</span>
      </div>
      {/* Schematic Trace: Line_2 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '920px', top: '389px', width: '73px' }} />
      {/* Top Header Divider Line */}
      <div className="absolute border-t-2 border-[#9CAFB7] z-10" style={{ left: '0px', top: '64px', width: '100%' }} />
      {/* Live OPC UA Status Badge */}
      <div className="absolute bottom-1 right-2 z-30 px-2 py-0.5 rounded bg-slate-900/80 text-emerald-300 text-[10px] font-mono border border-emerald-500/40 flex items-center gap-2">
        <span>OPC UA Live: {opcUaCount} tags</span>
      </div>
    </div>
  );
}

export default Screen_190RB02V23Component;
