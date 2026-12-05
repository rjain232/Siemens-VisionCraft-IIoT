import React, { useState, useEffect, useRef } from 'react';

function RobotNBGKukaComponent({ apiBaseUrl = '', wsBaseUrl = '', onNavigate = null } = {}) {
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
      ws.send(JSON.stringify({ type: 'SUBSCRIBE_OPCUA_TAGS', screen: "Robot_NBG_Kuka", tags: ["GlobalRobotNBGHmiInterface.plantIdentifier","Robot_NBG_index","GlobalRobotNBGHmiInterface.status1","GlobalRobotNBGHmiInterface.status2","GlobalRobotNBGHmiInterface.position","GlobalRobotNBGHmiInterface.command","GlobalRobotNBGHmiInterface.interlock"] }));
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
    <div className="relative bg-[#CED3D7] text-[#262221] font-sans border border-[#9CAFB7] shadow-2xl overflow-hidden select-none" style={{ width: '1316px', height: '688px', minHeight: '688px' }}>
      {/* Siemens TIA Portal Engineering Background */}
      <div className="absolute inset-0 bg-[#CED3D7]" />
      <div className="absolute inset-0 bg-[radial-gradient(#9CAFB7_1.2px,transparent_1.2px)] bg-[size:16px_16px] opacity-70 pointer-events-none" />

      {/* Siemens Graphic View: Zone01 */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '662px', top: '80px', width: '482px', height: '510px' }}>
        <img src="/tia_graphics/Zone01.png" alt="Zone01" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Siemens Alarm Control View: nbgMessages */}
      <div className="absolute bg-[#F8FAFC] border-2 border-[#9CAFB7] rounded-sm shadow-md flex flex-col overflow-hidden text-xs text-[#262221] z-20" style={{ left: '10px', top: '479px', width: '428px', height: '169px' }}>
        <div className="bg-[#DEDFE1] border-b border-[#C3C3C3] px-2 py-1 flex items-center justify-between font-bold text-[10px]">
          <span className="flex items-center gap-1.5 text-rose-600"><span className="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>ALARM & EVENT LOG</span>
          <span className="text-slate-500 font-mono">Siemens AlarmControl</span>
        </div>
        <div className="flex-1 p-2 space-y-1 font-mono text-[10px] overflow-y-auto bg-slate-50">
          <div className="flex items-center justify-between p-1 bg-red-50 text-red-700 border-l-2 border-red-500"><span>[FAULT] 140M1 Zone Emergency Circuit Disconnected</span><span>08:42:10</span></div>
          <div className="flex items-center justify-between p-1 bg-amber-50 text-amber-800 border-l-2 border-amber-500"><span>[WARN] Robot Gripper 190RB02 Pressure Threshold</span><span>08:41:55</span></div>
        </div>
      </div>
      {/* Group Container Rectangle: Rectangle TG1 Status */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '196px', top: '0px', width: '217px', height: '132px' }} />
      {/* Group Container Rectangle: Rectangle TGAA */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '102px', top: '0px', width: '282px', height: '91px' }} />
      {/* Group Container Rectangle: Rectangle TGBA */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '102px', top: '0px', width: '282px', height: '91px' }} />
      {/* Group Container Rectangle: Rectangle TGCA */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '102px', top: '0px', width: '282px', height: '91px' }} />
      {/* Process Value IOField: Robot Name */}
      <div title={String((liveTags["Robot Name"] ?? liveTags["Robot Name"] ?? liveTags["GlobalRobotNBGHmiInterface.plantIdentifier"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '390px', top: '3px', width: '500px', height: '37px' }}>
        <span className="truncate">{String((liveTags["Robot Name"] ?? liveTags["Robot Name"] ?? liveTags["GlobalRobotNBGHmiInterface.plantIdentifier"] ?? '0.00'))}</span>
      </div>
      {/* Header Interactive Selector Dropdown: Select NBG */}
      <select value={liveTags["Select NBG"] ?? liveTags["Robot_NBG_index"] !== undefined ? String(liveTags["Select NBG"] ?? liveTags["Robot_NBG_index"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('Select NBG', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '390px', top: '3px', width: '500px', height: '37px' }}>
        {(liveTags["Select NBG"] ?? liveTags["Robot_NBG_index"]) !== undefined && <option value={String(liveTags["Select NBG"] ?? liveTags["Robot_NBG_index"])}>{String(liveTags["Select NBG"] ?? liveTags["Robot_NBG_index"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Header Label: Text field TG1 Status */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-xs flex items-center justify-center px-1.5 z-20" style={{ left: '196px', top: '0px', width: '218px', height: '31px' }}>
        <span className="truncate">Text field TG1 Status</span>
      </div>
      {/* Action Button: Button_Back */}
      <button onClick={() => window.historyBackOrStation && window.historyBackOrStation()} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '2px', top: '2px', width: '90px', height: '60px' }}>
        <span className="flex items-center gap-1.5 truncate"><img src="/tia_graphics/SICAR_Back01_Black_24x12.png" alt="" className="w-3.5 h-2.5 brightness-200 invert" onError={(e)=>{e.target.style.display='none';}} /><span className="truncate">Back</span></span>
      </button>
      {/* Group Container Rectangle: Rectangle TGAA Delivery Pos */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '290px', top: '29px', width: '85px', height: '56px' }} />
      {/* Group Container Rectangle: Rectangle TGAA Storage Pos */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '157px', top: '29px', width: '85px', height: '56px' }} />
      {/* Group Container Rectangle: Rectangle TGBA Storage Pos */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '157px', top: '29px', width: '85px', height: '56px' }} />
      {/* Group Container Rectangle: Rectangle TGBA Delivery Pos */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '290px', top: '29px', width: '85px', height: '56px' }} />
      {/* Group Container Rectangle: Rectangle TGAB Delivery Pos */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '9px', top: '29px', width: '85px', height: '56px' }} />
      {/* Group Container Rectangle: Rectangle TGAB Storage Pos */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '142px', top: '29px', width: '85px', height: '56px' }} />
      {/* Group Container Rectangle: Rectangle TGBB Storage Pos */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '142px', top: '29px', width: '85px', height: '56px' }} />
      {/* Group Container Rectangle: Rectangle TGBB Delivery Pos */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '9px', top: '29px', width: '85px', height: '56px' }} />
      {/* Group Container Rectangle: Rectangle TGCB Storage Pos */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '142px', top: '29px', width: '85px', height: '56px' }} />
      {/* Group Container Rectangle: Rectangle TGCB Delivery Pos */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '9px', top: '29px', width: '85px', height: '56px' }} />
      {/* Group Container Rectangle: Rectangle Load Pos1 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '2px', top: '25px', width: '85px', height: '56px' }} />
      {/* Group Container Rectangle: Rectangle Storage Pos1 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '2px', top: '26px', width: '85px', height: '56px' }} />
      {/* Group Container Rectangle: Rectangle Storage Pos2 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '2px', top: '26px', width: '85px', height: '56px' }} />
      {/* Group Container Rectangle: Rectangle Storage Pos3 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '2px', top: '26px', width: '85px', height: '56px' }} />
      {/* Group Container Rectangle: Rectangle Work Pos2 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '98px', top: '29px', width: '85px', height: '56px' }} />
      {/* Group Container Rectangle: Rectangle Work Pos3 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '188px', top: '29px', width: '85px', height: '56px' }} />
      {/* Group Container Rectangle: Rectangle Work Pos4 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '7px', top: '124px', width: '85px', height: '56px' }} />
      {/* Group Container Rectangle: Rectangle Work Pos5 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '97px', top: '124px', width: '85px', height: '56px' }} />
      {/* Group Container Rectangle: Rectangle Work Pos6 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '187px', top: '124px', width: '85px', height: '56px' }} />
      {/* Group Container Rectangle: Rectangle Work Pos1 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '8px', top: '29px', width: '85px', height: '56px' }} />
      {/* Group Container Rectangle: Rectangle TGCA Storage Pos */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '157px', top: '29px', width: '85px', height: '56px' }} />
      {/* Group Container Rectangle: Rectangle TGCA Delivery Pos */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '290px', top: '29px', width: '85px', height: '56px' }} />
      {/* Action Button: Button TGAA Go Delivery Pos */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button TGAA Go Delivery Pos')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '291px', top: '30px', width: '83px', height: '54px' }}>
        <span className="truncate w-full text-center">Button TGAA Go Delivery Pos</span>
      </button>
      {/* Action Button: Button TGAA Go Storage Pos */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button TGAA Go Storage Pos')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '158px', top: '30px', width: '83px', height: '54px' }}>
        <span className="truncate w-full text-center">Button TGAA Go Storage Pos</span>
      </button>
      {/* Action Button: Button TGBA Go Storage Pos */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button TGBA Go Storage Pos')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '158px', top: '30px', width: '83px', height: '54px' }}>
        <span className="truncate w-full text-center">Button TGBA Go Storage Pos</span>
      </button>
      {/* Action Button: Button TGBA Go Delivery Pos */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button TGBA Go Delivery Pos')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '291px', top: '30px', width: '83px', height: '54px' }}>
        <span className="truncate w-full text-center">Button TGBA Go Delivery Pos</span>
      </button>
      {/* Action Button: Button TGAB Go Delivery Pos */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button TGAB Go Delivery Pos')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '10px', top: '30px', width: '83px', height: '54px' }}>
        <span className="truncate w-full text-center">Button TGAB Go Delivery Pos</span>
      </button>
      {/* Action Button: Button TGAB Go Storage Pos */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button TGAB Go Storage Pos')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '143px', top: '30px', width: '83px', height: '54px' }}>
        <span className="truncate w-full text-center">Button TGAB Go Storage Pos</span>
      </button>
      {/* Action Button: Button TGBB Go Storage Pos */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button TGBB Go Storage Pos')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '143px', top: '30px', width: '83px', height: '54px' }}>
        <span className="truncate w-full text-center">Button TGBB Go Storage Pos</span>
      </button>
      {/* Action Button: Button TGBB Go Delivery Pos */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button TGBB Go Delivery Pos')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '10px', top: '30px', width: '83px', height: '54px' }}>
        <span className="truncate w-full text-center">Button TGBB Go Delivery Pos</span>
      </button>
      {/* Action Button: Button TGCB Go Storage Pos */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button TGCB Go Storage Pos')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '143px', top: '30px', width: '83px', height: '54px' }}>
        <span className="truncate w-full text-center">Button TGCB Go Storage Pos</span>
      </button>
      {/* Action Button: Button TGCB Go Delivery Pos */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button TGCB Go Delivery Pos')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '10px', top: '30px', width: '83px', height: '54px' }}>
        <span className="truncate w-full text-center">Button TGCB Go Delivery Pos</span>
      </button>
      {/* Action Button: Button Go Load Pos1 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button Go Load Pos1')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '3px', top: '26px', width: '83px', height: '54px' }}>
        <span className="truncate w-full text-center">Button Go Load Pos1</span>
      </button>
      {/* Action Button: Button Go Storage Pos1 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button Go Storage Pos1')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '3px', top: '27px', width: '83px', height: '54px' }}>
        <span className="truncate w-full text-center">Button Go Storage Pos1</span>
      </button>
      {/* Action Button: Button Go Storage Pos2 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button Go Storage Pos2')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '3px', top: '27px', width: '83px', height: '54px' }}>
        <span className="truncate w-full text-center">Button Go Storage Pos2</span>
      </button>
      {/* Action Button: Button Go Storage Pos3 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button Go Storage Pos3')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '3px', top: '27px', width: '83px', height: '54px' }}>
        <span className="truncate w-full text-center">Button Go Storage Pos3</span>
      </button>
      {/* Action Button: Button Go Work Pos2 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button Go Work Pos2')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '99px', top: '30px', width: '83px', height: '54px' }}>
        <span className="truncate w-full text-center">Button Go Work Pos2</span>
      </button>
      {/* Action Button: Button Go Work Pos3 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button Go Work Pos3')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '189px', top: '30px', width: '83px', height: '54px' }}>
        <span className="truncate w-full text-center">Button Go Work Pos3</span>
      </button>
      {/* Action Button: Button Go Work Pos4 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button Go Work Pos4')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '8px', top: '125px', width: '83px', height: '54px' }}>
        <span className="truncate w-full text-center">Button Go Work Pos4</span>
      </button>
      {/* Action Button: Button Go Work Pos5 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button Go Work Pos5')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '98px', top: '125px', width: '83px', height: '54px' }}>
        <span className="truncate w-full text-center">Button Go Work Pos5</span>
      </button>
      {/* Action Button: Button Go Work Pos6 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button Go Work Pos6')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '188px', top: '125px', width: '83px', height: '54px' }}>
        <span className="truncate w-full text-center">Button Go Work Pos6</span>
      </button>
      {/* Action Button: Button Go Work Pos1 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button Go Work Pos1')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '9px', top: '30px', width: '83px', height: '54px' }}>
        <span className="truncate w-full text-center">Button Go Work Pos1</span>
      </button>
      {/* Action Button: Button TGCA Go Storage Pos */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button TGCA Go Storage Pos')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '158px', top: '30px', width: '83px', height: '54px' }}>
        <span className="truncate w-full text-center">Button TGCA Go Storage Pos</span>
      </button>
      {/* Action Button: Button TGCA Go Delivery Pos */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button TGCA Go Delivery Pos')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '291px', top: '30px', width: '83px', height: '54px' }}>
        <span className="truncate w-full text-center">Button TGCA Go Delivery Pos</span>
      </button>
      {/* Header Label: Text Field TG1 Moving */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '202px', top: '35px', width: '100px', height: '21px' }}>
        <span className="truncate">Text Field TG1 Moving</span>
      </div>
      {/* Header Label: Text Field TG1 Move Pause */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '202px', top: '58px', width: '100px', height: '21px' }}>
        <span className="truncate">Text Field TG1 Move Pause</span>
      </div>
      {/* Diagnostic Row: Text Field TG1 Fault */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '202px', top: '81px', width: '100px', height: '21px' }}>
        <span className="truncate font-sans">Text Field TG1 Fault</span>
      </div>
      {/* Diagnostic Row: Text Field TG1 With Fixture */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '202px', top: '104px', width: '100px', height: '21px' }}>
        <span className="truncate font-sans">Text Field TG1 With Fixture</span>
      </div>
      {/* Header Label: Text Field TG1 ATI Connection */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '306px', top: '35px', width: '100px', height: '21px' }}>
        <span className="truncate">Text Field TG1 ATI Connection</span>
      </div>
      {/* Header Label: Text Field TG1 ATI Deconnection */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '306px', top: '58px', width: '100px', height: '21px' }}>
        <span className="truncate">Text Field TG1 ATI Deconnection</span>
      </div>
      {/* Diagnostic Row: Text Field TG1 Lock Pos */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '306px', top: '81px', width: '100px', height: '21px' }}>
        <span className="truncate font-sans">Text Field TG1 Lock Pos</span>
      </div>
      {/* Diagnostic Row: Text Field TG1 Unlock Pos */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '306px', top: '104px', width: '100px', height: '21px' }}>
        <span className="truncate font-sans">Text Field TG1 Unlock Pos</span>
      </div>
      {/* Diagnostic Row: Text Field Motor On */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '5px', top: '81px', width: '90px', height: '21px' }}>
        <span className="truncate font-sans">Text Field Motor On</span>
      </div>
      {/* Diagnostic Row: Text Field On Path */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '5px', top: '127px', width: '90px', height: '21px' }}>
        <span className="truncate font-sans">Text Field On Path</span>
      </div>
      {/* Header Label: Text Filed E- Stop */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '99px', top: '35px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Filed E- Stop</span>
      </div>
      {/* Header Label: Text Field System Fault */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '99px', top: '58px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field System Fault</span>
      </div>
      {/* Diagnostic Row: Text Field Move Pause */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '99px', top: '104px', width: '90px', height: '21px' }}>
        <span className="truncate font-sans">Text Field Move Pause</span>
      </div>
      {/* Diagnostic Row: Text Field In Cycle */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '5px', top: '104px', width: '90px', height: '21px' }}>
        <span className="truncate font-sans">Text Field In Cycle</span>
      </div>
      {/* Header Label: Text Field Ready */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '5px', top: '58px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field Ready</span>
      </div>
      {/* Diagnostic Row: Text Field Fault */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '99px', top: '81px', width: '90px', height: '21px' }}>
        <span className="truncate font-sans">Text Field Fault</span>
      </div>
      {/* Header Label: Text Field Auto Mode */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '5px', top: '35px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field Auto Mode</span>
      </div>
      {/* Diagnostic Row: Text Field Enable Motion */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '5px', top: '150px', width: '90px', height: '21px' }}>
        <span className="truncate font-sans">Text Field Enable Motion</span>
      </div>
      {/* Diagnostic Row: Text Field Full Speed_2 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '99px', top: '127px', width: '90px', height: '21px' }}>
        <span className="truncate font-sans">Text Field Full Speed 2</span>
      </div>
      {/* Header Label: Text Field TGA Moving */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '5px', top: '3px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TGA Moving</span>
      </div>
      {/* Header Label: Text Field TGA Move Pause */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '5px', top: '23px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TGA Move Pause</span>
      </div>
      {/* Header Label: Text Field TGA Fault */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '5px', top: '43px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TGA Fault</span>
      </div>
      {/* Header Label: Text Field TGAA In Storage Pos */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '198px', top: '3px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TGAA In Storage Pos</span>
      </div>
      {/* Header Label: Text Field TGAA In Delivery Pos */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '287px', top: '3px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TGAA In Delivery Pos</span>
      </div>
      {/* Header Label: Text Field TGAA With Fixture */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '109px', top: '3px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TGAA With Fixture</span>
      </div>
      {/* Header Label: Text Field TGB Moving */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '6px', top: '3px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TGB Moving</span>
      </div>
      {/* Header Label: Text Field TGB Move Pause */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '6px', top: '23px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TGB Move Pause</span>
      </div>
      {/* Header Label: Text Field TGB Fault */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '6px', top: '43px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TGB Fault</span>
      </div>
      {/* Header Label: Text Field TGBA In Storage Pos */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '198px', top: '3px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TGBA In Storage Pos</span>
      </div>
      {/* Header Label: Text Field TGBA In Delivery Pos */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '287px', top: '3px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TGBA In Delivery Pos</span>
      </div>
      {/* Header Label: Text Field TGBA With Fixture */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '109px', top: '3px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TGBA With Fixture</span>
      </div>
      {/* Header Label: Text Field TGAB In Storage Pos */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '95px', top: '3px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TGAB In Storage Pos</span>
      </div>
      {/* Header Label: Text Field TGAB In Delivery Pos */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '6px', top: '3px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TGAB In Delivery Pos</span>
      </div>
      {/* Header Label: Text Field TGAB With Fixture */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '184px', top: '3px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TGAB With Fixture</span>
      </div>
      {/* Header Label: Text Field TGBB In Storage Pos */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '95px', top: '3px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TGBB In Storage Pos</span>
      </div>
      {/* Header Label: Text Field TGBB In Delivery Pos */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '6px', top: '3px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TGBB In Delivery Pos</span>
      </div>
      {/* Header Label: Text Field TGBB With Fixture */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '184px', top: '3px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TGBB With Fixture</span>
      </div>
      {/* Header Label: Text Field TGCB In Storage Pos */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '95px', top: '3px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TGCB In Storage Pos</span>
      </div>
      {/* Header Label: Text Field TGCB In Delivery Pos */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '6px', top: '3px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TGCB In Delivery Pos</span>
      </div>
      {/* Header Label: Text Field TGCB With Fixture */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '184px', top: '3px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TGCB With Fixture</span>
      </div>
      {/* Header Label: Text Field TG1 In Work Pos1 */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '6px', top: '4px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TG1 In Work Pos1</span>
      </div>
      {/* Header Label: Text Field TG1 In Work Pos2 */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '96px', top: '4px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TG1 In Work Pos2</span>
      </div>
      {/* Header Label: Text Field TG1 In Work Pos3 */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '186px', top: '4px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TG1 In Work Pos3</span>
      </div>
      {/* Diagnostic Row: Text Field TG1 In Work Pos4 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '5px', top: '99px', width: '90px', height: '21px' }}>
        <span className="truncate font-sans">Text Field TG1 In Work Pos4</span>
      </div>
      {/* Diagnostic Row: Text Field TG1 In Work Pos5 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '95px', top: '99px', width: '90px', height: '21px' }}>
        <span className="truncate font-sans">Text Field TG1 In Work Pos5</span>
      </div>
      {/* Diagnostic Row: Text Field TG1 In Work Pos6 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '187px', top: '99px', width: '90px', height: '21px' }}>
        <span className="truncate font-sans">Text Field TG1 In Work Pos6</span>
      </div>
      {/* Header Label: Text Field TGC Moving */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '6px', top: '3px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TGC Moving</span>
      </div>
      {/* Header Label: Text Field TGC Move Pause */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '6px', top: '23px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TGC Move Pause</span>
      </div>
      {/* Header Label: Text Field TGC Fault */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '6px', top: '43px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TGC Fault</span>
      </div>
      {/* Header Label: Text Field TGCA In Storage Pos */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '198px', top: '3px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TGCA In Storage Pos</span>
      </div>
      {/* Header Label: Text Field TGCA In Delivery Pos */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '287px', top: '3px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TGCA In Delivery Pos</span>
      </div>
      {/* Header Label: Text Field TGCA With Fixture */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '109px', top: '3px', width: '90px', height: '21px' }}>
        <span className="truncate">Text Field TGCA With Fixture</span>
      </div>
      {/* Diagnostic Row: Text field TGAA Status */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '104px', top: '68px', width: '47px', height: '21px' }}>
        <span className="truncate font-sans">Text field TGAA Status</span>
      </div>
      {/* Diagnostic Row: Text field TGBA Status */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '104px', top: '68px', width: '47px', height: '21px' }}>
        <span className="truncate font-sans">Text field TGBA Status</span>
      </div>
      {/* Diagnostic Row: Text field TGAB Status */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '233px', top: '68px', width: '47px', height: '21px' }}>
        <span className="truncate font-sans">Text field TGAB Status</span>
      </div>
      {/* Diagnostic Row: Text field TGBB Status */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '233px', top: '68px', width: '47px', height: '21px' }}>
        <span className="truncate font-sans">Text field TGBB Status</span>
      </div>
      {/* Diagnostic Row: Text field TGCB Status */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '233px', top: '68px', width: '47px', height: '21px' }}>
        <span className="truncate font-sans">Text field TGCB Status</span>
      </div>
      {/* Diagnostic Row: Text field TGCA Status */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '104px', top: '68px', width: '47px', height: '21px' }}>
        <span className="truncate font-sans">Text field TGCA Status</span>
      </div>
      {/* Diagnostic Row: Text field TGA Status */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '28px', top: '68px', width: '44px', height: '21px' }}>
        <span className="truncate font-sans">Text field TGA Status</span>
      </div>
      {/* Diagnostic Row: Text field TGB Status */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '29px', top: '68px', width: '44px', height: '21px' }}>
        <span className="truncate font-sans">Text field TGB Status</span>
      </div>
      {/* Diagnostic Row: Text field TGC Status */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '29px', top: '68px', width: '44px', height: '21px' }}>
        <span className="truncate font-sans">Text field TGC Status</span>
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

export default RobotNBGKukaComponent;
