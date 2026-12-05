import React, { useState, useEffect, useRef } from 'react';

function Screen_030RB04J5Component({ apiBaseUrl = '', wsBaseUrl = '', onNavigate = null } = {}) {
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
      ws.send(JSON.stringify({ type: 'SUBSCRIBE_OPCUA_TAGS', screen: "030RB04_J5", tags: ["interfaceHmi.stateHeaderForAnimation[0]","GlobalRobotKUKAHmiInterfaceGripperHmi.EnbleDisplayGripper1","GlobalRobotKUKAHmiInterfaceGripperHmi.EnbleDisplayGripper2","GlobalRobotKUKAHmiInterfaceGripperHmi.ExtendedState[0]","GlobalRobotKUKAHmiInterfaceGripperHmi.ExtendedState[1]","GlobalRobotKUKAHmiInterfaceGripperHmi.ExtendedState[25]","GlobalRobotKUKAHmiInterfaceGripperHmi.ExtendedState[24]","GlobalRobotKUKAHmiInterfaceGripperHmi.ExtendedState[33]","GlobalRobotKUKAHmiInterfaceGripperHmi.ExtendedState[48]","GlobalRobotKUKAHmiInterfaceGripperHmi.ExtendedState[56]","GlobalRobotKUKAHmiInterfaceGripperHmi.ExtendedState[17]","GlobalRobotKUKAHmiInterfaceGripperHmi.ExtendedState[40]","GlobalRobotKUKAHmiInterfaceGripperHmi.ExtendedState[41]","GlobalRobotKUKAHmiInterfaceGripperHmi.ExtendedState[26]","GlobalRobotKUKAHmiInterfaceGripperHmi.ExtendedState[32]","GlobalRobotKUKAHmiInterfaceGripperHmi.ExtendedState[18]","GlobalRobotKUKAHmiInterfaceGripperHmi.ExtendedState[16]","GlobalRobotKUKAHmiInterfaceGripperHmi.ExtendedState[8]","GlobalRobotKUKAHmiInterfaceGripperHmi.ExtendedState[9]"] }));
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

      {/* Siemens Graphic View: Graphic view_2 */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '48px', top: '88px', width: '878px', height: '526px' }}>
        <img src="/tia_graphics/RB04_J5.png" alt="Graphic view_2" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Diagonal Trace: Line_8 */}
      <svg viewBox="0 0 244 129" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '704px', top: '336px', width: '244px', height: '129px' }}>
        <line x1="0" y1="0" x2="244" y2="129" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Header Label: Title_ScreenOverview_X390_Y2_5 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '393px', top: '4px', width: '510px', height: '57px' }}>
        <span className="truncate">030RB04 J5</span>
      </div>
      {/* Diagonal Trace: Line_10 */}
      <svg viewBox="0 0 276 88" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '660px', top: '224px', width: '276px', height: '88px' }}>
        <line x1="0" y1="0" x2="276" y2="88" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagonal Trace: Line_6 */}
      <svg viewBox="0 0 197 117" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '734px', top: '152px', width: '197px', height: '117px' }}>
        <line x1="0" y1="0" x2="197" y2="117" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagonal Trace: Line_3 */}
      <svg viewBox="0 0 136 150" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '454px', top: '128px', width: '136px', height: '150px' }}>
        <line x1="0" y1="0" x2="136" y2="150" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagonal Trace: Line_4 */}
      <svg viewBox="0 0 140 120" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '452px', top: '183px', width: '140px', height: '120px' }}>
        <line x1="0" y1="0" x2="140" y2="120" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagonal Trace: Line_9 */}
      <svg viewBox="0 0 124 70" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '464px', top: '417px', width: '124px', height: '70px' }}>
        <line x1="0" y1="0" x2="124" y2="70" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagonal Trace: Line_1 */}
      <svg viewBox="0 0 84 100" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '647px', top: '480px', width: '84px', height: '100px' }}>
        <line x1="0" y1="0" x2="84" y2="100" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_1 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1138px', top: '86px', width: '139px', height: '57px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 1</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_6 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1138px', top: '152px', width: '139px', height: '57px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 6</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_7 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1138px', top: '152px', width: '139px', height: '57px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 7</span>
      </div>
      {/* Action Button: Button_Back */}
      <button onClick={() => window.historyBackOrStation && window.historyBackOrStation()} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '2px', top: '2px', width: '90px', height: '60px' }}>
        <span className="flex items-center gap-1.5 truncate"><img src="/tia_graphics/SICAR_Back01_Black_24x12.png" alt="" className="w-3.5 h-2.5 brightness-200 invert" onError={(e)=>{e.target.style.display='none';}} /><span className="truncate">Back</span></span>
      </button>
      {/* Action Button: Fusszeile_Button_ManualOPMode1_1 */}
      <button onClick={() => window.togglePlcManualMode && window.togglePlcManualMode('Fusszeile_Button_ManualOPMode1_1')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '1184px', top: '2px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Manual OP 1</span>
      </button>
      {/* Diagnostic Row: 文本域_11 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '672px', top: '68px', width: '134px', height: '40px' }}>
        <span className="truncate font-sans">ST030 Sensor Channel #11</span>
      </div>
      {/* Diagnostic Row: 文本域_1 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '317px', top: '160px', width: '134px', height: '40px' }}>
        <span className="truncate font-sans">ST030 Home Pos Sensor [E1.0]</span>
      </div>
      {/* Diagnostic Row: 文本域_4 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '949px', top: '326px', width: '134px', height: '40px' }}>
        <span className="truncate font-sans">ST030 Work Pos Sensor [A4.0]</span>
      </div>
      {/* Diagnostic Row: 文本域_9 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '950px', top: '444px', width: '134px', height: '40px' }}>
        <span className="truncate font-sans">ST030 Part Present Sensor [B9]</span>
      </div>
      {/* Diagnostic Row: 文本域_13 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '577px', top: '578px', width: '134px', height: '40px' }}>
        <span className="truncate font-sans">ST030 Sensor Channel #13</span>
      </div>
      {/* Diagnostic Row: 文本域_12 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '328px', top: '464px', width: '134px', height: '40px' }}>
        <span className="truncate font-sans">ST030 Work Pos Sensor [A12.0]</span>
      </div>
      {/* Diagonal Trace: Line_11 */}
      <svg viewBox="0 0 167 18" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '783px', top: '331px', width: '167px', height: '18px' }}>
        <line x1="0" y1="0" x2="167" y2="18" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagonal Trace: Line_5 */}
      <svg viewBox="0 0 54 50" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '619px', top: '87px', width: '54px', height: '50px' }}>
        <line x1="0" y1="0" x2="54" y2="50" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Group Container Rectangle: Rectangle_10 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '713px', top: '111px', width: '52px', height: '43px' }} />
      {/* Header Label: Title_ScreenOverview_X390_Y2_88 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '0px', top: '1px', width: '52px', height: '19px' }}>
        <span className="truncate">030RB04 J5</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_4 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '0px', top: '1px', width: '52px', height: '19px' }}>
        <span className="truncate">030RB04 J5</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_22 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '713px', top: '112px', width: '52px', height: '19px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 22</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_25 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '0px', top: '1px', width: '52px', height: '19px' }}>
        <span className="truncate">030RB04 J5</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_28 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '0px', top: '2px', width: '52px', height: '19px' }}>
        <span className="truncate">030RB04 J5</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_19 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '0px', top: '1px', width: '52px', height: '19px' }}>
        <span className="truncate">030RB04 J5</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_111 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '0px', top: '21px', width: '25px', height: '21px' }}>
        <span className="truncate">030RB04 J5</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_90 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '27px', top: '21px', width: '25px', height: '21px' }}>
        <span className="truncate">030RB04 J5</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_2 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '0px', top: '21px', width: '25px', height: '21px' }}>
        <span className="truncate">030RB04 J5</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_3 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '27px', top: '21px', width: '25px', height: '21px' }}>
        <span className="truncate">030RB04 J5</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_20 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '713px', top: '132px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 20</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_21 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '740px', top: '132px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 21</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_23 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '0px', top: '21px', width: '25px', height: '21px' }}>
        <span className="truncate">030RB04 J5</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_24 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '27px', top: '21px', width: '25px', height: '21px' }}>
        <span className="truncate">030RB04 J5</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_26 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '0px', top: '22px', width: '25px', height: '21px' }}>
        <span className="truncate">030RB04 J5</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_27 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '27px', top: '22px', width: '25px', height: '21px' }}>
        <span className="truncate">030RB04 J5</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_17 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '0px', top: '21px', width: '25px', height: '21px' }}>
        <span className="truncate">030RB04 J5</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_18 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '27px', top: '21px', width: '25px', height: '21px' }}>
        <span className="truncate">030RB04 J5</span>
      </div>
      {/* Schematic Trace: Line_2 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '790px', top: '284px', width: '148px' }} />
      {/* Top Header Divider Line */}
      <div className="absolute border-t-2 border-[#9CAFB7] z-10" style={{ left: '0px', top: '67px', width: '100%' }} />
      {/* Live OPC UA Status Badge */}
      <div className="absolute bottom-1 right-2 z-30 px-2 py-0.5 rounded bg-slate-900/80 text-emerald-300 text-[10px] font-mono border border-emerald-500/40 flex items-center gap-2">
        <span>OPC UA Live: {opcUaCount} tags</span>
      </div>
    </div>
  );
}

export default Screen_030RB04J5Component;
