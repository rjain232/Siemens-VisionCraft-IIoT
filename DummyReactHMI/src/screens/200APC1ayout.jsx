import React, { useState, useEffect, useRef } from 'react';

function Screen_200APC1ayoutComponent({ apiBaseUrl = '', wsBaseUrl = '', onNavigate = null } = {}) {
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
      ws.send(JSON.stringify({ type: 'SUBSCRIBE_OPCUA_TAGS', screen: "200APC1ayout", tags: [] }));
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
    <div className="relative bg-[#CED3D7] text-[#262221] font-sans border border-[#9CAFB7] shadow-2xl overflow-hidden select-none" style={{ width: '1316px', height: '711px', minHeight: '711px' }}>
      {/* Siemens TIA Portal Engineering Background */}
      <div className="absolute inset-0 bg-[#CED3D7]" />
      <div className="absolute inset-0 bg-[radial-gradient(#9CAFB7_1.2px,transparent_1.2px)] bg-[size:16px_16px] opacity-70 pointer-events-none" />

      {/* Siemens Graphic View: Graphic view_1 */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '30px', top: '126px', width: '1170px', height: '343px' }}>
        <img src="/tia_graphics/APC1.png" alt="Graphic view_1" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_3 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '380px', top: '5px', width: '510px', height: '57px' }}>
        <span className="truncate">200APC1ayout</span>
      </div>
      {/* Group Container Rectangle: Rectangle_2 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '4px', top: '493px', width: '290px', height: '72px' }} />
      {/* Group Container Rectangle: Rectangle TG1_1 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '13px', top: '577px', width: '234px', height: '81px' }} />
      {/* Header Interactive Selector Dropdown: Symbolic IO field_3 */}
      <select value={liveTags["Symbolic IO field_3"] !== undefined ? String(liveTags["Symbolic IO field_3"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('Symbolic IO field_3', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '10px', top: '517px', width: '282px', height: '48px' }}>
        {(liveTags["Symbolic IO field_3"]) !== undefined && <option value={String(liveTags["Symbolic IO field_3"])}>{String(liveTags["Symbolic IO field_3"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Diagnostic Row: Text_2 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '958px', top: '116px', width: '205px', height: '60px' }}>
        <span className="truncate font-sans">Text 2</span>
      </div>
      {/* Diagnostic Row: Text_11 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '4px', top: '476px', width: '288px', height: '41px' }}>
        <span className="truncate font-sans">Text 11</span>
      </div>
      {/* Group Container Rectangle: Rectangle_3 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '8px', top: '474px', width: '284px', height: '41px' }} />
      {/* Diagnostic Row: Text_1 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '77px', top: '116px', width: '155px', height: '60px' }}>
        <span className="truncate font-sans">Text 1</span>
      </div>
      {/* Action Button: 按钮_2 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('按钮_2')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-sm rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '300px', top: '70px', width: '140px', height: '60px' }}>
        <span className="truncate w-full text-center">Button 2</span>
      </button>
      {/* Action Button: 按钮_1 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('按钮_1')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-sm rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '300px', top: '502px', width: '140px', height: '60px' }}>
        <span className="truncate w-full text-center">Button 1</span>
      </button>
      {/* Action Button: 按钮_4 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('按钮_4')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-sm rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '677px', top: '502px', width: '140px', height: '60px' }}>
        <span className="truncate w-full text-center">Button 4</span>
      </button>
      {/* Action Button: 按钮_5 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('按钮_5')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-sm rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '837px', top: '502px', width: '140px', height: '60px' }}>
        <span className="truncate w-full text-center">Button 5</span>
      </button>
      {/* Action Button: Fusszeile_Button_ManualOPMode1_4 */}
      <button onClick={() => window.togglePlcManualMode && window.togglePlcManualMode('Fusszeile_Button_ManualOPMode1_4')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '265px', top: '569px', width: '165px', height: '50px' }}>
        <span className="truncate w-full text-center">Manual OP 4</span>
      </button>
      {/* Siemens Faceplate Modular Container: 面板容器_3 */}
      {(() => { const _raw = (liveTags["面板容器_3"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{3}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{3}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST200 APC Carrier Station #3"; return (
      <div title={"ST200 APC Carrier Station #3"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '8px', top: '209px', width: '146px', height: '52px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">ST200 APC Carrier Station #3</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: 面板容器_4 */}
      {(() => { const _raw = (liveTags["面板容器_4"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{4}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{4}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST200 APC Carrier Station #4"; return (
      <div title={"ST200 APC Carrier Station #4"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '6px', top: '407px', width: '146px', height: '52px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">ST200 APC Carrier Station #4</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: 面板容器_5 */}
      {(() => { const _raw = (liveTags["面板容器_5"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{5}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{5}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST200 APC Carrier Station #5"; return (
      <div title={"ST200 APC Carrier Station #5"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '1123px', top: '204px', width: '146px', height: '52px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">ST200 APC Carrier Station #5</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: 面板容器_6 */}
      {(() => { const _raw = (liveTags["面板容器_6"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{6}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{6}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST200 APC Carrier Station #6"; return (
      <div title={"ST200 APC Carrier Station #6"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '1125px', top: '403px', width: '146px', height: '52px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">ST200 APC Carrier Station #6</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: 面板容器_14 */}
      {(() => { const _raw = (liveTags["面板容器_14"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{14}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{14}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST200 APC Carrier Station #14"; return (
      <div title={"ST200 APC Carrier Station #14"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '313px', top: '218px', width: '146px', height: '52px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">ST200 APC Carrier Station #14</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: 面板容器_16 */}
      {(() => { const _raw = (liveTags["面板容器_16"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{16}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{16}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST200 APC Carrier Station #16"; return (
      <div title={"ST200 APC Carrier Station #16"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '568px', top: '619px', width: '146px', height: '52px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">ST200 APC Carrier Station #16</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: 面板容器_25 */}
      {(() => { const _raw = (liveTags["面板容器_25"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{25}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{25}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST200 APC Carrier Station #25"; return (
      <div title={"ST200 APC Carrier Station #25"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '1113px', top: '562px', width: '146px', height: '52px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">ST200 APC Carrier Station #25</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: 面板容器_22 */}
      {(() => { const _raw = (liveTags["面板容器_22"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{22}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{22}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST200 APC Carrier Station #22"; return (
      <div title={"ST200 APC Carrier Station #22"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '1113px', top: '618px', width: '146px', height: '52px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">ST200 APC Carrier Station #22</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: 面板容器_23 */}
      {(() => { const _raw = (liveTags["面板容器_23"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{23}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{23}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST200 APC Carrier Station #23"; return (
      <div title={"ST200 APC Carrier Station #23"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '837px', top: '619px', width: '146px', height: '52px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">ST200 APC Carrier Station #23</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: 面板容器_2 */}
      {(() => { const _raw = (liveTags["面板容器_2"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{2}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{2}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST200 APC Carrier Station #2"; return (
      <div title={"ST200 APC Carrier Station #2"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '280px', top: '392px', width: '146px', height: '52px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">ST200 APC Carrier Station #2</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: 面板容器_7 */}
      {(() => { const _raw = (liveTags["面板容器_7"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{7}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{7}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST200 APC Carrier Station #7"; return (
      <div title={"ST200 APC Carrier Station #7"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '428px', top: '392px', width: '146px', height: '52px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">ST200 APC Carrier Station #7</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: 面板容器_9 */}
      {(() => { const _raw = (liveTags["面板容器_9"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{9}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{9}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST200 APC Carrier Station #9"; return (
      <div title={"ST200 APC Carrier Station #9"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '805px', top: '218px', width: '146px', height: '52px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">ST200 APC Carrier Station #9</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: 面板容器_12 */}
      {(() => { const _raw = (liveTags["面板容器_12"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{12}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{12}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST200 APC Carrier Station #12"; return (
      <div title={"ST200 APC Carrier Station #12"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '978px', top: '474px', width: '146px', height: '52px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">ST200 APC Carrier Station #12</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: 面板容器_13 */}
      {(() => { const _raw = (liveTags["面板容器_13"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{13}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{13}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST200 APC Carrier Station #13"; return (
      <div title={"ST200 APC Carrier Station #13"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '964px', top: '218px', width: '146px', height: '52px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">ST200 APC Carrier Station #13</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Diagnostic Row: Text field Select Style */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '13px', top: '572px', width: '234px', height: '31px' }}>
        <span className="truncate font-sans">Text field Select Style</span>
      </div>
      {/* Action Button: Button_Back */}
      <button onClick={() => window.historyBackOrStation && window.historyBackOrStation()} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '2px', top: '2px', width: '90px', height: '60px' }}>
        <span className="flex items-center gap-1.5 truncate"><img src="/tia_graphics/SICAR_Back01_Black_24x12.png" alt="" className="w-3.5 h-2.5 brightness-200 invert" onError={(e)=>{e.target.style.display='none';}} /><span className="truncate">Back</span></span>
      </button>
      {/* Action Button: Fusszeile_Button_ManualOPMode1_2 */}
      <button onClick={() => window.togglePlcManualMode && window.togglePlcManualMode('Fusszeile_Button_ManualOPMode1_2')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '189px', top: '2px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Manual OP 2</span>
      </button>
      {/* Action Button: Fusszeile_Button_ManualOPMode1_3 */}
      <button onClick={() => window.togglePlcManualMode && window.togglePlcManualMode('Fusszeile_Button_ManualOPMode1_3')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '283px', top: '2px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Manual OP 3</span>
      </button>
      {/* Action Button: Tec-Unit_LegendᆉY2 */}
      <button onClick={() => window.openSiemensLegendPopup && window.openSiemensLegendPopup()} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '1184px', top: '2px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Legend</span>
      </button>
      {/* Action Button: Fusszeile_Button_ManualOPMode1_1 */}
      <button onClick={() => window.togglePlcManualMode && window.togglePlcManualMode('Fusszeile_Button_ManualOPMode1_1')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '95px', top: '2px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Manual OP 1</span>
      </button>
      {/* Action Button: lOPMode1_4 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('lOPMode1_4')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '991px', top: '3px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">lOPMode1 4</span>
      </button>
      {/* Siemens Faceplate Modular Container: 面板容器_24 */}
      {(() => { const _raw = (liveTags["面板容器_24"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{24}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{24}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST200 APC Carrier Station #24"; return (
      <div title={"ST200 APC Carrier Station #24"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '1092px', top: '4px', width: '88px', height: '58px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[9px] font-bold text-[#027AAC] truncate">ST200 APC Carrier Station #24</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[8px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Graphic View: OPMode4_Foreground_Blocked */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '1092px', top: '4px', width: '88px', height: '58px' }}>
        <img src="/tia_graphics/SICAR_Model.png" alt="OPMode4_Foreground_Blocked" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Diagnostic Row: 文本域_1 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '13px', top: '167px', width: '120px', height: '40px' }}>
        <span className="truncate font-sans">ST200 Home Pos Sensor [E1.0]</span>
      </div>
      {/* Diagnostic Row: 文本域_2 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '6px', top: '364px', width: '120px', height: '40px' }}>
        <span className="truncate font-sans">ST200 Home Pos Sensor [E2.0]</span>
      </div>
      {/* Diagnostic Row: 文本域_7 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '310px', top: '176px', width: '120px', height: '40px' }}>
        <span className="truncate font-sans">ST200 Sensor Channel #7</span>
      </div>
      {/* Diagnostic Row: 文本域_10 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '444px', top: '619px', width: '120px', height: '40px' }}>
        <span className="truncate font-sans">ST200 Home Pos Sensor [E10.0]</span>
      </div>
      {/* Diagnostic Row: 文本域_15 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '990px', top: '566px', width: '120px', height: '40px' }}>
        <span className="truncate font-sans">ST200 Sensor Channel #15</span>
      </div>
      {/* Diagnostic Row: 文本域_16 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '990px', top: '623px', width: '120px', height: '40px' }}>
        <span className="truncate font-sans">ST200 Sensor Channel #16</span>
      </div>
      {/* Diagnostic Row: 文本域_17 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '714px', top: '619px', width: '120px', height: '40px' }}>
        <span className="truncate font-sans">ST200 Sensor Channel #17</span>
      </div>
      {/* Diagnostic Row: 文本域_5 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '8px', top: '70px', width: '120px', height: '40px' }}>
        <span className="truncate font-sans">ST200 Home Pos Sensor [E5.0]</span>
      </div>
      {/* Diagnostic Row: 文本域_6 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1123px', top: '162px', width: '120px', height: '40px' }}>
        <span className="truncate font-sans">ST200 Work Pos Sensor [A6.0]</span>
      </div>
      {/* Diagnostic Row: 文本域_8 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1124px', top: '362px', width: '120px', height: '40px' }}>
        <span className="truncate font-sans">ST200 Part Present Sensor [B8]</span>
      </div>
      {/* Diagnostic Row: 文本域_9 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '280px', top: '352px', width: '120px', height: '40px' }}>
        <span className="truncate font-sans">ST200 Part Present Sensor [B9]</span>
      </div>
      {/* Diagnostic Row: 文本域_11 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '428px', top: '352px', width: '120px', height: '40px' }}>
        <span className="truncate font-sans">ST200 Sensor Channel #11</span>
      </div>
      {/* Diagnostic Row: 文本域_12 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '805px', top: '177px', width: '120px', height: '40px' }}>
        <span className="truncate font-sans">ST200 Work Pos Sensor [A12.0]</span>
      </div>
      {/* Diagnostic Row: 文本域_3 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '977px', top: '432px', width: '120px', height: '40px' }}>
        <span className="truncate font-sans">ST200 Part Present Sensor [B3]</span>
      </div>
      {/* Diagnostic Row: 文本域_13 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '960px', top: '177px', width: '120px', height: '40px' }}>
        <span className="truncate font-sans">ST200 Sensor Channel #13</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_2 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '459px', top: '513px', width: '201px', height: '23px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 2</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_1 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '459px', top: '82px', width: '201px', height: '23px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 1</span>
      </div>
      {/* Siemens Faceplate Modular Container: 面板容器_1 */}
      {(() => { const _raw = (liveTags["面板容器_1"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{1}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{1}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST200 APC Carrier Station #1"; return (
      <div title={"ST200 APC Carrier Station #1"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '214px', top: '313px', width: '61px', height: '49px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[9px] font-bold text-[#027AAC] truncate">ST200 APC Carrier Station #1</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[8px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: 面板容器_8 */}
      {(() => { const _raw = (liveTags["面板容器_8"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{8}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{8}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST200 APC Carrier Station #8"; return (
      <div title={"ST200 APC Carrier Station #8"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '220px', top: '212px', width: '59px', height: '49px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[9px] font-bold text-[#027AAC] truncate">ST200 APC Carrier Station #8</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[8px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: 面板容器_10 */}
      {(() => { const _raw = (liveTags["面板容器_10"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{10}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{10}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST200 APC Carrier Station #10"; return (
      <div title={"ST200 APC Carrier Station #10"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '1077px', top: '313px', width: '59px', height: '49px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[9px] font-bold text-[#027AAC] truncate">ST200 APC Carrier Station #10</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[8px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: 面板容器_11 */}
      {(() => { const _raw = (liveTags["面板容器_11"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{11}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{11}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST200 APC Carrier Station #11"; return (
      <div title={"ST200 APC Carrier Station #11"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '853px', top: '313px', width: '59px', height: '49px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[9px] font-bold text-[#027AAC] truncate">ST200 APC Carrier Station #11</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[8px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Diagnostic Row: Text_DigitalOutputs_30 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-semibold text-[8px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '46px', top: '610px', width: '179px', height: '16px' }}>
        <span className="truncate font-sans">Text DigitalOutputs 30</span>
      </div>
      {/* Diagnostic Row: Text_DigitalOutputs_1 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-semibold text-[8px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '46px', top: '634px', width: '179px', height: '16px' }}>
        <span className="truncate font-sans">Text DigitalOutputs 1</span>
      </div>
      {/* Siemens Polygon Shape: Polygon_3 */}
      <div className="absolute bg-[#027AAC] opacity-80 rounded-sm z-10" style={{ left: '553px', top: '48px', width: '16px', height: '143px' }} />
      {/* Siemens Polygon Shape: Polygon_5 */}
      <div className="absolute bg-[#027AAC] opacity-80 rounded-sm z-10" style={{ left: '552px', top: '481px', width: '16px', height: '143px' }} />
      {/* Diagnostic Row: 文本域_18 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '200px', top: '191px', width: '100px', height: '20px' }}>
        <span className="truncate font-sans">ST200 Sensor Channel #18</span>
      </div>
      {/* Diagnostic Row: 文本域_19 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '192px', top: '292px', width: '100px', height: '20px' }}>
        <span className="truncate font-sans">ST200 Sensor Channel #19</span>
      </div>
      {/* Diagnostic Row: 文本域_20 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '832px', top: '292px', width: '100px', height: '20px' }}>
        <span className="truncate font-sans">ST200 Sensor Channel #20</span>
      </div>
      {/* Diagnostic Row: 文本域_21 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1040px', top: '292px', width: '100px', height: '20px' }}>
        <span className="truncate font-sans">ST200 Sensor Channel #21</span>
      </div>
      {/* Siemens Graphic View: OPMode1_Blocked */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '1166px', top: '6px', width: '14px', height: '14px' }}>
        <img src="/tia_graphics/SICAR_Blocked-Orange-14x14_1.png" alt="OPMode1_Blocked" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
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

export default Screen_200APC1ayoutComponent;
