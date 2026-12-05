import React, { useState, useEffect, useRef } from 'react';

function Zone05OverviewComponent({ apiBaseUrl = '', wsBaseUrl = '', onNavigate = null } = {}) {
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
      ws.send(JSON.stringify({ type: 'SUBSCRIBE_OPCUA_TAGS', screen: "Zone05Overview", tags: ["LineHighAlarm_Estop_Estop_HMI01","LineHighAlarm_LCDisplay_080EntryZoneLC_Channel","LineHighAlarm_LCDisplay_080ExitZoneLC_Channel","LineHighAlarm_GateDisplay_080LHGate21","LineHighAlarm_Astop_Astop_080LHGS21","LineHighAlarm_GateDisplay_080RHGate20","LineHighAlarm_Astop_Astop_080RHGS20"] }));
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
    <div className="relative bg-[#CED3D7] text-[#262221] font-sans border border-[#9CAFB7] shadow-2xl overflow-hidden select-none" style={{ width: '1436px', height: '711px', minHeight: '711px' }}>
      {/* Siemens TIA Portal Engineering Background */}
      <div className="absolute inset-0 bg-[#CED3D7]" />
      <div className="absolute inset-0 bg-[radial-gradient(#9CAFB7_1.2px,transparent_1.2px)] bg-[size:16px_16px] opacity-70 pointer-events-none" />

      {/* Siemens Enclosing Station Cell Container: Faceplate container_3 */}
      <div className="absolute bg-[#ECEFF1]/50 border border-[#B0BEC5] rounded-md shadow-sm flex flex-col p-2 pointer-events-none z-10" style={{ left: '843px', top: '232px', width: '362px', height: '136px' }}>
        <div className="flex items-center justify-between border-b border-[#CFD8DC] pb-1 mb-1 pointer-events-auto">
          <span className="text-[11px] font-bold text-[#37474F] tracking-wide uppercase">Home Retract Cylinder (Y2)</span>
          <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-sm" title="Online"></span>
        </div>
      </div>
      {/* Siemens Enclosing Station Cell Container: Faceplate container_13 */}
      <div className="absolute bg-[#ECEFF1]/50 border border-[#B0BEC5] rounded-md shadow-sm flex flex-col p-2 pointer-events-none z-10" style={{ left: '71px', top: '230px', width: '362px', height: '136px' }}>
        <div className="flex items-center justify-between border-b border-[#CFD8DC] pb-1 mb-1 pointer-events-auto">
          <span className="text-[11px] font-bold text-[#37474F] tracking-wide uppercase">Station Actuator #13</span>
          <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-sm" title="Online"></span>
        </div>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_1 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '384px', top: '4px', width: '510px', height: '57px' }}>
        <span className="truncate">Zone05Overview</span>
      </div>
      {/* Siemens Faceplate Modular Container: Faceplate container_1 */}
      {(() => { const _raw = (liveTags["Faceplate container_1"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Primary Drive Unit (M1)"; return (
      <div title={"Primary Drive Unit (M1)"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '855px', top: '90px', width: '110px', height: '140px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Primary Drive Unit (M1)</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: Faceplate container_4 */}
      {(() => { const _raw = (liveTags["Faceplate container_4"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Part Seating Sensor (S1)"; return (
      <div title={"Part Seating Sensor (S1)"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '1094px', top: '90px', width: '110px', height: '140px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Part Seating Sensor (S1)</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: Faceplate container_5 */}
      {(() => { const _raw = (liveTags["Faceplate container_5"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Safety Interlock Guard (S2)"; return (
      <div title={"Safety Interlock Guard (S2)"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '1094px', top: '367px', width: '110px', height: '140px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Safety Interlock Guard (S2)</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: Faceplate container_10 */}
      {(() => { const _raw = (liveTags["Faceplate container_10"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{10}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{10}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Station Actuator #10"; return (
      <div title={"Station Actuator #10"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '973px', top: '367px', width: '110px', height: '140px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #10</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: Faceplate container_2 */}
      {(() => { const _raw = (liveTags["Faceplate container_2"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Work Clamping Cylinder (Y1)"; return (
      <div title={"Work Clamping Cylinder (Y1)"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '973px', top: '90px', width: '110px', height: '140px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Work Clamping Cylinder (Y1)</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: Faceplate container_11 */}
      {(() => { const _raw = (liveTags["Faceplate container_11"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{11}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{11}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Station Actuator #11"; return (
      <div title={"Station Actuator #11"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '855px', top: '367px', width: '110px', height: '140px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #11</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: Faceplate container_21 */}
      {(() => { const _raw = (liveTags["Faceplate container_21"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{21}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{21}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Station Actuator #21"; return (
      <div title={"Station Actuator #21"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '472px', top: '389px', width: '110px', height: '139px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #21</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: Faceplate container_6 */}
      {(() => { const _raw = (liveTags["Faceplate container_6"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{6}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{6}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Station Actuator #6"; return (
      <div title={"Station Actuator #6"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '735px', top: '470px', width: '110px', height: '138px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #6</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: Faceplate container_12 */}
      {(() => { const _raw = (liveTags["Faceplate container_12"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{12}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{12}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Station Actuator #12"; return (
      <div title={"Station Actuator #12"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '614px', top: '467px', width: '100px', height: '141px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #12</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: Faceplate container_15 */}
      {(() => { const _raw = (liveTags["Faceplate container_15"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{15}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{15}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Station Actuator #15"; return (
      <div title={"Station Actuator #15"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '1074px', top: '528px', width: '152px', height: '87px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #15</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: Faceplate container_26 */}
      {(() => { const _raw = (liveTags["Faceplate container_26"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{26}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{26}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Station Actuator #26"; return (
      <div title={"Station Actuator #26"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '601px', top: '376px', width: '152px', height: '87px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #26</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: Faceplate container_7 */}
      {(() => { const _raw = (liveTags["Faceplate container_7"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{7}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{7}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Station Actuator #7"; return (
      <div title={"Station Actuator #7"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '38px', top: '538px', width: '152px', height: '87px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #7</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: Faceplate container_8 */}
      {(() => { const _raw = (liveTags["Faceplate container_8"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{8}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{8}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Station Actuator #8"; return (
      <div title={"Station Actuator #8"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '216px', top: '538px', width: '152px', height: '87px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #8</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: Faceplate container_9 */}
      {(() => { const _raw = (liveTags["Faceplate container_9"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{9}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{9}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Station Actuator #9"; return (
      <div title={"Station Actuator #9"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '204px', top: '383px', width: '152px', height: '87px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #9</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: Faceplate container_16 */}
      {(() => { const _raw = (liveTags["Faceplate container_16"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{16}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{16}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Station Actuator #16"; return (
      <div title={"Station Actuator #16"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '664px', top: '92px', width: '152px', height: '87px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #16</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: Faceplate container_14 */}
      {(() => { const _raw = (liveTags["Faceplate container_14"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{14}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{14}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Station Actuator #14"; return (
      <div title={"Station Actuator #14"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '196px', top: '90px', width: '152px', height: '87px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #14</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: 面板容器_1 */}
      {(() => { const _raw = (liveTags["面板容器_1"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Primary Drive Unit (M1)"; return (
      <div title={"Primary Drive Unit (M1)"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '204px', top: '261px', width: '126px', height: '91px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Primary Drive Unit (M1)</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: 面板容器_2 */}
      {(() => { const _raw = (liveTags["面板容器_2"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Work Clamping Cylinder (Y1)"; return (
      <div title={"Work Clamping Cylinder (Y1)"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '982px', top: '262px', width: '126px', height: '91px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Work Clamping Cylinder (Y1)</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: 面板容器_3 */}
      {(() => { const _raw = (liveTags["面板容器_3"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Home Retract Cylinder (Y2)"; return (
      <div title={"Home Retract Cylinder (Y2)"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '601px', top: '481px', width: '126px', height: '91px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Home Retract Cylinder (Y2)</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: 面板容器_4 */}
      {(() => { const _raw = (liveTags["面板容器_4"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Part Seating Sensor (S1)"; return (
      <div title={"Part Seating Sensor (S1)"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '737px', top: '494px', width: '126px', height: '91px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Part Seating Sensor (S1)</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: 面板容器_5 */}
      {(() => { const _raw = (liveTags["面板容器_5"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Safety Interlock Guard (S2)"; return (
      <div title={"Safety Interlock Guard (S2)"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '463px', top: '534px', width: '126px', height: '91px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Safety Interlock Guard (S2)</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: Faceplate container_17 */}
      {(() => { const _raw = (liveTags["Faceplate container_17"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{17}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{17}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Station Actuator #17"; return (
      <div title={"Station Actuator #17"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '495px', top: '259px', width: '125px', height: '90px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #17</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: Faceplate container_18 */}
      {(() => { const _raw = (liveTags["Faceplate container_18"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{18}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{18}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Station Actuator #18"; return (
      <div title={"Station Actuator #18"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '1131px', top: '259px', width: '125px', height: '90px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #18</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Action Button: Button_Back_3 */}
      <button onClick={() => window.historyBackOrStation && window.historyBackOrStation()} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-sm rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '224px', top: '4px', width: '128px', height: '60px' }}>
        <span className="flex items-center gap-1.5 truncate"><img src="/tia_graphics/SICAR_Back01_Black_24x12.png" alt="" className="w-3.5 h-2.5 brightness-200 invert" onError={(e)=>{e.target.style.display='none';}} /><span className="truncate">Back</span></span>
      </button>
      {/* Action Button: Button_Back_2 */}
      <button onClick={() => window.historyBackOrStation && window.historyBackOrStation()} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-sm rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '100px', top: '4px', width: '120px', height: '60px' }}>
        <span className="flex items-center gap-1.5 truncate"><img src="/tia_graphics/SICAR_Back01_Black_24x12.png" alt="" className="w-3.5 h-2.5 brightness-200 invert" onError={(e)=>{e.target.style.display='none';}} /><span className="truncate">Back</span></span>
      </button>
      {/* Action Button: Button_Overview_LegendᆉY2 */}
      <button onClick={() => window.openSiemensLegendPopup && window.openSiemensLegendPopup()} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '1185px', top: '2px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Legend</span>
      </button>
      {/* Action Button: Button_Back */}
      <button onClick={() => window.historyBackOrStation && window.historyBackOrStation()} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '7px', top: '4px', width: '90px', height: '60px' }}>
        <span className="flex items-center gap-1.5 truncate"><img src="/tia_graphics/SICAR_Back01_Black_24x12.png" alt="" className="w-3.5 h-2.5 brightness-200 invert" onError={(e)=>{e.target.style.display='none';}} /><span className="truncate">Back</span></span>
      </button>
      {/* Action Button: Button_Overview_LegendᆉY2_1 */}
      <button onClick={() => window.openSiemensLegendPopup && window.openSiemensLegendPopup()} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '1092px', top: '2px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Legend</span>
      </button>
      {/* Action Button: Button_Back_1 */}
      <button onClick={() => window.historyBackOrStation && window.historyBackOrStation()} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '998px', top: '2px', width: '90px', height: '60px' }}>
        <span className="flex items-center gap-1.5 truncate"><img src="/tia_graphics/SICAR_Back01_Black_24x12.png" alt="" className="w-3.5 h-2.5 brightness-200 invert" onError={(e)=>{e.target.style.display='none';}} /><span className="truncate">Back</span></span>
      </button>
      {/* Group Container Rectangle: Rectangle_13 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '16px', top: '625px', width: '648px', height: '8px' }} />
      {/* Diagonal Trace: Line_1 */}
      <svg viewBox="0 0 96 48" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '1105px', top: '623px', width: '96px', height: '48px' }}>
        <line x1="0" y1="0" x2="96" y2="48" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Group Container Rectangle: Rectangle_3 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '24px', top: '373px', width: '565px', height: '8px' }} />
      {/* Group Container Rectangle: Rectangle_5 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '18px', top: '77px', width: '549px', height: '8px' }} />
      {/* Group Container Rectangle: Rectangle_6 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '745px', top: '77px', width: '513px', height: '8px' }} />
      {/* Group Container Rectangle: Rectangle_12 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '662px', top: '625px', width: '482px', height: '8px' }} />
      {/* Emergency Stop Safety Icon: Emerg_1 */}
      <div className="absolute flex items-center justify-center z-20 pointer-events-auto cursor-pointer" style={{ left: '521px', top: '77px', width: '52px', height: '56px' }}>
        <img src="/tia_graphics/Emerg_red.png" alt="E-Stop" className="w-full h-full object-contain filter drop-shadow hover:scale-105 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Emergency Stop Safety Icon: Emerg_2 */}
      <div className="absolute flex items-center justify-center z-20 pointer-events-auto cursor-pointer" style={{ left: '1018px', top: '577px', width: '52px', height: '56px' }}>
        <img src="/tia_graphics/Emerg_red.png" alt="E-Stop" className="w-full h-full object-contain filter drop-shadow hover:scale-105 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Group Container Rectangle: Rectangle_9 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '32px', top: '515px', width: '352px', height: '8px' }} />
      {/* Group Container Rectangle: Rectangle_11 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '1112px', top: '487px', width: '284px', height: '8px' }} />
      {/* Group Container Rectangle: Rectangle_4 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '465px', top: '495px', width: '257px', height: '8px' }} />
      {/* Header Interactive Selector Dropdown: 图形 IO 域_26 */}
      <select value={liveTags["图形 IO 域_26"] ?? liveTags["LineHighAlarm_LCDisplay_080EntryZoneLC_Channel"] !== undefined ? String(liveTags["图形 IO 域_26"] ?? liveTags["LineHighAlarm_LCDisplay_080EntryZoneLC_Channel"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('图形 IO 域_26', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-sm rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '13px', top: '234px', width: '15px', height: '122px' }}>
        {(liveTags["图形 IO 域_26"] ?? liveTags["LineHighAlarm_LCDisplay_080EntryZoneLC_Channel"]) !== undefined && <option value={String(liveTags["图形 IO 域_26"] ?? liveTags["LineHighAlarm_LCDisplay_080EntryZoneLC_Channel"])}>{String(liveTags["图形 IO 域_26"] ?? liveTags["LineHighAlarm_LCDisplay_080EntryZoneLC_Channel"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Header Interactive Selector Dropdown: 图形 IO 域_15 */}
      <select value={liveTags["图形 IO 域_15"] ?? liveTags["LineHighAlarm_LCDisplay_080ExitZoneLC_Channel"] !== undefined ? String(liveTags["图形 IO 域_15"] ?? liveTags["LineHighAlarm_LCDisplay_080ExitZoneLC_Channel"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('图形 IO 域_15', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-sm rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '1247px', top: '238px', width: '15px', height: '122px' }}>
        {(liveTags["图形 IO 域_15"] ?? liveTags["LineHighAlarm_LCDisplay_080ExitZoneLC_Channel"]) !== undefined && <option value={String(liveTags["图形 IO 域_15"] ?? liveTags["LineHighAlarm_LCDisplay_080ExitZoneLC_Channel"])}>{String(liveTags["图形 IO 域_15"] ?? liveTags["LineHighAlarm_LCDisplay_080ExitZoneLC_Channel"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Siemens Graphic View: Graphic view_15 */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '32px', top: '276px', width: '46px', height: '35px' }}>
        <img src="/tia_graphics/SICAR_Rollerblade_Horizontal_77x34.png" alt="Graphic view_15" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Siemens Graphic View: Graphic view_19 */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '1199px', top: '284px', width: '46px', height: '35px' }}>
        <img src="/tia_graphics/SICAR_Rollerblade_Horizontal_77x34.png" alt="Graphic view_19" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Siemens Graphic View: Graphic view_4 */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '449px', top: '279px', width: '46px', height: '35px' }}>
        <img src="/tia_graphics/SICAR_Rollerblade_Horizontal_77x34.png" alt="Graphic view_4" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Siemens Graphic View: Graphic view_3 */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '691px', top: '270px', width: '46px', height: '35px' }}>
        <img src="/tia_graphics/SICAR_Rollerblade_Horizontal_77x34.png" alt="Graphic view_3" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Group Container Rectangle: Rectangle_7 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '1174px', top: '154px', width: '160px', height: '8px' }} />
      {/* Group Container Rectangle: Rectangle_8 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '437px', top: '143px', width: '142px', height: '8px' }} />
      {/* Diagnostic Row: 文本域_1 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '518px', top: '130px', width: '58px', height: '19px' }}>
        <span className="truncate font-sans">Home Pos Sensor [E1.0]</span>
      </div>
      {/* Diagnostic Row: 文本域_2 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1015px', top: '563px', width: '58px', height: '19px' }}>
        <span className="truncate font-sans">Home Pos Sensor [E2.0]</span>
      </div>
      {/* Group Container Rectangle: Rectangle_15 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '146px', top: '566px', width: '109px', height: '8px' }} />
      {/* Group Container Rectangle: Rectangle_2 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '639px', top: '77px', width: '106px', height: '8px' }} />
      {/* Group Container Rectangle: Rectangle_10 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '334px', top: '570px', width: '100px', height: '8px' }} />
      {/* Diagonal Trace: 线_2 */}
      <svg viewBox="0 0 47 13" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '578px', top: '91px', width: '47px', height: '13px' }}>
        <line x1="0" y1="0" x2="47" y2="13" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Diagonal Trace: 线_1 */}
      <svg viewBox="0 0 47 13" className="absolute pointer-events-none z-10 overflow-visible" style={{ left: '1159px', top: '640px', width: '47px', height: '13px' }}>
        <line x1="0" y1="0" x2="47" y2="13" stroke="#838C5F" strokeWidth="1.5" strokeOpacity="0.85" />
      </svg>
      {/* Group Container Rectangle: 矩形_5 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '578px', top: '76px', width: '48px', height: '11px' }} />
      {/* Group Container Rectangle: 矩形_2 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '1159px', top: '625px', width: '48px', height: '11px' }} />
      {/* Schematic Trace: 线_11 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '620px', top: '312px', width: '368px' }} />
      {/* Schematic Trace: 线_10 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '319px', top: '311px', width: '180px' }} />
      {/* Schematic Trace: 线_4 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '115px', top: '469px', width: '353px' }} />
      {/* Group Container Rectangle: Rectangle_30 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '1220px', top: '627px', width: '36px', height: '8px' }} />
      {/* Schematic Trace: 线_7 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '857px', top: '545px', width: '187px' }} />
      {/* Group Container Rectangle: 矩形_4 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '565px', top: '76px', width: '14px', height: '11px' }} />
      {/* Group Container Rectangle: 矩形_6 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '625px', top: '76px', width: '14px', height: '11px' }} />
      {/* Group Container Rectangle: 矩形_1 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '1146px', top: '625px', width: '14px', height: '11px' }} />
      {/* Group Container Rectangle: 矩形_3 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '1206px', top: '625px', width: '14px', height: '11px' }} />
      {/* Schematic Trace: 线_3 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '577px', top: '546px', width: '37px' }} />
      {/* Schematic Trace: 线_5 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '301px', top: '494px', width: '167px' }} />
      {/* Schematic Trace: 线_6 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '714px', top: '546px', width: '37px' }} />
      {/* Schematic Trace: 线_8 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '947px', top: '450px', width: '196px' }} />
      {/* Schematic Trace: 线_9 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '1099px', top: '314px', width: '37px' }} />
      {/* Schematic Trace: 线_12 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '286px', top: '518px', width: '41px' }} />
      {/* Schematic Trace: 线_13 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '85px', top: '506px', width: '65px' }} />
      {/* Live OPC UA Status Badge */}
      <div className="absolute bottom-1 right-2 z-30 px-2 py-0.5 rounded bg-slate-900/80 text-emerald-300 text-[10px] font-mono border border-emerald-500/40 flex items-center gap-2">
        <span>OPC UA Live: {opcUaCount} tags</span>
      </div>
    </div>
  );
}

export default Zone05OverviewComponent;
