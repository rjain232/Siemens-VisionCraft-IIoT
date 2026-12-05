import React, { useState, useEffect, useRef } from 'react';

function Screen_18SubMenusZoneComponent({ apiBaseUrl = '', wsBaseUrl = '', onNavigate = null } = {}) {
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
      ws.send(JSON.stringify({ type: 'SUBSCRIBE_OPCUA_TAGS', screen: "18_SubMenus_Zone", tags: [] }));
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
    <div className="relative bg-[#CED3D7] text-[#262221] font-sans border border-[#9CAFB7] shadow-2xl overflow-hidden select-none" style={{ width: '100px', height: '768px', minHeight: '768px' }}>
      {/* Siemens TIA Portal Engineering Background */}
      <div className="absolute inset-0 bg-[#CED3D7]" />
      <div className="absolute inset-0 bg-[radial-gradient(#9CAFB7_1.2px,transparent_1.2px)] bg-[size:16px_16px] opacity-70 pointer-events-none" />

      {/* Siemens Graphic View: Graphic view_1 */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '19px', top: '230px', width: '860px', height: '259px' }}>
        <img src="/tia_graphics/SICAR_FlexibleProcessLine.png" alt="Graphic view_1" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Diagonal Trace: Line_1 */}
      <svg viewBox="0 0 219 135" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '444px', top: '375px', width: '219px', height: '135px' }}>
        <line x1="0" y1="0" x2="219" y2="135" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Siemens SubMenu Authentic Navigation Button: Title_ScreenOverview_X390_Y2_1 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('Main', 'Title_ScreenOverview_X390_Y2_1')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '384px', top: '5px', width: '510px', height: '57px' }}>
        <span className="truncate w-full font-sans">Title_ScreenOverview_X390_Y2_1</span>
      </button>
      {/* Diagonal Trace: Line_4 */}
      <svg viewBox="0 0 193 129" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '225px', top: '191px', width: '193px', height: '129px' }}>
        <line x1="0" y1="0" x2="193" y2="129" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagonal Trace: Line_17 */}
      <svg viewBox="0 0 171 117" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '108px', top: '206px', width: '171px', height: '117px' }}>
        <line x1="0" y1="0" x2="171" y2="117" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagonal Trace: Line_3 */}
      <svg viewBox="0 0 114 159" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '753px', top: '401px', width: '114px', height: '159px' }}>
        <line x1="0" y1="0" x2="114" y2="159" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagonal Trace: Line_10 */}
      <svg viewBox="0 0 165 104" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '557px', top: '412px', width: '165px', height: '104px' }}>
        <line x1="0" y1="0" x2="165" y2="104" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagonal Trace: Line_9 */}
      <svg viewBox="0 0 94 182" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '558px', top: '162px', width: '94px', height: '182px' }}>
        <line x1="0" y1="0" x2="94" y2="182" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagonal Trace: Line_12 */}
      <svg viewBox="0 0 143 93" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '777px', top: '246px', width: '143px', height: '93px' }}>
        <line x1="0" y1="0" x2="143" y2="93" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagonal Trace: Line_16 */}
      <svg viewBox="0 0 85 136" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '70px', top: '341px', width: '85px', height: '136px' }}>
        <line x1="0" y1="0" x2="85" y2="136" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagonal Trace: Line_5 */}
      <svg viewBox="0 0 77 136" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '752px', top: '201px', width: '77px', height: '136px' }}>
        <line x1="0" y1="0" x2="77" y2="136" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Siemens Faceplate Modular Container: 面板容器_10 */}
      {(() => { const _raw = (liveTags["面板容器_10"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{10}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{10}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST18 Station Actuator #10"; return (
      <div title={"ST18 Station Actuator #10"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '502px', top: '131px', width: '153px', height: '58px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">ST18 Station Actuator #10</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: 面板容器_7 */}
      {(() => { const _raw = (liveTags["面板容器_7"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{7}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{7}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST18 Station Actuator #7"; return (
      <div title={"ST18 Station Actuator #7"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '761px', top: '151px', width: '148px', height: '58px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">ST18 Station Actuator #7</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: 面板容器_9 */}
      {(() => { const _raw = (liveTags["面板容器_9"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{9}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{9}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST18 Station Actuator #9"; return (
      <div title={"ST18 Station Actuator #9"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '816px', top: '585px', width: '148px', height: '58px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">ST18 Station Actuator #9</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: LSicar_Valve8Pos_LeftHomeRightWork_WithPB_5 */}
      {(() => { const _raw = (liveTags["LSicar_Valve8Pos_LeftHomeRightWork_WithPB_5"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{5}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{5}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Valve 8-Pos Manifold #5"; return (
      <div title={"Valve 8-Pos Manifold #5"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '1099px', top: '95px', width: '160px', height: '53px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Valve 8-Pos Manifold #5</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: LSicar_Valve8Pos_LeftHomeRightWork_WithPB_1 */}
      {(() => { const _raw = (liveTags["LSicar_Valve8Pos_LeftHomeRightWork_WithPB_1"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{1}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{1}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Valve 8-Pos Manifold #1"; return (
      <div title={"Valve 8-Pos Manifold #1"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '1099px', top: '183px', width: '160px', height: '53px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Valve 8-Pos Manifold #1</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: LSicar_Valve8Pos_LeftHomeRightWork_WithPB_2 */}
      {(() => { const _raw = (liveTags["LSicar_Valve8Pos_LeftHomeRightWork_WithPB_2"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{2}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{2}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Valve 8-Pos Manifold #2"; return (
      <div title={"Valve 8-Pos Manifold #2"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '1099px', top: '269px', width: '160px', height: '53px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Valve 8-Pos Manifold #2</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: 面板容器_6 */}
      {(() => { const _raw = (liveTags["面板容器_6"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{6}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{6}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST18 Station Actuator #6"; return (
      <div title={"ST18 Station Actuator #6"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '921px', top: '208px', width: '149px', height: '54px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">ST18 Station Actuator #6</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: 面板容器_15 */}
      {(() => { const _raw = (liveTags["面板容器_15"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{15}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{15}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST18 Station Actuator #15"; return (
      <div title={"ST18 Station Actuator #15"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '897px', top: '465px', width: '149px', height: '54px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">ST18 Station Actuator #15</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Diagonal Trace: Line_6 */}
      <svg viewBox="0 0 180 43" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '751px', top: '330px', width: '180px', height: '43px' }}>
        <line x1="0" y1="0" x2="180" y2="43" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagonal Trace: Line_19 */}
      <svg viewBox="0 0 119 62" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '777px', top: '402px', width: '119px', height: '62px' }}>
        <line x1="0" y1="0" x2="119" y2="62" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Siemens Faceplate Modular Container: 面板容器_8 */}
      {(() => { const _raw = (liveTags["面板容器_8"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{8}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{8}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST18 Station Actuator #8"; return (
      <div title={"ST18 Station Actuator #8"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '130px', top: '139px', width: '144px', height: '51px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">ST18 Station Actuator #8</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: 面板容器_5 */}
      {(() => { const _raw = (liveTags["面板容器_5"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST18 Safety Interlock Guard (S2)"; return (
      <div title={"ST18 Safety Interlock Guard (S2)"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '11px', top: '518px', width: '143px', height: '50px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">ST18 Safety Interlock Guard (S2)</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Diagonal Trace: Line_18 */}
      <svg viewBox="0 0 62 96" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '217px', top: '417px', width: '62px', height: '96px' }}>
        <line x1="0" y1="0" x2="62" y2="96" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Siemens SubMenu Authentic Navigation Button: 文本域_6 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('Main', '文本域_6')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '11px', top: '477px', width: '140px', height: '40px' }}>
        <span className="truncate w-full font-sans">文本域_6</span>
      </button>
      {/* Siemens SubMenu Authentic Navigation Button: 文本域_10 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('Main', '文本域_10')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '652px', top: '543px', width: '140px', height: '40px' }}>
        <span className="truncate w-full font-sans">文本域_10</span>
      </button>
      {/* Siemens SubMenu Authentic Navigation Button: 文本域_15 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('Main', '文本域_15')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '921px', top: '167px', width: '140px', height: '40px' }}>
        <span className="truncate w-full font-sans">文本域_15</span>
      </button>
      {/* Siemens SubMenu Authentic Navigation Button: 文本域_21 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('Main', '文本域_21')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '128px', top: '98px', width: '140px', height: '40px' }}>
        <span className="truncate w-full font-sans">文本域_21</span>
      </button>
      {/* Siemens SubMenu Authentic Navigation Button: 文本域_23 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('Main', '文本域_23')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '281px', top: '98px', width: '140px', height: '40px' }}>
        <span className="truncate w-full font-sans">文本域_23</span>
      </button>
      {/* Siemens SubMenu Authentic Navigation Button: 文本域_26 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('Main', '文本域_26')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '896px', top: '422px', width: '140px', height: '40px' }}>
        <span className="truncate w-full font-sans">文本域_26</span>
      </button>
      {/* Action Button: Button_Back */}
      <button onClick={() => window.historyBackOrStation && window.historyBackOrStation()} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '2px', top: '2px', width: '90px', height: '60px' }}>
        <span className="flex items-center gap-1.5 truncate"><img src="/tia_graphics/SICAR_Back01_Black_24x12.png" alt="" className="w-3.5 h-2.5 brightness-200 invert" onError={(e)=>{e.target.style.display='none';}} /><span className="truncate">Back</span></span>
      </button>
      {/* Action Button: Move_Legend */}
      <button onClick={() => window.openSiemensLegendPopup && window.openSiemensLegendPopup()} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '1182px', top: '2px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Legend</span>
      </button>
      {/* Action Button: Fusszeile_Button_ManualOPMode1_2 */}
      <button onClick={() => window.togglePlcManualMode && window.togglePlcManualMode('Fusszeile_Button_ManualOPMode1_2')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '279px', top: '2px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Manual OP 2</span>
      </button>
      {/* Action Button: Fusszeile_Button_ManualOPMode1_1 */}
      <button onClick={() => window.togglePlcManualMode && window.togglePlcManualMode('Fusszeile_Button_ManualOPMode1_1')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '95px', top: '2px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Manual OP 1</span>
      </button>
      {/* Action Button: Fusszeile_Button_ManualOPMode1_3 */}
      <button onClick={() => window.togglePlcManualMode && window.togglePlcManualMode('Fusszeile_Button_ManualOPMode1_3')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '187px', top: '2px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Manual OP 3</span>
      </button>
      {/* Action Button: Fusszeile_Button_ManualOPMode1_4 */}
      <button onClick={() => window.togglePlcManualMode && window.togglePlcManualMode('Fusszeile_Button_ManualOPMode1_4')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '997px', top: '2px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Manual OP 4</span>
      </button>
      {/* Action Button: Fusszeile_Button_ManualOPMode1_5 */}
      <button onClick={() => window.togglePlcManualMode && window.togglePlcManualMode('Fusszeile_Button_ManualOPMode1_5')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '902px', top: '1px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Manual OP 5</span>
      </button>
      {/* Action Button: Button_Back_3 */}
      <button onClick={() => window.historyBackOrStation && window.historyBackOrStation()} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '122px', top: '606px', width: '90px', height: '60px' }}>
        <span className="flex items-center gap-1.5 truncate"><img src="/tia_graphics/SICAR_Back01_Black_24x12.png" alt="" className="w-3.5 h-2.5 brightness-200 invert" onError={(e)=>{e.target.style.display='none';}} /><span className="truncate">Back</span></span>
      </button>
      {/* Action Button: Button_Back_2 */}
      <button onClick={() => window.historyBackOrStation && window.historyBackOrStation()} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '8px', top: '606px', width: '90px', height: '60px' }}>
        <span className="flex items-center gap-1.5 truncate"><img src="/tia_graphics/SICAR_Back01_Black_24x12.png" alt="" className="w-3.5 h-2.5 brightness-200 invert" onError={(e)=>{e.target.style.display='none';}} /><span className="truncate">Back</span></span>
      </button>
      {/* Diagonal Trace: Line_11 */}
      <svg viewBox="0 0 48 109" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '374px', top: '192px', width: '48px', height: '109px' }}>
        <line x1="0" y1="0" x2="48" y2="109" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Siemens Faceplate Modular Container: 面板容器_2 */}
      {(() => { const _raw = (liveTags["面板容器_2"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST18 Work Clamping Cylinder (Y1)"; return (
      <div title={"ST18 Work Clamping Cylinder (Y1)"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '1090px', top: '4px', width: '88px', height: '58px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[9px] font-bold text-[#027AAC] truncate">ST18 Work Clamping Cylinder (Y1)</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[8px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Graphic View: OPMode4_Foreground_Blocked */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '1090px', top: '5px', width: '88px', height: '58px' }}>
        <img src="/tia_graphics/SICAR_Model.png" alt="OPMode4_Foreground_Blocked" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Siemens SubMenu Authentic Navigation Button: 文本域_5 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('Main', '文本域_5')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '0px', top: '82px', width: '120px', height: '40px' }}>
        <span className="truncate w-full font-sans">文本域_5</span>
      </button>
      {/* Siemens SubMenu Authentic Navigation Button: 文本域_27 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('Main', '文本域_27')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '0px', top: '126px', width: '120px', height: '40px' }}>
        <span className="truncate w-full font-sans">文本域_27</span>
      </button>
      {/* Siemens SubMenu Authentic Navigation Button: 文本域_8 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('Main', '文本域_8')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '397px', top: '510px', width: '100px', height: '40px' }}>
        <span className="truncate w-full font-sans">文本域_8</span>
      </button>
      {/* Siemens SubMenu Authentic Navigation Button: 文本域_12 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('Main', '文本域_12')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '933px', top: '304px', width: '100px', height: '40px' }}>
        <span className="truncate w-full font-sans">文本域_12</span>
      </button>
      {/* Siemens SubMenu Authentic Navigation Button: 文本域_1 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('Main', '文本域_1')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '1107px', top: '160px', width: '156px', height: '23px' }}>
        <span className="truncate w-full font-sans">文本域_1</span>
      </button>
      {/* Siemens SubMenu Authentic Navigation Button: 文本域_2 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('Main', '文本域_2')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '1107px', top: '246px', width: '135px', height: '23px' }}>
        <span className="truncate w-full font-sans">文本域_2</span>
      </button>
      {/* Siemens Faceplate Modular Container: 面板容器_23 */}
      {(() => { const _raw = (liveTags["面板容器_23"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{23}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{23}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST18 Station Actuator #23"; return (
      <div title={"ST18 Station Actuator #23"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '1171px', top: '508px', width: '96px', height: '32px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[9px] font-bold text-[#027AAC] truncate">ST18 Station Actuator #23</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: 面板容器_22 */}
      {(() => { const _raw = (liveTags["面板容器_22"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{22}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{22}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST18 Station Actuator #22"; return (
      <div title={"ST18 Station Actuator #22"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '1061px', top: '508px', width: '96px', height: '32px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[9px] font-bold text-[#027AAC] truncate">ST18 Station Actuator #22</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
      </div>
      ); })()}
      {/* Siemens SubMenu Authentic Navigation Button: 文本域_3 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('Main', '文本域_3')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '1107px', top: '71px', width: '139px', height: '22px' }}>
        <span className="truncate w-full font-sans">文本域_3</span>
      </button>
      {/* Siemens SubMenu Authentic Navigation Button: 文本域_13 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('Main', '文本域_13')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '502px', top: '110px', width: '140px', height: '20px' }}>
        <span className="truncate w-full font-sans">文本域_13</span>
      </button>
      {/* Siemens SubMenu Authentic Navigation Button: 文本域_20 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('Main', '文本域_20')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '761px', top: '130px', width: '140px', height: '20px' }}>
        <span className="truncate w-full font-sans">文本域_20</span>
      </button>
      {/* Siemens SubMenu Authentic Navigation Button: 文本域_4 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('Main', '文本域_4')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '816px', top: '563px', width: '140px', height: '20px' }}>
        <span className="truncate w-full font-sans">文本域_4</span>
      </button>
      {/* Siemens Faceplate Modular Container: Faceplate container_2 */}
      {(() => { const _raw = (liveTags["Faceplate container_2"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST18 Work Clamping Cylinder (Y1)"; return (
      <div title={"ST18 Work Clamping Cylinder (Y1)"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '191px', top: '539px', width: '61px', height: '45px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[9px] font-bold text-[#027AAC] truncate">ST18 Work Clamping Cylinder (Y1)</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[8px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: Faceplate container_1 */}
      {(() => { const _raw = (liveTags["Faceplate container_1"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST18 Primary Drive Unit (M1)"; return (
      <div title={"ST18 Primary Drive Unit (M1)"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '670px', top: '197px', width: '59px', height: '45px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[9px] font-bold text-[#027AAC] truncate">ST18 Primary Drive Unit (M1)</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[8px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: Faceplate container_3 */}
      {(() => { const _raw = (liveTags["Faceplate container_3"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST18 Home Retract Cylinder (Y2)"; return (
      <div title={"ST18 Home Retract Cylinder (Y2)"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '422px', top: '550px', width: '59px', height: '45px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[9px] font-bold text-[#027AAC] truncate">ST18 Home Retract Cylinder (Y2)</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[8px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: Faceplate container_4 */}
      {(() => { const _raw = (liveTags["Faceplate container_4"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST18 Part Seating Sensor (S1)"; return (
      <div title={"ST18 Part Seating Sensor (S1)"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '949px', top: '344px', width: '59px', height: '45px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[9px] font-bold text-[#027AAC] truncate">ST18 Part Seating Sensor (S1)</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[8px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: Faceplate container_5 */}
      {(() => { const _raw = (liveTags["Faceplate container_5"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST18 Safety Interlock Guard (S2)"; return (
      <div title={"ST18 Safety Interlock Guard (S2)"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '36px', top: '189px', width: '59px', height: '45px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[9px] font-bold text-[#027AAC] truncate">ST18 Safety Interlock Guard (S2)</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[8px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: 面板容器_4 */}
      {(() => { const _raw = (liveTags["面板容器_4"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST18 Part Seating Sensor (S1)"; return (
      <div title={"ST18 Part Seating Sensor (S1)"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '524px', top: '540px', width: '56px', height: '46px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[9px] font-bold text-[#027AAC] truncate">ST18 Part Seating Sensor (S1)</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[8px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens SubMenu Authentic Navigation Button: 文本域_22 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('Main', '文本域_22')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '1124px', top: '475px', width: '104px', height: '23px' }}>
        <span className="truncate w-full font-sans">文本域_22</span>
      </button>
      {/* Siemens SubMenu Authentic Navigation Button: 文本域_7 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('Main', '文本域_7')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '168px', top: '516px', width: '100px', height: '20px' }}>
        <span className="truncate w-full font-sans">文本域_7</span>
      </button>
      {/* Siemens SubMenu Authentic Navigation Button: 文本域_9 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('Main', '文本域_9')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '512px', top: '517px', width: '100px', height: '20px' }}>
        <span className="truncate w-full font-sans">文本域_9</span>
      </button>
      {/* Siemens SubMenu Authentic Navigation Button: 文本域_17 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('Main', '文本域_17')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '18px', top: '170px', width: '100px', height: '20px' }}>
        <span className="truncate w-full font-sans">文本域_17</span>
      </button>
      {/* Siemens SubMenu Authentic Navigation Button: 文本域_18 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('Main', '文本域_18')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '652px', top: '176px', width: '100px', height: '20px' }}>
        <span className="truncate w-full font-sans">文本域_18</span>
      </button>
      {/* Diagonal Trace: Line_2 */}
      <svg viewBox="0 0 20 91" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '702px', top: '237px', width: '20px', height: '91px' }}>
        <line x1="0" y1="0" x2="20" y2="91" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Siemens Faceplate Modular Container: 面板容器_20 */}
      {(() => { const _raw = (liveTags["面板容器_20"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{20}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{20}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST18 Station Actuator #20"; return (
      <div title={"ST18 Station Actuator #20"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '652px', top: '584px', width: '18px', height: '51px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[9px] font-bold text-[#027AAC] truncate">ST18 Station Actuator #20</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[8px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: 面板容器_11 */}
      {(() => { const _raw = (liveTags["面板容器_11"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{11}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{11}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST18 Station Actuator #11"; return (
      <div title={"ST18 Station Actuator #11"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '282px', top: '137px', width: '18px', height: '51px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[9px] font-bold text-[#027AAC] truncate">ST18 Station Actuator #11</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[8px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Vertical Bus Line: Line_13 */}
      <div className="absolute border-l-2 border-[#838C5F]/70 z-10 pointer-events-none" style={{ left: '727px', top: '414px', height: '125px' }} />
      {/* Siemens Graphic View: OPMode1_Blocked */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '1164px', top: '6px', width: '14px', height: '14px' }}>
        <img src="/tia_graphics/SICAR_Blocked-Orange-14x14_1.png" alt="OPMode1_Blocked" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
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

export default Screen_18SubMenusZoneComponent;
