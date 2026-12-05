import React, { useState, useEffect, useRef } from 'react';

function Screen_030RB06J5Component({ apiBaseUrl = '', wsBaseUrl = '', onNavigate = null } = {}) {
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
      ws.send(JSON.stringify({ type: 'SUBSCRIBE_OPCUA_TAGS', screen: "030RB06_J5", tags: ["GlobalRobotKUKAHmiInterfaceGripperHmi.EnbleDisplayGripper1","GlobalRobotKUKAHmiInterfaceGripperHmi.EnbleDisplayGripper2","interfaceHmi.stateHeaderForAnimation[0]","GlobalRobotKUKAHmiInterfaceGripperHmi.ExtendedState[24]","GlobalRobotKUKAHmiInterfaceGripperHmi.ExtendedState[0]","GlobalRobotKUKAHmiInterfaceGripperHmi.ExtendedState[16]","GlobalRobotKUKAHmiInterfaceGripperHmi.ExtendedState[8]","GlobalRobotKUKAHmiInterfaceGripperHmi.ExtendedState[34]","GlobalRobotKUKAHmiInterfaceGripperHmi.ExtendedState[18]","GlobalRobotKUKAHmiInterfaceGripperHmi.ExtendedState[2]","GlobalRobotKUKAHmiInterfaceGripperHmi.ExtendedState[9]","GlobalRobotKUKAHmiInterfaceGripperHmi.ExtendedState[25]","GlobalRobotKUKAHmiInterfaceGripperHmi.ExtendedState[35]","GlobalRobotKUKAHmiInterfaceGripperHmi.ExtendedState[33]","GlobalRobotKUKAHmiInterfaceGripperHmi.ExtendedState[3]","GlobalRobotKUKAHmiInterfaceGripperHmi.ExtendedState[19]","GlobalRobotKUKAHmiInterfaceGripperHmi.ExtendedState[32]","GlobalRobotKUKAHmiInterfaceGripperHmi.ExtendedState[1]","GlobalRobotKUKAHmiInterfaceGripperHmi.ExtendedState[17]"] }));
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
    <div className="relative bg-[#CED3D7] text-[#262221] font-sans border border-[#9CAFB7] shadow-2xl overflow-hidden select-none" style={{ width: '1317px', height: '695px', minHeight: '695px' }}>
      {/* Siemens TIA Portal Engineering Background */}
      <div className="absolute inset-0 bg-[#CED3D7]" />
      <div className="absolute inset-0 bg-[radial-gradient(#9CAFB7_1.2px,transparent_1.2px)] bg-[size:16px_16px] opacity-70 pointer-events-none" />

      {/* Siemens Graphic View: Graphic view_2 */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '277px', top: '106px', width: '704px', height: '526px' }}>
        <img src="/tia_graphics/190RB06_J5_Gripper.png" alt="Graphic view_2" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_5 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '393px', top: '4px', width: '510px', height: '57px' }}>
        <span className="truncate">030RB06 J5</span>
      </div>
      {/* Diagonal Trace: Line_13 */}
      <svg viewBox="0 0 201 77" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '184px', top: '262px', width: '201px', height: '77px' }}>
        <line x1="0" y1="0" x2="201" y2="77" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagonal Trace: Line_10 */}
      <svg viewBox="0 0 140 63" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '159px', top: '485px', width: '140px', height: '63px' }}>
        <line x1="0" y1="0" x2="140" y2="63" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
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
      {/* Diagonal Trace: Line_5 */}
      <svg viewBox="0 0 115 56" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '870px', top: '375px', width: '115px', height: '56px' }}>
        <line x1="0" y1="0" x2="115" y2="56" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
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
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1001px', top: '173px', width: '134px', height: '40px' }}>
        <span className="truncate font-sans">ST030 Sensor Channel #11</span>
      </div>
      {/* Diagnostic Row: 文本域_4 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '985px', top: '415px', width: '134px', height: '40px' }}>
        <span className="truncate font-sans">ST030 Work Pos Sensor [A4.0]</span>
      </div>
      {/* Diagnostic Row: 文本域_5 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '985px', top: '548px', width: '134px', height: '40px' }}>
        <span className="truncate font-sans">ST030 Home Pos Sensor [E5.0]</span>
      </div>
      {/* Diagnostic Row: 文本域_6 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '624px', top: '574px', width: '134px', height: '40px' }}>
        <span className="truncate font-sans">ST030 Work Pos Sensor [A6.0]</span>
      </div>
      {/* Diagnostic Row: 文本域_7 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '440px', top: '537px', width: '134px', height: '40px' }}>
        <span className="truncate font-sans">ST030 Sensor Channel #7</span>
      </div>
      {/* Diagnostic Row: 文本域_8 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '128px', top: '568px', width: '134px', height: '40px' }}>
        <span className="truncate font-sans">ST030 Part Present Sensor [B8]</span>
      </div>
      {/* Diagnostic Row: 文本域_9 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '20px', top: '516px', width: '134px', height: '40px' }}>
        <span className="truncate font-sans">ST030 Part Present Sensor [B9]</span>
      </div>
      {/* Diagnostic Row: 文本域_12 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '30px', top: '335px', width: '134px', height: '40px' }}>
        <span className="truncate font-sans">ST030 Work Pos Sensor [A12.0]</span>
      </div>
      {/* Diagnostic Row: 文本域_14 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '472px', top: '77px', width: '134px', height: '40px' }}>
        <span className="truncate font-sans">ST030 Sensor Channel #14</span>
      </div>
      {/* Diagnostic Row: 文本域_16 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '77px', top: '90px', width: '134px', height: '40px' }}>
        <span className="truncate font-sans">ST030 Sensor Channel #16</span>
      </div>
      {/* Diagnostic Row: 文本域_18 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '635px', top: '77px', width: '134px', height: '40px' }}>
        <span className="truncate font-sans">ST030 Sensor Channel #18</span>
      </div>
      {/* Diagnostic Row: 文本域_19 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '850px', top: '95px', width: '134px', height: '40px' }}>
        <span className="truncate font-sans">ST030 Sensor Channel #19</span>
      </div>
      {/* Diagonal Trace: Line_15 */}
      <svg viewBox="0 0 127 27" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '219px', top: '134px', width: '127px', height: '27px' }}>
        <line x1="0" y1="0" x2="127" y2="27" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagonal Trace: Line_2 */}
      <svg viewBox="0 0 130 24" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '863px', top: '272px', width: '130px', height: '24px' }}>
        <line x1="0" y1="0" x2="130" y2="24" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagnostic Row: 文本域_15 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '397px', top: '174px', width: '140px', height: '20px' }}>
        <span className="truncate font-sans">ST030 Sensor Channel #15</span>
      </div>
      {/* Diagnostic Row: 文本域_17 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '643px', top: '480px', width: '140px', height: '20px' }}>
        <span className="truncate font-sans">ST030 Sensor Channel #17</span>
      </div>
      {/* Diagonal Trace: Line_16 */}
      <svg viewBox="0 0 24 110" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '458px', top: '254px', width: '24px', height: '110px' }}>
        <line x1="0" y1="0" x2="24" y2="110" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagonal Trace: Line_11 */}
      <svg viewBox="0 0 156 16" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '180px', top: '436px', width: '156px', height: '16px' }}>
        <line x1="0" y1="0" x2="156" y2="16" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagonal Trace: Line_6 */}
      <svg viewBox="0 0 177 14" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '794px', top: '574px', width: '177px', height: '14px' }}>
        <line x1="0" y1="0" x2="177" y2="14" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagnostic Row: 文本域_1 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '646px', top: '200px', width: '120px', height: '20px' }}>
        <span className="truncate font-sans">ST030 Home Pos Sensor [E1.0]</span>
      </div>
      {/* Diagonal Trace: Line_3 */}
      <svg viewBox="0 0 142 12" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '847px', top: '338px', width: '142px', height: '12px' }}>
        <line x1="0" y1="0" x2="142" y2="12" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagonal Trace: Line_14 */}
      <svg viewBox="0 0 16 101" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '534px', top: '164px', width: '16px', height: '101px' }}>
        <line x1="0" y1="0" x2="16" y2="101" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagonal Trace: Line_19 */}
      <svg viewBox="0 0 68 20" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '797px', top: '143px', width: '68px', height: '20px' }}>
        <line x1="0" y1="0" x2="68" y2="20" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagonal Trace: Line_18 */}
      <svg viewBox="0 0 35 38" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '612px', top: '130px', width: '35px', height: '38px' }}>
        <line x1="0" y1="0" x2="35" y2="38" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_44 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '121px', top: '134px', width: '52px', height: '19px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 44</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_2 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '513px', top: '117px', width: '52px', height: '19px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 2</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_8 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '679px', top: '116px', width: '52px', height: '19px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 8</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_11 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '891px', top: '135px', width: '52px', height: '19px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 11</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_14 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1044px', top: '213px', width: '52px', height: '19px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 14</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_17 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1024px', top: '455px', width: '52px', height: '19px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 17</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_20 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1024px', top: '592px', width: '52px', height: '19px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 20</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_23 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '658px', top: '614px', width: '52px', height: '19px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 23</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_26 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '482px', top: '581px', width: '52px', height: '19px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 26</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_29 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '167px', top: '608px', width: '52px', height: '19px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 29</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_32 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '50px', top: '561px', width: '52px', height: '19px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 32</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_35 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '69px', top: '375px', width: '52px', height: '19px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 35</span>
      </div>
      {/* Diagonal Trace: Line_1 */}
      <svg viewBox="0 0 30 24" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '611px', top: '220px', width: '30px', height: '24px' }}>
        <line x1="0" y1="0" x2="30" y2="24" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagonal Trace: Line_8 */}
      <svg viewBox="0 0 14 45" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '512px', top: '488px', width: '14px', height: '45px' }}>
        <line x1="0" y1="0" x2="14" y2="45" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagonal Trace: Line_9 */}
      <svg viewBox="0 0 77 8" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '267px', top: '592px', width: '77px', height: '8px' }}>
        <line x1="0" y1="0" x2="77" y2="8" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagonal Trace: Line_4 */}
      <svg viewBox="0 0 41 13" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '956px', top: '205px', width: '41px', height: '13px' }}>
        <line x1="0" y1="0" x2="41" y2="13" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_45 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '121px', top: '154px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 45</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_46 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '148px', top: '154px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 46</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_3 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '513px', top: '137px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 3</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_4 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '540px', top: '137px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 4</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_9 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '679px', top: '136px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 9</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_10 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '706px', top: '136px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 10</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_12 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '891px', top: '155px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 12</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_13 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '918px', top: '155px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 13</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_15 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1044px', top: '233px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 15</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_16 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1071px', top: '233px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 16</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_18 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1024px', top: '475px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 18</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_19 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1051px', top: '475px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 19</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_21 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1024px', top: '612px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 21</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_22 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1051px', top: '612px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 22</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_24 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '658px', top: '634px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 24</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_25 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '685px', top: '634px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 25</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_27 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '482px', top: '601px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 27</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_28 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '509px', top: '601px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 28</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_30 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '167px', top: '628px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 30</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_31 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '194px', top: '628px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 31</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_33 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '50px', top: '581px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 33</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_34 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '77px', top: '581px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 34</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_36 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '69px', top: '395px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 36</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_37 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '96px', top: '395px', width: '25px', height: '21px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 37</span>
      </div>
      {/* Schematic Trace: Line_12 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '172px', top: '365px', width: '186px' }} />
      {/* Diagonal Trace: Line_7 */}
      <svg viewBox="0 0 13 20" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '606px', top: '577px', width: '13px', height: '20px' }}>
        <line x1="0" y1="0" x2="13" y2="20" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Top Header Divider Line */}
      <div className="absolute border-t-2 border-[#9CAFB7] z-10" style={{ left: '0px', top: '67px', width: '100%' }} />
      {/* Vertical Bus Line: Line_17 */}
      <div className="absolute border-l-2 border-[#838C5F]/70 z-10 pointer-events-none" style={{ left: '715px', top: '363px', height: '111px' }} />
      {/* Live OPC UA Status Badge */}
      <div className="absolute bottom-1 right-2 z-30 px-2 py-0.5 rounded bg-slate-900/80 text-emerald-300 text-[10px] font-mono border border-emerald-500/40 flex items-center gap-2">
        <span>OPC UA Live: {opcUaCount} tags</span>
      </div>
    </div>
  );
}

export default Screen_030RB06J5Component;
