import React, { useState, useEffect, useRef } from 'react';

function Screen_02HeaderComponent({ apiBaseUrl = '', wsBaseUrl = '', onNavigate = null } = {}) {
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
      ws.send(JSON.stringify({ type: 'SUBSCRIBE_OPCUA_TAGS', screen: "02_Header", tags: ["GlobalInterfaceglobalHmi","GlobalData_Silencers","interfaceHmi","interfaceHmipushButtonBitCoded","OPMode_OnOff_Selected","HMI_No","clockMemByte","GlobalInterfaceglobalHmi.alwaysFalse","areaPointer_coordination","GlobalInterfacediagPlc.im1PlantDesignation","interfaceHmi.stateOpmodeBitCoded","InstControlOnOffstatHmi.displayHeader","interfaceHmi.stateDisableOpSelect","GlobalInterfaceglobalHmi.globalAck","@DiagnosticsIndicatorTag"] }));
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
    <div className="relative bg-[#CED3D7] text-[#262221] font-sans border border-[#9CAFB7] shadow-2xl overflow-hidden select-none" style={{ width: '1729px', height: '384px', minHeight: '384px' }}>
      {/* Siemens TIA Portal Engineering Background */}
      <div className="absolute inset-0 bg-[#CED3D7]" />
      <div className="absolute inset-0 bg-[radial-gradient(#9CAFB7_1.2px,transparent_1.2px)] bg-[size:16px_16px] opacity-70 pointer-events-none" />

      {/* Group Container Rectangle: Backgroud_PermanentArea */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '0px', top: '0px', width: '1366px', height: '64px' }} />
      {/* Action Button: Button_GoTo_DemoSlide */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_GoTo_DemoSlide')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '544px', top: '-4px', width: '461px', height: '30px' }}>
        <span className="truncate w-full text-center">GoTo DemoSlide</span>
      </button>
      {/* Process Value IOField: IOField_ProjectName */}
      <div title={String((liveTags["IOField_ProjectName"] ?? liveTags["ProjectName"] ?? liveTags["GlobalInterfacediagPlc.im1PlantDesignation"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '538px', top: '0px', width: '460px', height: '30px' }}>
        <span className="truncate">{String((liveTags["IOField_ProjectName"] ?? liveTags["ProjectName"] ?? liveTags["GlobalInterfacediagPlc.im1PlantDesignation"] ?? '0.00'))}</span>
      </div>
      {/* Siemens Faceplate Modular Container: Opmode_24 */}
      {(() => { const _raw = (liveTags["Opmode_24"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{24}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{24}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST02 Station Actuator #24"; return (
      <div title={"ST02 Station Actuator #24"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '365px', top: '0px', width: '173px', height: '63px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">ST02 Station Actuator #24</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Action Button: Button_OPModeSelect */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_OPModeSelect')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-sm rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '365px', top: '3px', width: '173px', height: '59px' }}>
        <span className="truncate w-full text-center">OPModeSelect</span>
      </button>
      {/* Siemens Graphic View: manual_Foreground_Blocked */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '275px', top: '1px', width: '90px', height: '62px' }}>
        <img src="/tia_graphics/SICAR_Mode_Manual2_Black_14x14.png" alt="manual_Foreground_Blocked" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Siemens Graphic View: start_Foreground_Blocked */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '93px', top: '2px', width: '90px', height: '61px' }}>
        <img src="/tia_graphics/SICAR_Mode_Start_Black_14x14.png" alt="start_Foreground_Blocked" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Siemens Graphic View: auto_Foreground_Blocked */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '184px', top: '2px', width: '90px', height: '61px' }}>
        <img src="/tia_graphics/SICAR_Mode_Auto2_Black_14x14.png" alt="auto_Foreground_Blocked" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Action Button: Button_Manual */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_Manual')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '274px', top: '1px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Manual</span>
      </button>
      {/* Action Button: Button_Start */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_Start')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '92px', top: '1px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Start</span>
      </button>
      {/* Action Button: Button_Automatic */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_Automatic')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '183px', top: '1px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Automatic</span>
      </button>
      {/* Action Button: Button_Special */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_Special')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '1185px', top: '1px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Special</span>
      </button>
      {/* Action Button: Silence button */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Silence button')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '1005px', top: '1px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Silence button</span>
      </button>
      {/* Action Button: Fusszeile_Button_Nav1 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Fusszeile_Button_Nav1')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '1275px', top: '1px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Nav1</span>
      </button>
      {/* Action Button: Button_Ack */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_Ack')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '1095px', top: '2px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Ack</span>
      </button>
      {/* Process Value IOField: DateTime */}
      <div title={String((liveTags["DateTime"] ?? liveTags["DateTime"] ?? undefined ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '838px', top: '33px', width: '162px', height: '24px' }}>
        <span className="truncate">{String((liveTags["DateTime"] ?? liveTags["DateTime"] ?? undefined ?? '0.00'))}</span>
      </div>
      {/* Siemens Faceplate Modular Container: Faceplate container_1 */}
      {(() => { const _raw = (liveTags["Faceplate container_1"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST02 Primary Drive Unit (M1)"; return (
      <div title={"ST02 Primary Drive Unit (M1)"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '703px', top: '26px', width: '100px', height: '35px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[9px] font-bold text-[#027AAC] truncate">ST02 Primary Drive Unit (M1)</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
      </div>
      ); })()}
      {/* Action Button: Button_GoTo_SystemSettings */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_GoTo_SystemSettings')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '544px', top: '28px', width: '114px', height: '30px' }}>
        <span className="truncate w-full text-center">GoTo SystemSettings</span>
      </button>
      {/* Action Button: Button_GoTo_AlarmHistory */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_GoTo_AlarmHistory')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '1589px', top: '314px', width: '100px', height: '30px' }}>
        <span className="truncate w-full text-center">GoTo AlarmHistory</span>
      </button>
      {/* Action Button: Button_GoTo_AlarmHistory_1 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_GoTo_AlarmHistory_1')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '1394px', top: '314px', width: '100px', height: '30px' }}>
        <span className="truncate w-full text-center">GoTo AlarmHistory 1</span>
      </button>
      {/* Action Button: Button_GoTo_AlarmHistory_2 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_GoTo_AlarmHistory_2')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '677px', top: '38px', width: '100px', height: '30px' }}>
        <span className="truncate w-full text-center">GoTo AlarmHistory 2</span>
      </button>
      {/* Diagnostic Row: Text_1 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1394px', top: '103px', width: '75px', height: '28px' }}>
        <span className="truncate font-sans">Text 1</span>
      </div>
      {/* Action Button: Button_GoTo_PN-Diag */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_GoTo_PN-Diag')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[11px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '667px', top: '30px', width: '36px', height: '30px' }}>
        <span className="truncate w-full text-center">GoTo PN-Diag</span>
      </button>
      {/* Siemens Faceplate Modular Container: OPmodeArea_Selected */}
      {(() => { const _raw = (liveTags["OPmodeArea_Selected"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{1}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{1}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST02 Station Actuator #1"; return (
      <div title={"ST02 Station Actuator #1"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '1120px', top: '38px', width: '38px', height: '24px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[9px] font-bold text-[#027AAC] truncate">ST02 Station Actuator #1</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
      </div>
      ); })()}
      {/* Process Value IOField: Dummy_ClockPulse */}
      <div title={String((liveTags["Dummy_ClockPulse"] ?? liveTags["Dummy_ClockPulse"] ?? liveTags["clockMemByte"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '550px', top: '6px', width: '32px', height: '24px' }}>
        <span className="truncate">{String((liveTags["Dummy_ClockPulse"] ?? liveTags["Dummy_ClockPulse"] ?? liveTags["clockMemByte"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: Dummy_Coordination */}
      <div title={String((liveTags["Dummy_Coordination"] ?? liveTags["Dummy_Coordination"] ?? liveTags["areaPointer_coordination"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '590px', top: '6px', width: '32px', height: '24px' }}>
        <span className="truncate">{String((liveTags["Dummy_Coordination"] ?? liveTags["Dummy_Coordination"] ?? liveTags["areaPointer_coordination"] ?? '0.00'))}</span>
      </div>
      {/* Siemens Faceplate Modular Container: RF1060R_PMLOGON */}
      {(() => { const _raw = (liveTags["RF1060R_PMLOGON"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{1}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{1}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST02 Station Actuator #1"; return (
      <div title={"ST02 Station Actuator #1"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '594px', top: '35px', width: '34px', height: '22px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[9px] font-bold text-[#027AAC] truncate">ST02 Station Actuator #1</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: DeviceDiag_Summary */}
      {(() => { const _raw = (liveTags["DeviceDiag_Summary"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{1}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{1}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST02 Station Actuator #1"; return (
      <div title={"ST02 Station Actuator #1"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '669px', top: '35px', width: '32px', height: '22px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[9px] font-bold text-[#027AAC] truncate">ST02 Station Actuator #1</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: HMI_No */}
      {(() => { const _raw = (liveTags["HMI_No"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{1}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{1}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST02 Station Actuator #1"; return (
      <div title={"ST02 Station Actuator #1"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '544px', top: '35px', width: '28px', height: '25px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[9px] font-bold text-[#027AAC] truncate">ST02 Station Actuator #1</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: PLC_Checksum */}
      {(() => { const _raw = (liveTags["PLC_Checksum"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{1}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{1}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST02 Station Actuator #1"; return (
      <div title={"ST02 Station Actuator #1"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '630px', top: '35px', width: '28px', height: '22px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[9px] font-bold text-[#027AAC] truncate">ST02 Station Actuator #1</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
      </div>
      ); })()}
      {/* Siemens Faceplate Modular Container: SMC_Diag */}
      {(() => { const _raw = (liveTags["SMC_Diag"] ?? liveTags["GlobalSensor_PrDPHmiInterface_HmiInterface{1}"] ?? liveTags["GlobalRobotHmiInterface_InterfaceHmi{1}"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "ST02 Station Actuator #1"; return (
      <div title={"ST02 Station Actuator #1"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '574px', top: '35px', width: '18px', height: '21px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[9px] font-bold text-[#027AAC] truncate">ST02 Station Actuator #1</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
      </div>
      ); })()}
      {/* Siemens Graphic View: auto_Blocked */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '184px', top: '4px', width: '14px', height: '14px' }}>
        <img src="/tia_graphics/SICAR_Blocked-Orange-14x14_1.png" alt="auto_Blocked" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Siemens Graphic View: start_Blocked */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '93px', top: '4px', width: '14px', height: '14px' }}>
        <img src="/tia_graphics/SICAR_Blocked-Orange-14x14_1.png" alt="start_Blocked" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Siemens Graphic View: manual_Blocked */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '275px', top: '4px', width: '14px', height: '14px' }}>
        <img src="/tia_graphics/SICAR_Blocked-Orange-14x14_1.png" alt="manual_Blocked" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Vertical Bus Line: Linie_1 */}
      <div className="absolute border-l-2 border-[#838C5F]/70 z-10 pointer-events-none" style={{ left: '91px', top: '1px', height: '60px' }} />
      {/* Vertical Bus Line: Linie_2 */}
      <div className="absolute border-l-2 border-[#838C5F]/70 z-10 pointer-events-none" style={{ left: '182px', top: '1px', height: '60px' }} />
      {/* Vertical Bus Line: Linie_3 */}
      <div className="absolute border-l-2 border-[#838C5F]/70 z-10 pointer-events-none" style={{ left: '273px', top: '1px', height: '60px' }} />
      {/* Vertical Bus Line: Linie_Right */}
      <div className="absolute border-l-2 border-[#838C5F]/70 z-10 pointer-events-none" style={{ left: '1275px', top: '1px', height: '60px' }} />
      {/* Vertical Bus Line: Linie_4 */}
      <div className="absolute border-l-2 border-[#838C5F]/70 z-10 pointer-events-none" style={{ left: '364px', top: '1px', height: '60px' }} />
      {/* Vertical Bus Line: Linie_5 */}
      <div className="absolute border-l-2 border-[#838C5F]/70 z-10 pointer-events-none" style={{ left: '539px', top: '1px', height: '60px' }} />
      {/* Vertical Bus Line: Linie_6 */}
      <div className="absolute border-l-2 border-[#838C5F]/70 z-10 pointer-events-none" style={{ left: '1093px', top: '1px', height: '60px' }} />
      {/* Vertical Bus Line: Linie_7 */}
      <div className="absolute border-l-2 border-[#838C5F]/70 z-10 pointer-events-none" style={{ left: '1184px', top: '1px', height: '60px' }} />
      {/* Live OPC UA Status Badge */}
      <div className="absolute bottom-1 right-2 z-30 px-2 py-0.5 rounded bg-slate-900/80 text-emerald-300 text-[10px] font-mono border border-emerald-500/40 flex items-center gap-2">
        <span>OPC UA Live: {opcUaCount} tags</span>
        <span className="text-cyan-300">| RDF Tags: GlobalInterfaceglobalHmi={String(liveTags['GlobalInterfaceglobalHmi'] ?? '-')}, GlobalData_Silencers={String(liveTags['GlobalData_Silencers'] ?? '-')}, interfaceHmi={String(liveTags['interfaceHmi'] ?? '-')}, interfaceHmipushButtonBitCoded={String(liveTags['interfaceHmipushButtonBitCoded'] ?? '-')}, OPMode_OnOff_Selected={String(liveTags['OPMode_OnOff_Selected'] ?? '-')}, HMI_No={String(liveTags['HMI_No'] ?? '-')}</span>
      </div>
    </div>
  );
}

export default Screen_02HeaderComponent;
