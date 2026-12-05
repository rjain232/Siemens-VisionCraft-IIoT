import React, { useState, useEffect, useRef } from 'react';

function RobotPLPKukaComponent({ apiBaseUrl = '', wsBaseUrl = '', onNavigate = null } = {}) {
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
      ws.send(JSON.stringify({ type: 'SUBSCRIBE_OPCUA_TAGS', screen: "Robot_PLP_Kuka", tags: ["GlobalRobotPLPHmiInterface_InterfaceHmi{0}.status.robotEstop","GlobalRobotPLPHmiInterface_InterfaceHmi{0}.status.robotInAutoOn","GlobalRobotPLPHmiInterface_InterfaceHmi{0}.status.robotHomePos","GlobalRobotPLPHmiInterface_InterfaceHmi{0}.status.robotManual","GlobalRobotPLPHmiInterface_InterfaceHmi{0}.status.robotSystemReady","GlobalRobotPLPHmiInterface_InterfaceHmi{0}.status.robotMotorOn","GlobalRobotPLPHmiInterface_InterfaceHmi{0}.status.robotInCycle","GlobalRobotPLPHmiInterface_InterfaceHmi{0}.status.robotCycleOn","GlobalRobotPLPHmiInterface_InterfaceHmi{0}.status.robotOnPath","GlobalRobotPLPHmiInterface_InterfaceHmi{0}.status.robotProgNumReq","GlobalRobotPLPHmiInterface_InterfaceHmi{0}.status.robotTaskOK","GlobalRobotPLPHmiInterface_InterfaceHmi{0}.status.robotTryoutMode","GlobalRobotPLPHmiInterface_InterfaceHmi{0}.status.robotStop","GlobalRobotPLPHmiInterface_InterfaceHmi{0}.status.robotError","GlobalRobotPLPHmiInterface_InterfaceHmi{0}.status.outputCarStyle","GlobalRobotPLPHmiInterface_InterfaceHmi{0}.positionSummary","GlobalRobotPLPHmiInterface_InterfaceHmi{0}.enableStyleSelectButton","GlobalRobotPLPHmiInterface_InterfaceHmi{0}.programNumberIndex","GlobalRobotPLPHmiInterface_InterfaceHmi{0}.command","GlobalRobotPLPHmiInterface_InterfaceHmi{0}.interlock","GlobalRobotPLPHmiInterface_InterfaceHmi{0}.status.movingToHomePosition","GlobalRobotPLPHmiInterface_InterfaceHmi{0}.status.movingToWorkPosition","GlobalRobotPLPHmiInterface_InterfaceHmi{0}.status.movingToPouncePosition","GlobalRobotPLPHmiInterface_InterfaceHmi{0}.inPouncePosition","GlobalRobotPLPHmiInterface_InterfaceHmi{0}.inWorkPosition","GlobalRobotPLPHmiInterface_InterfaceHmi{0}.status.TG5Fault","GlobalRobotPLPHmiInterface_InterfaceHmi{0}.inHomePosition","GlobalRobotPLPHmiInterface_InterfaceHmi{0}.status.TG6Fault","GlobalRobotPLPHmiInterface_InterfaceHmi{0}.status.TG7Fault","GlobalRobotPLPHmiInterface_InterfaceHmi{0}.status.TG8Fault","GlobalRobotPLPHmiInterface_InterfaceHmi{0}.status.TG1Fault","GlobalRobotPLPHmiInterface_InterfaceHmi{0}.status.TG2Fault","GlobalRobotPLPHmiInterface_InterfaceHmi{0}.status.TG3Fault","GlobalRobotPLPHmiInterface_InterfaceHmi{0}.status.TG4Fault","Robot_PLP_index"] }));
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
    <div className="relative bg-[#CED3D7] text-[#262221] font-sans border border-[#9CAFB7] shadow-2xl overflow-hidden select-none" style={{ width: '1320px', height: '730px', minHeight: '730px' }}>
      {/* Siemens TIA Portal Engineering Background */}
      <div className="absolute inset-0 bg-[#CED3D7]" />
      <div className="absolute inset-0 bg-[radial-gradient(#9CAFB7_1.2px,transparent_1.2px)] bg-[size:16px_16px] opacity-70 pointer-events-none" />

      {/* Siemens Graphic View: Zone01 */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '710px', top: '47px', width: '522px', height: '643px' }}>
        <img src="/tia_graphics/Zone01.png" alt="Zone01" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Group Container Rectangle: Rectangle TG Control */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '241px', top: '104px', width: '465px', height: '354px' }} />
      {/* Siemens Alarm Control View: nbgMessages */}
      <div className="absolute bg-[#F8FAFC] border-2 border-[#9CAFB7] rounded-sm shadow-md flex flex-col overflow-hidden text-xs text-[#262221] z-20" style={{ left: '19px', top: '459px', width: '687px', height: '203px' }}>
        <div className="bg-[#DEDFE1] border-b border-[#C3C3C3] px-2 py-1 flex items-center justify-between font-bold text-[10px]">
          <span className="flex items-center gap-1.5 text-rose-600"><span className="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>ALARM & EVENT LOG</span>
          <span className="text-slate-500 font-mono">Siemens AlarmControl</span>
        </div>
        <div className="flex-1 p-2 space-y-1 font-mono text-[10px] overflow-y-auto bg-slate-50">
          <div className="flex items-center justify-between p-1 bg-red-50 text-red-700 border-l-2 border-red-500"><span>[FAULT] 140M1 Zone Emergency Circuit Disconnected</span><span>08:42:10</span></div>
          <div className="flex items-center justify-between p-1 bg-amber-50 text-amber-800 border-l-2 border-amber-500"><span>[WARN] Robot Gripper 190RB02 Pressure Threshold</span><span>08:41:55</span></div>
        </div>
      </div>
      {/* Group Container Rectangle: Rectangle Robot Status */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '19px', top: '104px', width: '222px', height: '354px' }} />
      {/* Header Label: Title_ScreenOverview_X390_Y2_3 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '384px', top: '5px', width: '510px', height: '57px' }}>
        <span className="truncate">Robot PLP Kuka</span>
      </div>
      {/* Diagnostic Row: Text field Select Style */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '241px', top: '103px', width: '465px', height: '31px' }}>
        <span className="truncate font-sans">Text field Select Style</span>
      </div>
      {/* Diagnostic Row: Text field TG Control */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '241px', top: '335px', width: '465px', height: '31px' }}>
        <span className="truncate font-sans">Text field TG Control</span>
      </div>
      {/* Header Interactive Selector Dropdown: Select NC Locator */}
      <select value={liveTags["Select NC Locator"] ?? liveTags["Robot_PLP_index"] !== undefined ? String(liveTags["Select NC Locator"] ?? liveTags["Robot_PLP_index"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('Select NC Locator', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '403px', top: '64px', width: '290px', height: '37px' }}>
        {(liveTags["Select NC Locator"] ?? liveTags["Robot_PLP_index"]) !== undefined && <option value={String(liveTags["Select NC Locator"] ?? liveTags["Robot_PLP_index"])}>{String(liveTags["Select NC Locator"] ?? liveTags["Robot_PLP_index"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Group Container Rectangle: Rectangle TG1_4 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '40px', top: '0px', width: '185px', height: '55px' }} />
      {/* Group Container Rectangle: Rectangle TG1_5 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '40px', top: '0px', width: '185px', height: '55px' }} />
      {/* Group Container Rectangle: Rectangle TG1_6 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '40px', top: '0px', width: '185px', height: '55px' }} />
      {/* Group Container Rectangle: Rectangle TG1_7 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '40px', top: '0px', width: '185px', height: '55px' }} />
      {/* Group Container Rectangle: Rectangle TG1 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '40px', top: '0px', width: '185px', height: '55px' }} />
      {/* Diagnostic Row: Text field PLP Status */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '19px', top: '103px', width: '222px', height: '31px' }}>
        <span className="truncate font-sans">Text field PLP Status</span>
      </div>
      {/* Action Button: Button_Back */}
      <button onClick={() => window.historyBackOrStation && window.historyBackOrStation()} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '2px', top: '2px', width: '90px', height: '60px' }}>
        <span className="flex items-center gap-1.5 truncate"><img src="/tia_graphics/SICAR_Back01_Black_24x12.png" alt="" className="w-3.5 h-2.5 brightness-200 invert" onError={(e)=>{e.target.style.display='none';}} /><span className="truncate">Back</span></span>
      </button>
      {/* Group Container Rectangle: Rectangle Clear Style */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '251px', top: '262px', width: '85px', height: '56px' }} />
      {/* Group Container Rectangle: Rectangle Select Style1 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '251px', top: '140px', width: '85px', height: '56px' }} />
      {/* Group Container Rectangle: Rectangle Select Style2 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '341px', top: '140px', width: '85px', height: '56px' }} />
      {/* Group Container Rectangle: Rectangle Select Style3 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '431px', top: '140px', width: '85px', height: '56px' }} />
      {/* Group Container Rectangle: Rectangle Select Style4 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '521px', top: '140px', width: '85px', height: '56px' }} />
      {/* Group Container Rectangle: Rectangle Select Style5 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '611px', top: '140px', width: '85px', height: '56px' }} />
      {/* Group Container Rectangle: Rectangle Select Style6 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '251px', top: '201px', width: '85px', height: '56px' }} />
      {/* Group Container Rectangle: Rectangle Select Style7 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '341px', top: '201px', width: '85px', height: '56px' }} />
      {/* Group Container Rectangle: Rectangle Select Style8 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '431px', top: '201px', width: '85px', height: '56px' }} />
      {/* Group Container Rectangle: Rectangle Select Style9 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '521px', top: '201px', width: '85px', height: '56px' }} />
      {/* Group Container Rectangle: Rectangle Select Style10 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '611px', top: '201px', width: '85px', height: '56px' }} />
      {/* Group Container Rectangle: Rectangle Go Home */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '251px', top: '380px', width: '85px', height: '56px' }} />
      {/* Group Container Rectangle: Rectangle Go Work */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '341px', top: '380px', width: '85px', height: '56px' }} />
      {/* Group Container Rectangle: Rectangle Go Pounce */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '431px', top: '380px', width: '85px', height: '56px' }} />
      {/* Action Button: Button Clear Style */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button Clear Style')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '252px', top: '263px', width: '83px', height: '54px' }}>
        <span className="truncate w-full text-center">Button Clear Style</span>
      </button>
      {/* Action Button: Button Select Style1 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button Select Style1')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '252px', top: '141px', width: '83px', height: '54px' }}>
        <span className="truncate w-full text-center">Button Select Style1</span>
      </button>
      {/* Action Button: Button Select Style2 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button Select Style2')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '342px', top: '141px', width: '83px', height: '54px' }}>
        <span className="truncate w-full text-center">Button Select Style2</span>
      </button>
      {/* Action Button: Button Select Style3 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button Select Style3')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '432px', top: '141px', width: '83px', height: '54px' }}>
        <span className="truncate w-full text-center">Button Select Style3</span>
      </button>
      {/* Action Button: Button Select Style4 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button Select Style4')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '522px', top: '141px', width: '83px', height: '54px' }}>
        <span className="truncate w-full text-center">Button Select Style4</span>
      </button>
      {/* Action Button: Button Select Style5 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button Select Style5')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '612px', top: '141px', width: '83px', height: '54px' }}>
        <span className="truncate w-full text-center">Button Select Style5</span>
      </button>
      {/* Action Button: Button Select Style6 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button Select Style6')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '252px', top: '202px', width: '83px', height: '54px' }}>
        <span className="truncate w-full text-center">Button Select Style6</span>
      </button>
      {/* Action Button: Button Select Style7 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button Select Style7')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '342px', top: '202px', width: '83px', height: '54px' }}>
        <span className="truncate w-full text-center">Button Select Style7</span>
      </button>
      {/* Action Button: Button Select Style8 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button Select Style8')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '432px', top: '202px', width: '83px', height: '54px' }}>
        <span className="truncate w-full text-center">Button Select Style8</span>
      </button>
      {/* Action Button: Button Select Style9 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button Select Style9')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '522px', top: '202px', width: '83px', height: '54px' }}>
        <span className="truncate w-full text-center">Button Select Style9</span>
      </button>
      {/* Action Button: Button Select Style10 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button Select Style10')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '612px', top: '202px', width: '83px', height: '54px' }}>
        <span className="truncate w-full text-center">Button Select Style10</span>
      </button>
      {/* Action Button: Button Go Home */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button Go Home')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '252px', top: '381px', width: '83px', height: '54px' }}>
        <span className="truncate w-full text-center">Button Go Home</span>
      </button>
      {/* Action Button: Button Go Work */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button Go Work')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '342px', top: '381px', width: '83px', height: '54px' }}>
        <span className="truncate w-full text-center">Button Go Work</span>
      </button>
      {/* Action Button: Button Go Pounce */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button Go Pounce')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '432px', top: '381px', width: '83px', height: '54px' }}>
        <span className="truncate w-full text-center">Button Go Pounce</span>
      </button>
      {/* Diagnostic Row: Text Field Feedback Program */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '134px', top: '250px', width: '89px', height: '30px' }}>
        <span className="truncate font-sans">Text Field Feedback Program</span>
      </div>
      {/* Diagnostic Row: Text Filed E- Stop */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '129px', top: '207px', width: '100px', height: '21px' }}>
        <span className="truncate font-sans">Text Filed E- Stop</span>
      </div>
      {/* Diagnostic Row: Text Field In Auto On */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '24px', top: '138px', width: '100px', height: '21px' }}>
        <span className="truncate font-sans">Text Field In Auto On</span>
      </div>
      {/* Diagnostic Row: Text Field Home Position */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '24px', top: '161px', width: '100px', height: '21px' }}>
        <span className="truncate font-sans">Text Field Home Position</span>
      </div>
      {/* Diagnostic Row: Text Field Manual */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '129px', top: '138px', width: '100px', height: '21px' }}>
        <span className="truncate font-sans">Text Field Manual</span>
      </div>
      {/* Diagnostic Row: Text Field System Ready */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '24px', top: '184px', width: '100px', height: '21px' }}>
        <span className="truncate font-sans">Text Field System Ready</span>
      </div>
      {/* Diagnostic Row: Text Field Motor On */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '24px', top: '207px', width: '100px', height: '21px' }}>
        <span className="truncate font-sans">Text Field Motor On</span>
      </div>
      {/* Diagnostic Row: Text Field In Cycle */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '24px', top: '230px', width: '100px', height: '21px' }}>
        <span className="truncate font-sans">Text Field In Cycle</span>
      </div>
      {/* Diagnostic Row: Text Field Cycle On */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '24px', top: '253px', width: '100px', height: '21px' }}>
        <span className="truncate font-sans">Text Field Cycle On</span>
      </div>
      {/* Diagnostic Row: Text Field On Path */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '24px', top: '276px', width: '100px', height: '21px' }}>
        <span className="truncate font-sans">Text Field On Path</span>
      </div>
      {/* Diagnostic Row: Text Field ProgNumReq */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '24px', top: '299px', width: '100px', height: '21px' }}>
        <span className="truncate font-sans">Text Field ProgNumReq</span>
      </div>
      {/* Diagnostic Row: Text Field Task OK */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '24px', top: '322px', width: '100px', height: '21px' }}>
        <span className="truncate font-sans">Text Field Task OK</span>
      </div>
      {/* Diagnostic Row: Text Field Tryout Mode */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '129px', top: '161px', width: '100px', height: '21px' }}>
        <span className="truncate font-sans">Text Field Tryout Mode</span>
      </div>
      {/* Diagnostic Row: Text Field Stop */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '129px', top: '184px', width: '100px', height: '21px' }}>
        <span className="truncate font-sans">Text Field Stop</span>
      </div>
      {/* Diagnostic Row: Text Filed Error */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '129px', top: '230px', width: '100px', height: '21px' }}>
        <span className="truncate font-sans">Text Filed Error</span>
      </div>
      {/* Process Value IOField: IO Field Feedback Program */}
      <div title={String((liveTags["IO Field Feedback Program"] ?? liveTags["IO Field Feedback Program"] ?? liveTags["GlobalRobotPLPHmiInterface_InterfaceHmi{0}.status.outputCarStyle"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '129px', top: '280px', width: '100px', height: '21px' }}>
        <span className="truncate">{String((liveTags["IO Field Feedback Program"] ?? liveTags["IO Field Feedback Program"] ?? liveTags["GlobalRobotPLPHmiInterface_InterfaceHmi{0}.status.outputCarStyle"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Text Field In Home Pos */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '24px', top: '345px', width: '100px', height: '21px' }}>
        <span className="truncate font-sans">Text Field In Home Pos</span>
      </div>
      {/* Diagnostic Row: Text Field In Work Pos */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '24px', top: '368px', width: '100px', height: '21px' }}>
        <span className="truncate font-sans">Text Field In Work Pos</span>
      </div>
      {/* Diagnostic Row: Text Field In Pounce Pos */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '24px', top: '391px', width: '100px', height: '21px' }}>
        <span className="truncate font-sans">Text Field In Pounce Pos</span>
      </div>
      {/* Diagnostic Row: Text Field To Home Pos */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '129px', top: '345px', width: '100px', height: '21px' }}>
        <span className="truncate font-sans">Text Field To Home Pos</span>
      </div>
      {/* Diagnostic Row: Text Field To Work Pos */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '129px', top: '368px', width: '100px', height: '21px' }}>
        <span className="truncate font-sans">Text Field To Work Pos</span>
      </div>
      {/* Diagnostic Row: Text Field To Pounce Pos */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '129px', top: '391px', width: '100px', height: '21px' }}>
        <span className="truncate font-sans">Text Field To Pounce Pos</span>
      </div>
      {/* Header Label: Text Field TG5 In Pounce Pos */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '43px', top: '28px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TG5 In Pounce Pos</span>
      </div>
      {/* Header Label: Text Field TG5 In Work Pos */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '132px', top: '28px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TG5 In Work Pos</span>
      </div>
      {/* Header Label: Text Field TG5 Fault */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '43px', top: '6px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TG5 Fault</span>
      </div>
      {/* Header Label: Text Field TG5 In Home Pos */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '132px', top: '6px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TG5 In Home Pos</span>
      </div>
      {/* Header Label: Text Field TG6 In Pounce Pos */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '43px', top: '28px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TG6 In Pounce Pos</span>
      </div>
      {/* Header Label: Text Field TG6 In Work Pos */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '132px', top: '28px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TG6 In Work Pos</span>
      </div>
      {/* Header Label: Text Field TG6 Fault */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '43px', top: '6px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TG6 Fault</span>
      </div>
      {/* Header Label: Text Field TG6 In Home Pos */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '132px', top: '6px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TG6 In Home Pos</span>
      </div>
      {/* Header Label: Text Field TG7 In Pounce Pos */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '43px', top: '28px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TG7 In Pounce Pos</span>
      </div>
      {/* Header Label: Text Field TG7 In Work Pos */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '132px', top: '28px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TG7 In Work Pos</span>
      </div>
      {/* Header Label: Text Field TG7 Fault */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '43px', top: '6px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TG7 Fault</span>
      </div>
      {/* Header Label: Text Field TG7 In Home Pos */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '132px', top: '6px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TG7 In Home Pos</span>
      </div>
      {/* Header Label: Text Field TG8 In Pounce Pos */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '43px', top: '28px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TG8 In Pounce Pos</span>
      </div>
      {/* Header Label: Text Field TG8 In Work Pos */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '132px', top: '28px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TG8 In Work Pos</span>
      </div>
      {/* Header Label: Text Field TG8 Fault */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '43px', top: '6px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TG8 Fault</span>
      </div>
      {/* Header Label: Text Field TG8 In Home Pos */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '132px', top: '6px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TG8 In Home Pos</span>
      </div>
      {/* Header Label: Text Field TG1 In Pounce Pos */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '43px', top: '28px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TG1 In Pounce Pos</span>
      </div>
      {/* Header Label: Text Field TG1 In Work Pos */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '132px', top: '28px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TG1 In Work Pos</span>
      </div>
      {/* Header Label: Text Field TG1 Fault */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '43px', top: '6px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TG1 Fault</span>
      </div>
      {/* Header Label: Text Field TG1 In Home Pos */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '132px', top: '6px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TG1 In Home Pos</span>
      </div>
      {/* Header Label: Text field TG1 Status_4 */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '2px', top: '17px', width: '36px', height: '21px' }}>
        <span className="truncate">Text field TG1 Status 4</span>
      </div>
      {/* Header Label: Text field TG1 Status_5 */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '2px', top: '17px', width: '36px', height: '21px' }}>
        <span className="truncate">Text field TG1 Status 5</span>
      </div>
      {/* Header Label: Text field TG1 Status_6 */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '2px', top: '17px', width: '36px', height: '21px' }}>
        <span className="truncate">Text field TG1 Status 6</span>
      </div>
      {/* Header Label: Text field TG1 Status_7 */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '2px', top: '17px', width: '36px', height: '21px' }}>
        <span className="truncate">Text field TG1 Status 7</span>
      </div>
      {/* Header Label: Text field TG1 Status */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '2px', top: '17px', width: '36px', height: '21px' }}>
        <span className="truncate">Text field TG1 Status</span>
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

export default RobotPLPKukaComponent;
