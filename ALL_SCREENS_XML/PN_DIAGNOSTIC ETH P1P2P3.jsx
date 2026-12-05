import React, { useState, useEffect, useRef } from 'react';

function PNDIAGNOSTICETHP1P2P3Component({ apiBaseUrl = '', wsBaseUrl = '', onNavigate = null } = {}) {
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
      ws.send(JSON.stringify({ type: 'SUBSCRIBE_OPCUA_TAGS', screen: "PN_DIAGNOSTIC ETH P1P2P3", tags: [] }));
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
    <div className="relative bg-[#CED3D7] text-[#262221] font-sans border border-[#9CAFB7] shadow-2xl overflow-hidden select-none" style={{ width: '2519px', height: '865px', minHeight: '865px' }}>
      {/* Siemens TIA Portal Engineering Background */}
      <div className="absolute inset-0 bg-[#CED3D7]" />
      <div className="absolute inset-0 bg-[radial-gradient(#9CAFB7_1.2px,transparent_1.2px)] bg-[size:16px_16px] opacity-70 pointer-events-none" />

      {/* Group Container Rectangle: Rectangle_1 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '51px', top: '92px', width: '203px', height: '123px' }} />
      {/* Siemens Faceplate Modular Container: LSicar_DeviceDiag_11 */}
      {(() => { const _raw = (liveTags["LSicar_DeviceDiag_11"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{11}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{11}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Station Actuator #11"; return (
      <div title={"Station Actuator #11"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '293px', top: '101px', width: '170px', height: '105px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #11</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: LSicar_DeviceDiag_17 */}
      {(() => { const _raw = (liveTags["LSicar_DeviceDiag_17"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{17}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{17}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Station Actuator #17"; return (
      <div title={"Station Actuator #17"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '61px', top: '269px', width: '170px', height: '105px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #17</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: Faceplate container_1 */}
      {(() => { const _raw = (liveTags["Faceplate container_1"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Primary Drive Unit (M1)"; return (
      <div title={"Primary Drive Unit (M1)"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '880px', top: '104px', width: '170px', height: '100px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Primary Drive Unit (M1)</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: LSicar_DeviceDiag_2 */}
      {(() => { const _raw = (liveTags["LSicar_DeviceDiag_2"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Work Clamping Cylinder (Y1)"; return (
      <div title={"Work Clamping Cylinder (Y1)"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '1579px', top: '619px', width: '171px', height: '97px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Work Clamping Cylinder (Y1)</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: LSicar_DeviceDiag_26 */}
      {(() => { const _raw = (liveTags["LSicar_DeviceDiag_26"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{26}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{26}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Station Actuator #26"; return (
      <div title={"Station Actuator #26"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '1802px', top: '607px', width: '171px', height: '97px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #26</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: LSicar_DeviceDiag_7 */}
      {(() => { const _raw = (liveTags["LSicar_DeviceDiag_7"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{7}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{7}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Station Actuator #7"; return (
      <div title={"Station Actuator #7"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '485px', top: '101px', width: '170px', height: '97px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #7</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: LSicar_DeviceDiag_8 */}
      {(() => { const _raw = (liveTags["LSicar_DeviceDiag_8"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{8}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{8}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Station Actuator #8"; return (
      <div title={"Station Actuator #8"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '2294px', top: '628px', width: '170px', height: '97px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #8</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: LSicar_DeviceDiag_9 */}
      {(() => { const _raw = (liveTags["LSicar_DeviceDiag_9"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{9}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{9}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Station Actuator #9"; return (
      <div title={"Station Actuator #9"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '293px', top: '277px', width: '170px', height: '97px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #9</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: LSicar_DeviceDiag_4 */}
      {(() => { const _raw = (liveTags["LSicar_DeviceDiag_4"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Part Seating Sensor (S1)"; return (
      <div title={"Part Seating Sensor (S1)"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '81px', top: '101px', width: '170px', height: '97px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Part Seating Sensor (S1)</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: LSicar_DeviceDiag_3 */}
      {(() => { const _raw = (liveTags["LSicar_DeviceDiag_3"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Home Retract Cylinder (Y2)"; return (
      <div title={"Home Retract Cylinder (Y2)"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '1942px', top: '495px', width: '170px', height: '97px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Home Retract Cylinder (Y2)</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: LSicar_DeviceDiag_5 */}
      {(() => { const _raw = (liveTags["LSicar_DeviceDiag_5"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Safety Interlock Guard (S2)"; return (
      <div title={"Safety Interlock Guard (S2)"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '2086px', top: '628px', width: '170px', height: '97px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Safety Interlock Guard (S2)</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: LSicar_DeviceDiag_10 */}
      {(() => { const _raw = (liveTags["LSicar_DeviceDiag_10"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{10}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{10}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Station Actuator #10"; return (
      <div title={"Station Actuator #10"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '1604px', top: '81px', width: '170px', height: '97px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #10</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: LSicar_DeviceDiag_12 */}
      {(() => { const _raw = (liveTags["LSicar_DeviceDiag_12"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{12}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{12}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Station Actuator #12"; return (
      <div title={"Station Actuator #12"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '1603px', top: '203px', width: '170px', height: '97px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #12</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: LSicar_DeviceDiag_1 */}
      {(() => { const _raw = (liveTags["LSicar_DeviceDiag_1"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Primary Drive Unit (M1)"; return (
      <div title={"Primary Drive Unit (M1)"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '485px', top: '277px', width: '170px', height: '97px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Primary Drive Unit (M1)</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: LSicar_DeviceDiag_6 */}
      {(() => { const _raw = (liveTags["LSicar_DeviceDiag_6"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{6}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{6}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Station Actuator #6"; return (
      <div title={"Station Actuator #6"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '2123px', top: '495px', width: '170px', height: '97px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #6</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: LSicar_DeviceDiag_14 */}
      {(() => { const _raw = (liveTags["LSicar_DeviceDiag_14"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{14}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{14}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Station Actuator #14"; return (
      <div title={"Station Actuator #14"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '680px', top: '277px', width: '170px', height: '97px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #14</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: LSicar_DeviceDiag_15 */}
      {(() => { const _raw = (liveTags["LSicar_DeviceDiag_15"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{15}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{15}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Station Actuator #15"; return (
      <div title={"Station Actuator #15"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '880px', top: '277px', width: '170px', height: '97px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #15</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: LSicar_DeviceDiag_16 */}
      {(() => { const _raw = (liveTags["LSicar_DeviceDiag_16"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{16}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{16}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Station Actuator #16"; return (
      <div title={"Station Actuator #16"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '1375px', top: '728px', width: '170px', height: '97px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #16</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: LSicar_DeviceDiag_13 */}
      {(() => { const _raw = (liveTags["LSicar_DeviceDiag_13"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{13}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{13}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Station Actuator #13"; return (
      <div title={"Station Actuator #13"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '2023px', top: '203px', width: '170px', height: '97px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #13</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: LSicar_DeviceDiag_18 */}
      {(() => { const _raw = (liveTags["LSicar_DeviceDiag_18"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{18}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{18}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Station Actuator #18"; return (
      <div title={"Station Actuator #18"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '680px', top: '101px', width: '170px', height: '97px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #18</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: LSicar_DeviceDiag_19 */}
      {(() => { const _raw = (liveTags["LSicar_DeviceDiag_19"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{19}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{19}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Station Actuator #19"; return (
      <div title={"Station Actuator #19"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '1579px', top: '371px', width: '170px', height: '97px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #19</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: LSicar_DeviceDiag_20 */}
      {(() => { const _raw = (liveTags["LSicar_DeviceDiag_20"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{20}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{20}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Station Actuator #20"; return (
      <div title={"Station Actuator #20"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '1760px', top: '371px', width: '170px', height: '97px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #20</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: LSicar_DeviceDiag_21 */}
      {(() => { const _raw = (liveTags["LSicar_DeviceDiag_21"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{21}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{21}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Station Actuator #21"; return (
      <div title={"Station Actuator #21"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '1941px', top: '371px', width: '170px', height: '97px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #21</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: LSicar_DeviceDiag_22 */}
      {(() => { const _raw = (liveTags["LSicar_DeviceDiag_22"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{22}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{22}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Station Actuator #22"; return (
      <div title={"Station Actuator #22"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '2123px', top: '371px', width: '170px', height: '97px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #22</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: LSicar_DeviceDiag_23 */}
      {(() => { const _raw = (liveTags["LSicar_DeviceDiag_23"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{23}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{23}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Station Actuator #23"; return (
      <div title={"Station Actuator #23"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '2309px', top: '371px', width: '170px', height: '97px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #23</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: LSicar_DeviceDiag_24 */}
      {(() => { const _raw = (liveTags["LSicar_DeviceDiag_24"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{24}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{24}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Station Actuator #24"; return (
      <div title={"Station Actuator #24"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '1579px', top: '495px', width: '170px', height: '97px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #24</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: LSicar_DeviceDiag_25 */}
      {(() => { const _raw = (liveTags["LSicar_DeviceDiag_25"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{25}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{25}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Station Actuator #25"; return (
      <div title={"Station Actuator #25"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '1760px', top: '495px', width: '170px', height: '97px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #25</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: Faceplate container_2 */}
      {(() => { const _raw = (liveTags["Faceplate container_2"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Work Clamping Cylinder (Y1)"; return (
      <div title={"Work Clamping Cylinder (Y1)"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '2309px', top: '495px', width: '170px', height: '97px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Work Clamping Cylinder (Y1)</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: LSicar_DeviceDiag_27 */}
      {(() => { const _raw = (liveTags["LSicar_DeviceDiag_27"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{27}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{27}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Station Actuator #27"; return (
      <div title={"Station Actuator #27"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '293px', top: '446px', width: '170px', height: '97px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #27</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: LSicar_DeviceDiag_28 */}
      {(() => { const _raw = (liveTags["LSicar_DeviceDiag_28"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{28}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{28}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Station Actuator #28"; return (
      <div title={"Station Actuator #28"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '485px', top: '446px', width: '170px', height: '97px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #28</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Header Label: Title_ScreenOverview_X390_Y2 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '390px', top: '2px', width: '500px', height: '30px' }}>
        <span className="truncate">PN DIAGNOSTIC ETH P1P2P3</span>
      </div>
      {/* Action Button: PN-Diag_Reset */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('PN-Diag_Reset')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '93px', top: '2px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">PN-Diag Reset</span>
      </button>
      {/* Action Button: PN-Diag_ReadNew */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('PN-Diag_ReadNew')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '184px', top: '2px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">PN-Diag ReadNew</span>
      </button>
      {/* Action Button: Button_Back */}
      <button onClick={() => window.historyBackOrStation && window.historyBackOrStation()} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '2px', top: '2px', width: '90px', height: '60px' }}>
        <span className="flex items-center gap-1.5 truncate"><img src="/tia_graphics/SICAR_Back01_Black_24x12.png" alt="" className="w-3.5 h-2.5 brightness-200 invert" onError={(e)=>{e.target.style.display='none';}} /><span className="truncate">Back</span></span>
      </button>
      {/* Action Button: PN-Diag_Counters */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('PN-Diag_Counters')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '1093px', top: '2px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">PN-Diag Counters</span>
      </button>
      {/* Action Button: PN-Diag_LegendᆉY2 */}
      <button onClick={() => window.openSiemensLegendPopup && window.openSiemensLegendPopup()} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '1184px', top: '2px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Legend</span>
      </button>
      {/* Header Label: Textfeld_1 */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '292px', top: '8px', width: '95px', height: '22px' }}>
        <span className="truncate">Textfeld 1</span>
      </div>
      {/* Header Label: Textfeld_4 */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '292px', top: '35px', width: '95px', height: '22px' }}>
        <span className="truncate">Textfeld 4</span>
      </div>
      {/* Top Header Divider Line */}
      <div className="absolute border-t-2 border-[#9CAFB7] z-10" style={{ left: '0px', top: '64px', width: '100%' }} />
      {/* Schematic Trace: 线_4 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '190px', top: '162px', width: '60px' }} />
      {/* Vertical Bus Line: 线_6 */}
      <div className="absolute border-l-2 border-[#838C5F]/70 z-10 pointer-events-none" style={{ left: '253px', top: '143px', height: '19px' }} />
      {/* Schematic Trace: 线_26 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '254px', top: '142px', width: '129px' }} />
      {/* Vertical Bus Line: 线_1 */}
      <div className="absolute border-l-2 border-[#838C5F]/70 z-10 pointer-events-none" style={{ left: '156px', top: '162px', height: '145px' }} />
      {/* Schematic Trace: 线_3 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '363px', top: '152px', width: '23px' }} />
      {/* Schematic Trace: 线_5 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '156px', top: '162px', width: '20px' }} />
      {/* Vertical Bus Line: 线_7 */}
      <div className="absolute border-l-2 border-[#838C5F]/70 z-10 pointer-events-none" style={{ left: '363px', top: '153px', height: '54px' }} />
      {/* Schematic Trace: 线_8 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '363px', top: '207px', width: '220px' }} />
      {/* Vertical Bus Line: 线_9 */}
      <div className="absolute border-l-2 border-[#838C5F]/70 z-10 pointer-events-none" style={{ left: '583px', top: '179px', height: '27px' }} />
      {/* Schematic Trace: 线_10 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '376px', top: '163px', width: '14px' }} />
      {/* Vertical Bus Line: 线_11 */}
      <div className="absolute border-l-2 border-[#838C5F]/70 z-10 pointer-events-none" style={{ left: '376px', top: '163px', height: '54px' }} />
      {/* Schematic Trace: 线_12 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '376px', top: '217px', width: '402px' }} />
      {/* Vertical Bus Line: 线_13 */}
      <div className="absolute border-l-2 border-[#838C5F]/70 z-10 pointer-events-none" style={{ left: '778px', top: '179px', height: '37px' }} />
      {/* Schematic Trace: 线_2 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '136px', top: '319px', width: '20px' }} />
      {/* Vertical Bus Line: 线_14 */}
      <div className="absolute border-l-2 border-[#838C5F]/70 z-10 pointer-events-none" style={{ left: '136px', top: '319px', height: '71px' }} />
      {/* Vertical Bus Line: 线_15 */}
      <div className="absolute border-l-2 border-[#838C5F]/70 z-10 pointer-events-none" style={{ left: '399px', top: '354px', height: '36px' }} />
      {/* Vertical Bus Line: 线_16 */}
      <div className="absolute border-l-2 border-[#838C5F]/70 z-10 pointer-events-none" style={{ left: '411px', top: '354px', height: '36px' }} />
      {/* Vertical Bus Line: 线_17 */}
      <div className="absolute border-l-2 border-[#838C5F]/70 z-10 pointer-events-none" style={{ left: '591px', top: '354px', height: '36px' }} />
      {/* Vertical Bus Line: 线_18 */}
      <div className="absolute border-l-2 border-[#838C5F]/70 z-10 pointer-events-none" style={{ left: '603px', top: '354px', height: '36px' }} />
      {/* Vertical Bus Line: 线_19 */}
      <div className="absolute border-l-2 border-[#838C5F]/70 z-10 pointer-events-none" style={{ left: '786px', top: '354px', height: '36px' }} />
      {/* Vertical Bus Line: 线_20 */}
      <div className="absolute border-l-2 border-[#838C5F]/70 z-10 pointer-events-none" style={{ left: '798px', top: '354px', height: '36px' }} />
      {/* Vertical Bus Line: 线_21 */}
      <div className="absolute border-l-2 border-[#838C5F]/70 z-10 pointer-events-none" style={{ left: '986px', top: '354px', height: '36px' }} />
      {/* Vertical Bus Line: 线_22 */}
      <div className="absolute border-l-2 border-[#838C5F]/70 z-10 pointer-events-none" style={{ left: '998px', top: '354px', height: '36px' }} />
      {/* Schematic Trace: 线_24 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '136px', top: '390px', width: '262px' }} />
      {/* Schematic Trace: 线_25 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '411px', top: '390px', width: '180px' }} />
      {/* Schematic Trace: 线_27 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '605px', top: '390px', width: '180px' }} />
      {/* Schematic Trace: 线_28 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '798px', top: '390px', width: '187px' }} />
      {/* Schematic Trace: 线_29 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '120px', top: '330px', width: '36px' }} />
      {/* Vertical Bus Line: 线_30 */}
      <div className="absolute border-l-2 border-[#838C5F]/70 z-10 pointer-events-none" style={{ left: '120px', top: '330px', height: '230px' }} />
      {/* Vertical Bus Line: 线_31 */}
      <div className="absolute border-l-2 border-[#838C5F]/70 z-10 pointer-events-none" style={{ left: '399px', top: '523px', height: '36px' }} />
      {/* Vertical Bus Line: 线_32 */}
      <div className="absolute border-l-2 border-[#838C5F]/70 z-10 pointer-events-none" style={{ left: '411px', top: '523px', height: '36px' }} />
      {/* Vertical Bus Line: 线_33 */}
      <div className="absolute border-l-2 border-[#838C5F]/70 z-10 pointer-events-none" style={{ left: '591px', top: '523px', height: '36px' }} />
      {/* Schematic Trace: 线_35 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '411px', top: '559px', width: '180px' }} />
      {/* Schematic Trace: 线_36 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '120px', top: '559px', width: '279px' }} />
      {/* Live OPC UA Status Badge */}
      <div className="absolute bottom-1 right-2 z-30 px-2 py-0.5 rounded bg-slate-900/80 text-emerald-300 text-[10px] font-mono border border-emerald-500/40 flex items-center gap-2">
        <span>OPC UA Live: {opcUaCount} tags</span>
      </div>
    </div>
  );
}

export default PNDIAGNOSTICETHP1P2P3Component;
