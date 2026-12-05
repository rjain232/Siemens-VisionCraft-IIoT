import React, { useState, useEffect, useRef } from 'react';

function MarriageMB190MB190R02Component({ apiBaseUrl = '', wsBaseUrl = '', onNavigate = null } = {}) {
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
      ws.send(JSON.stringify({ type: 'SUBSCRIBE_OPCUA_TAGS', screen: "Marriage_MB190_MB190R02", tags: [] }));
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
    <div className="relative bg-[#CED3D7] text-[#262221] font-sans border border-[#9CAFB7] shadow-2xl overflow-hidden select-none" style={{ width: '1293px', height: '710px', minHeight: '710px' }}>
      {/* Siemens TIA Portal Engineering Background */}
      <div className="absolute inset-0 bg-[#CED3D7]" />
      <div className="absolute inset-0 bg-[radial-gradient(#9CAFB7_1.2px,transparent_1.2px)] bg-[size:16px_16px] opacity-70 pointer-events-none" />

      {/* Group Container Rectangle: Rectangle_2 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '357px', top: '109px', width: '278px', height: '479px' }} />
      {/* Header Label: Casella di testo_26 */}
      <div className="absolute bg-transparent text-[#262221] font-bold text-sm flex items-center justify-center px-1.5 z-20" style={{ left: '23px', top: '6px', width: '1230px', height: '53px' }}>
        <span className="truncate">Casella di testo 26</span>
      </div>
      {/* Group Container Rectangle: Rectangle_3 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '20px', top: '591px', width: '615px', height: '79px' }} />
      {/* Siemens Faceplate Modular Container: 面板容器_1 */}
      {(() => { const _raw = (liveTags["面板容器_1"]); let _fp = _raw; if (typeof _raw === 'string' && _raw.startsWith('{')) { try { _fp = JSON.parse(_raw); } catch(_) { const sm = _raw.match(/"state":(\d+)/); const am = _raw.match(/"alarm":(\d+)/); if (sm) _fp = { state: Number(sm[1]), alarm: am ? Number(am[1]) : 0, movement: 0 }; } } const _hasLive = _fp !== undefined && _fp !== null; const _isAlarm = _fp && typeof _fp === 'object' && _fp.alarm > 0; const _isMoving = _fp && typeof _fp === 'object' && _fp.movement > 0; const _dotCls = _isAlarm ? 'bg-red-500 shadow-[0_0_6px_#ef4444]' : (_isMoving ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-[#00E600] shadow-[0_0_6px_#00E600]'); const _fpText = (_fp && typeof _fp === 'object' && 'state' in _fp) ? (_isAlarm ? 'ALARM' : (_isMoving ? 'ACTIVE' : 'OK')) : "Primary Drive Unit (M1)"; return (
      <div title={"Primary Drive Unit (M1)"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '131px', top: '107px', width: '220px', height: '219px' }}>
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
      <div title={"Work Clamping Cylinder (Y1)"} className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '131px', top: '370px', width: '220px', height: '219px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Work Clamping Cylinder (Y1)</span>
          <span className={`w-1.5 h-1.5 rounded-full ${_dotCls} shrink-0 ml-0.5`}></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">{_fpText}</span>
        </div>
      </div>
      ); })()}
      {/* Action Button: Fusszeile_Button_ManualOPMode1_3 */}
      <button onClick={() => window.togglePlcManualMode && window.togglePlcManualMode('Fusszeile_Button_ManualOPMode1_3')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-sm rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '648px', top: '591px', width: '605px', height: '79px' }}>
        <span className="truncate w-full text-center">Manual OP 3</span>
      </button>
      {/* Group Container Rectangle: Rectangle_5 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '648px', top: '67px', width: '605px', height: '40px' }} />
      {/* Group Container Rectangle: Rectangle_4 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '22px', top: '67px', width: '327px', height: '40px' }} />
      {/* Group Container Rectangle: Rectangle_1 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '23px', top: '329px', width: '327px', height: '40px' }} />
      {/* Action Button: Button_15 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_15')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-sm rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '237px', top: '598px', width: '180px', height: '66px' }}>
        <span className="truncate w-full text-center">15</span>
      </button>
      {/* Action Button: Button_14 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_14')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-sm rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '22px', top: '598px', width: '180px', height: '66px' }}>
        <span className="truncate w-full text-center">14</span>
      </button>
      {/* Action Button: Button_20 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_20')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-sm rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '453px', top: '598px', width: '180px', height: '66px' }}>
        <span className="truncate w-full text-center">20</span>
      </button>
      {/* Group Container Rectangle: Rectangle_6 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '357px', top: '67px', width: '278px', height: '40px' }} />
      {/* Diagnostic Row: Text_16 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '419px', top: '211px', width: '207px', height: '53px' }}>
        <span className="truncate font-sans">Text 16</span>
      </div>
      {/* Diagnostic Row: Text_17 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '419px', top: '317px', width: '174px', height: '53px' }}>
        <span className="truncate font-sans">Text 17</span>
      </div>
      {/* Diagnostic Row: Text_15 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '419px', top: '158px', width: '158px', height: '53px' }}>
        <span className="truncate font-sans">Text 15</span>
      </div>
      {/* Action Button: Fusszeile_Button_ManualOPMode1_1 */}
      <button onClick={() => window.togglePlcManualMode && window.togglePlcManualMode('Fusszeile_Button_ManualOPMode1_1')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '648px', top: '109px', width: '235px', height: '33px' }}>
        <span className="truncate w-full text-center">Manual OP 1</span>
      </button>
      {/* Action Button: Fusszeile_Button_ManualOPMode1_2 */}
      <button onClick={() => window.togglePlcManualMode && window.togglePlcManualMode('Fusszeile_Button_ManualOPMode1_2')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '895px', top: '109px', width: '235px', height: '33px' }}>
        <span className="truncate w-full text-center">Manual OP 2</span>
      </button>
      {/* Diagnostic Row: Text_2 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '419px', top: '108px', width: '124px', height: '53px' }}>
        <span className="truncate font-sans">Text 2</span>
      </div>
      {/* Diagnostic Row: Text_1 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '419px', top: '264px', width: '124px', height: '53px' }}>
        <span className="truncate font-sans">Text 1</span>
      </div>
      {/* Diagnostic Row: Text_3 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '419px', top: '369px', width: '124px', height: '53px' }}>
        <span className="truncate font-sans">Text 3</span>
      </div>
      {/* Diagnostic Row: Text_4 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '419px', top: '422px', width: '124px', height: '53px' }}>
        <span className="truncate font-sans">Text 4</span>
      </div>
      {/* Diagnostic Row: Text_5 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '419px', top: '474px', width: '124px', height: '53px' }}>
        <span className="truncate font-sans">Text 5</span>
      </div>
      {/* Diagnostic Row: Text_6 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '419px', top: '531px', width: '124px', height: '53px' }}>
        <span className="truncate font-sans">Text 6</span>
      </div>
      {/* Diagnostic Row: Text_7 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '60px', top: '75px', width: '251px', height: '23px' }}>
        <span className="truncate font-sans">Text 7</span>
      </div>
      {/* Diagnostic Row: Text_8 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '61px', top: '337px', width: '251px', height: '23px' }}>
        <span className="truncate font-sans">Text 8</span>
      </div>
      {/* Diagnostic Row: Text_9 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '799px', top: '75px', width: '249px', height: '23px' }}>
        <span className="truncate font-sans">Text 9</span>
      </div>
      {/* Diagnostic Row: Text_10 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '398px', top: '75px', width: '195px', height: '28px' }}>
        <span className="truncate font-sans">Text 10</span>
      </div>
      {/* Diagnostic Row: Title_OPOverview_ScreenOverview_X390_Y2_2 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '648px', top: '146px', width: '113px', height: '36px' }}>
        <span className="truncate font-sans">Title OPOverview ScreenOverview X390 Y2 2</span>
      </div>
      {/* Diagnostic Row: Title_OPOverview_ScreenOverview_X390_Y2_3 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '895px', top: '146px', width: '113px', height: '36px' }}>
        <span className="truncate font-sans">Title OPOverview ScreenOverview X390 Y2 3</span>
      </div>
      {/* Process Value IOField: IO field_1 */}
      <div title={String((liveTags["IO field_1"] ?? liveTags["IO field_1"] ?? undefined ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '648px', top: '187px', width: '113px', height: '36px' }}>
        <span className="truncate">{String((liveTags["IO field_1"] ?? liveTags["IO field_1"] ?? undefined ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO field_20 */}
      <div title={String((liveTags["IO field_20"] ?? liveTags["IO field_20"] ?? undefined ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '895px', top: '187px', width: '113px', height: '36px' }}>
        <span className="truncate">{String((liveTags["IO field_20"] ?? liveTags["IO field_20"] ?? undefined ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO field_2 */}
      <div title={String((liveTags["IO field_2"] ?? liveTags["IO field_2"] ?? undefined ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '648px', top: '227px', width: '113px', height: '36px' }}>
        <span className="truncate">{String((liveTags["IO field_2"] ?? liveTags["IO field_2"] ?? undefined ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO field_3 */}
      <div title={String((liveTags["IO field_3"] ?? liveTags["IO field_3"] ?? undefined ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '895px', top: '227px', width: '113px', height: '36px' }}>
        <span className="truncate">{String((liveTags["IO field_3"] ?? liveTags["IO field_3"] ?? undefined ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO field_4 */}
      <div title={String((liveTags["IO field_4"] ?? liveTags["IO field_4"] ?? undefined ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '648px', top: '268px', width: '113px', height: '36px' }}>
        <span className="truncate">{String((liveTags["IO field_4"] ?? liveTags["IO field_4"] ?? undefined ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO field_5 */}
      <div title={String((liveTags["IO field_5"] ?? liveTags["IO field_5"] ?? undefined ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '895px', top: '268px', width: '113px', height: '36px' }}>
        <span className="truncate">{String((liveTags["IO field_5"] ?? liveTags["IO field_5"] ?? undefined ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO field_6 */}
      <div title={String((liveTags["IO field_6"] ?? liveTags["IO field_6"] ?? undefined ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '648px', top: '308px', width: '113px', height: '36px' }}>
        <span className="truncate">{String((liveTags["IO field_6"] ?? liveTags["IO field_6"] ?? undefined ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO field_7 */}
      <div title={String((liveTags["IO field_7"] ?? liveTags["IO field_7"] ?? undefined ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '895px', top: '308px', width: '113px', height: '36px' }}>
        <span className="truncate">{String((liveTags["IO field_7"] ?? liveTags["IO field_7"] ?? undefined ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO field_8 */}
      <div title={String((liveTags["IO field_8"] ?? liveTags["IO field_8"] ?? undefined ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '648px', top: '349px', width: '113px', height: '36px' }}>
        <span className="truncate">{String((liveTags["IO field_8"] ?? liveTags["IO field_8"] ?? undefined ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO field_9 */}
      <div title={String((liveTags["IO field_9"] ?? liveTags["IO field_9"] ?? undefined ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '895px', top: '349px', width: '113px', height: '36px' }}>
        <span className="truncate">{String((liveTags["IO field_9"] ?? liveTags["IO field_9"] ?? undefined ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO field_10 */}
      <div title={String((liveTags["IO field_10"] ?? liveTags["IO field_10"] ?? undefined ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '648px', top: '389px', width: '113px', height: '36px' }}>
        <span className="truncate">{String((liveTags["IO field_10"] ?? liveTags["IO field_10"] ?? undefined ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO field_11 */}
      <div title={String((liveTags["IO field_11"] ?? liveTags["IO field_11"] ?? undefined ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '895px', top: '389px', width: '113px', height: '36px' }}>
        <span className="truncate">{String((liveTags["IO field_11"] ?? liveTags["IO field_11"] ?? undefined ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO field_12 */}
      <div title={String((liveTags["IO field_12"] ?? liveTags["IO field_12"] ?? undefined ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '648px', top: '430px', width: '113px', height: '36px' }}>
        <span className="truncate">{String((liveTags["IO field_12"] ?? liveTags["IO field_12"] ?? undefined ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO field_13 */}
      <div title={String((liveTags["IO field_13"] ?? liveTags["IO field_13"] ?? undefined ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '895px', top: '430px', width: '113px', height: '36px' }}>
        <span className="truncate">{String((liveTags["IO field_13"] ?? liveTags["IO field_13"] ?? undefined ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO field_14 */}
      <div title={String((liveTags["IO field_14"] ?? liveTags["IO field_14"] ?? undefined ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '648px', top: '470px', width: '113px', height: '36px' }}>
        <span className="truncate">{String((liveTags["IO field_14"] ?? liveTags["IO field_14"] ?? undefined ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO field_15 */}
      <div title={String((liveTags["IO field_15"] ?? liveTags["IO field_15"] ?? undefined ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '895px', top: '470px', width: '113px', height: '36px' }}>
        <span className="truncate">{String((liveTags["IO field_15"] ?? liveTags["IO field_15"] ?? undefined ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO field_16 */}
      <div title={String((liveTags["IO field_16"] ?? liveTags["IO field_16"] ?? undefined ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '648px', top: '511px', width: '113px', height: '36px' }}>
        <span className="truncate">{String((liveTags["IO field_16"] ?? liveTags["IO field_16"] ?? undefined ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO field_17 */}
      <div title={String((liveTags["IO field_17"] ?? liveTags["IO field_17"] ?? undefined ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '895px', top: '511px', width: '113px', height: '36px' }}>
        <span className="truncate">{String((liveTags["IO field_17"] ?? liveTags["IO field_17"] ?? undefined ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO field_18 */}
      <div title={String((liveTags["IO field_18"] ?? liveTags["IO field_18"] ?? undefined ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '648px', top: '552px', width: '113px', height: '36px' }}>
        <span className="truncate">{String((liveTags["IO field_18"] ?? liveTags["IO field_18"] ?? undefined ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO field_19 */}
      <div title={String((liveTags["IO field_19"] ?? liveTags["IO field_19"] ?? undefined ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '895px', top: '552px', width: '113px', height: '36px' }}>
        <span className="truncate">{String((liveTags["IO field_19"] ?? liveTags["IO field_19"] ?? undefined ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Title_OPOverview_ScreenOverview_X390_Y2_4 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '772px', top: '146px', width: '111px', height: '36px' }}>
        <span className="truncate font-sans">Title OPOverview ScreenOverview X390 Y2 4</span>
      </div>
      {/* Diagnostic Row: Title_OPOverview_ScreenOverview_X390_Y2_1 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1019px', top: '146px', width: '111px', height: '36px' }}>
        <span className="truncate font-sans">Title OPOverview ScreenOverview X390 Y2 1</span>
      </div>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_1 */}
      <select value={liveTags["Symbolic IO field_1"] !== undefined ? String(liveTags["Symbolic IO field_1"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('Symbolic IO field_1', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '772px', top: '187px', width: '111px', height: '36px' }}>
        {(liveTags["Symbolic IO field_1"]) !== undefined && <option value={String(liveTags["Symbolic IO field_1"])}>{String(liveTags["Symbolic IO field_1"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_18 */}
      <select value={liveTags["Symbolic IO field_18"] !== undefined ? String(liveTags["Symbolic IO field_18"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('Symbolic IO field_18', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '1019px', top: '187px', width: '111px', height: '36px' }}>
        {(liveTags["Symbolic IO field_18"]) !== undefined && <option value={String(liveTags["Symbolic IO field_18"])}>{String(liveTags["Symbolic IO field_18"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_2 */}
      <select value={liveTags["Symbolic IO field_2"] !== undefined ? String(liveTags["Symbolic IO field_2"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('Symbolic IO field_2', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '772px', top: '227px', width: '111px', height: '36px' }}>
        {(liveTags["Symbolic IO field_2"]) !== undefined && <option value={String(liveTags["Symbolic IO field_2"])}>{String(liveTags["Symbolic IO field_2"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_3 */}
      <select value={liveTags["Symbolic IO field_3"] !== undefined ? String(liveTags["Symbolic IO field_3"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('Symbolic IO field_3', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '1019px', top: '227px', width: '111px', height: '36px' }}>
        {(liveTags["Symbolic IO field_3"]) !== undefined && <option value={String(liveTags["Symbolic IO field_3"])}>{String(liveTags["Symbolic IO field_3"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_4 */}
      <select value={liveTags["Symbolic IO field_4"] !== undefined ? String(liveTags["Symbolic IO field_4"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('Symbolic IO field_4', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '772px', top: '268px', width: '111px', height: '36px' }}>
        {(liveTags["Symbolic IO field_4"]) !== undefined && <option value={String(liveTags["Symbolic IO field_4"])}>{String(liveTags["Symbolic IO field_4"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_5 */}
      <select value={liveTags["Symbolic IO field_5"] !== undefined ? String(liveTags["Symbolic IO field_5"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('Symbolic IO field_5', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '1019px', top: '268px', width: '111px', height: '36px' }}>
        {(liveTags["Symbolic IO field_5"]) !== undefined && <option value={String(liveTags["Symbolic IO field_5"])}>{String(liveTags["Symbolic IO field_5"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_6 */}
      <select value={liveTags["Symbolic IO field_6"] !== undefined ? String(liveTags["Symbolic IO field_6"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('Symbolic IO field_6', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '772px', top: '308px', width: '111px', height: '36px' }}>
        {(liveTags["Symbolic IO field_6"]) !== undefined && <option value={String(liveTags["Symbolic IO field_6"])}>{String(liveTags["Symbolic IO field_6"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_7 */}
      <select value={liveTags["Symbolic IO field_7"] !== undefined ? String(liveTags["Symbolic IO field_7"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('Symbolic IO field_7', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '1019px', top: '308px', width: '111px', height: '36px' }}>
        {(liveTags["Symbolic IO field_7"]) !== undefined && <option value={String(liveTags["Symbolic IO field_7"])}>{String(liveTags["Symbolic IO field_7"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_8 */}
      <select value={liveTags["Symbolic IO field_8"] !== undefined ? String(liveTags["Symbolic IO field_8"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('Symbolic IO field_8', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '772px', top: '349px', width: '111px', height: '36px' }}>
        {(liveTags["Symbolic IO field_8"]) !== undefined && <option value={String(liveTags["Symbolic IO field_8"])}>{String(liveTags["Symbolic IO field_8"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_9 */}
      <select value={liveTags["Symbolic IO field_9"] !== undefined ? String(liveTags["Symbolic IO field_9"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('Symbolic IO field_9', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '1019px', top: '349px', width: '111px', height: '36px' }}>
        {(liveTags["Symbolic IO field_9"]) !== undefined && <option value={String(liveTags["Symbolic IO field_9"])}>{String(liveTags["Symbolic IO field_9"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_10 */}
      <select value={liveTags["Symbolic IO field_10"] !== undefined ? String(liveTags["Symbolic IO field_10"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('Symbolic IO field_10', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '772px', top: '389px', width: '111px', height: '36px' }}>
        {(liveTags["Symbolic IO field_10"]) !== undefined && <option value={String(liveTags["Symbolic IO field_10"])}>{String(liveTags["Symbolic IO field_10"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_11 */}
      <select value={liveTags["Symbolic IO field_11"] !== undefined ? String(liveTags["Symbolic IO field_11"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('Symbolic IO field_11', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '1019px', top: '389px', width: '111px', height: '36px' }}>
        {(liveTags["Symbolic IO field_11"]) !== undefined && <option value={String(liveTags["Symbolic IO field_11"])}>{String(liveTags["Symbolic IO field_11"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_12 */}
      <select value={liveTags["Symbolic IO field_12"] !== undefined ? String(liveTags["Symbolic IO field_12"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('Symbolic IO field_12', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '772px', top: '430px', width: '111px', height: '36px' }}>
        {(liveTags["Symbolic IO field_12"]) !== undefined && <option value={String(liveTags["Symbolic IO field_12"])}>{String(liveTags["Symbolic IO field_12"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_13 */}
      <select value={liveTags["Symbolic IO field_13"] !== undefined ? String(liveTags["Symbolic IO field_13"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('Symbolic IO field_13', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '1019px', top: '430px', width: '111px', height: '36px' }}>
        {(liveTags["Symbolic IO field_13"]) !== undefined && <option value={String(liveTags["Symbolic IO field_13"])}>{String(liveTags["Symbolic IO field_13"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_14 */}
      <select value={liveTags["Symbolic IO field_14"] !== undefined ? String(liveTags["Symbolic IO field_14"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('Symbolic IO field_14', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '772px', top: '470px', width: '111px', height: '36px' }}>
        {(liveTags["Symbolic IO field_14"]) !== undefined && <option value={String(liveTags["Symbolic IO field_14"])}>{String(liveTags["Symbolic IO field_14"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_15 */}
      <select value={liveTags["Symbolic IO field_15"] !== undefined ? String(liveTags["Symbolic IO field_15"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('Symbolic IO field_15', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '1019px', top: '470px', width: '111px', height: '36px' }}>
        {(liveTags["Symbolic IO field_15"]) !== undefined && <option value={String(liveTags["Symbolic IO field_15"])}>{String(liveTags["Symbolic IO field_15"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_16 */}
      <select value={liveTags["Symbolic IO field_16"] !== undefined ? String(liveTags["Symbolic IO field_16"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('Symbolic IO field_16', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '772px', top: '511px', width: '111px', height: '36px' }}>
        {(liveTags["Symbolic IO field_16"]) !== undefined && <option value={String(liveTags["Symbolic IO field_16"])}>{String(liveTags["Symbolic IO field_16"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_17 */}
      <select value={liveTags["Symbolic IO field_17"] !== undefined ? String(liveTags["Symbolic IO field_17"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('Symbolic IO field_17', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '1019px', top: '511px', width: '111px', height: '36px' }}>
        {(liveTags["Symbolic IO field_17"]) !== undefined && <option value={String(liveTags["Symbolic IO field_17"])}>{String(liveTags["Symbolic IO field_17"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_19 */}
      <select value={liveTags["Symbolic IO field_19"] !== undefined ? String(liveTags["Symbolic IO field_19"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('Symbolic IO field_19', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '772px', top: '552px', width: '111px', height: '36px' }}>
        {(liveTags["Symbolic IO field_19"]) !== undefined && <option value={String(liveTags["Symbolic IO field_19"])}>{String(liveTags["Symbolic IO field_19"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_20 */}
      <select value={liveTags["Symbolic IO field_20"] !== undefined ? String(liveTags["Symbolic IO field_20"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('Symbolic IO field_20', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '1019px', top: '552px', width: '111px', height: '36px' }}>
        {(liveTags["Symbolic IO field_20"]) !== undefined && <option value={String(liveTags["Symbolic IO field_20"])}>{String(liveTags["Symbolic IO field_20"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_21 */}
      <select value={liveTags["Symbolic IO field_21"] !== undefined ? String(liveTags["Symbolic IO field_21"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('Symbolic IO field_21', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '1142px', top: '187px', width: '111px', height: '36px' }}>
        {(liveTags["Symbolic IO field_21"]) !== undefined && <option value={String(liveTags["Symbolic IO field_21"])}>{String(liveTags["Symbolic IO field_21"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_22 */}
      <select value={liveTags["Symbolic IO field_22"] !== undefined ? String(liveTags["Symbolic IO field_22"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('Symbolic IO field_22', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '1142px', top: '227px', width: '111px', height: '36px' }}>
        {(liveTags["Symbolic IO field_22"]) !== undefined && <option value={String(liveTags["Symbolic IO field_22"])}>{String(liveTags["Symbolic IO field_22"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_23 */}
      <select value={liveTags["Symbolic IO field_23"] !== undefined ? String(liveTags["Symbolic IO field_23"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('Symbolic IO field_23', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '1142px', top: '268px', width: '111px', height: '36px' }}>
        {(liveTags["Symbolic IO field_23"]) !== undefined && <option value={String(liveTags["Symbolic IO field_23"])}>{String(liveTags["Symbolic IO field_23"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_24 */}
      <select value={liveTags["Symbolic IO field_24"] !== undefined ? String(liveTags["Symbolic IO field_24"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('Symbolic IO field_24', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '1142px', top: '308px', width: '111px', height: '36px' }}>
        {(liveTags["Symbolic IO field_24"]) !== undefined && <option value={String(liveTags["Symbolic IO field_24"])}>{String(liveTags["Symbolic IO field_24"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_25 */}
      <select value={liveTags["Symbolic IO field_25"] !== undefined ? String(liveTags["Symbolic IO field_25"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('Symbolic IO field_25', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '1142px', top: '349px', width: '111px', height: '36px' }}>
        {(liveTags["Symbolic IO field_25"]) !== undefined && <option value={String(liveTags["Symbolic IO field_25"])}>{String(liveTags["Symbolic IO field_25"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_26 */}
      <select value={liveTags["Symbolic IO field_26"] !== undefined ? String(liveTags["Symbolic IO field_26"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('Symbolic IO field_26', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '1142px', top: '389px', width: '111px', height: '36px' }}>
        {(liveTags["Symbolic IO field_26"]) !== undefined && <option value={String(liveTags["Symbolic IO field_26"])}>{String(liveTags["Symbolic IO field_26"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_27 */}
      <select value={liveTags["Symbolic IO field_27"] !== undefined ? String(liveTags["Symbolic IO field_27"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('Symbolic IO field_27', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '1142px', top: '430px', width: '111px', height: '36px' }}>
        {(liveTags["Symbolic IO field_27"]) !== undefined && <option value={String(liveTags["Symbolic IO field_27"])}>{String(liveTags["Symbolic IO field_27"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_28 */}
      <select value={liveTags["Symbolic IO field_28"] !== undefined ? String(liveTags["Symbolic IO field_28"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('Symbolic IO field_28', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '1142px', top: '470px', width: '111px', height: '36px' }}>
        {(liveTags["Symbolic IO field_28"]) !== undefined && <option value={String(liveTags["Symbolic IO field_28"])}>{String(liveTags["Symbolic IO field_28"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_29 */}
      <select value={liveTags["Symbolic IO field_29"] !== undefined ? String(liveTags["Symbolic IO field_29"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('Symbolic IO field_29', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '1142px', top: '511px', width: '111px', height: '36px' }}>
        {(liveTags["Symbolic IO field_29"]) !== undefined && <option value={String(liveTags["Symbolic IO field_29"])}>{String(liveTags["Symbolic IO field_29"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_30 */}
      <select value={liveTags["Symbolic IO field_30"] !== undefined ? String(liveTags["Symbolic IO field_30"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('Symbolic IO field_30', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '1142px', top: '552px', width: '111px', height: '36px' }}>
        {(liveTags["Symbolic IO field_30"]) !== undefined && <option value={String(liveTags["Symbolic IO field_30"])}>{String(liveTags["Symbolic IO field_30"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Diagnostic Row: Title_OPOverview_ScreenOverview_X390_Y2_5 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1142px', top: '146px', width: '111px', height: '36px' }}>
        <span className="truncate font-sans">Title OPOverview ScreenOverview X390 Y2 5</span>
      </div>
      {/* Action Button: Fusszeile_Button_ManualOPMode1_4 */}
      <button onClick={() => window.togglePlcManualMode && window.togglePlcManualMode('Fusszeile_Button_ManualOPMode1_4')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '1142px', top: '109px', width: '111px', height: '33px' }}>
        <span className="truncate w-full text-center">Manual OP 4</span>
      </button>
      {/* Action Button: Button_26 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_26')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '22px', top: '110px', width: '108px', height: '23px' }}>
        <span className="truncate w-full text-center">26</span>
      </button>
      {/* Action Button: Button_3 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_3')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '23px', top: '372px', width: '108px', height: '23px' }}>
        <span className="truncate w-full text-center">3</span>
      </button>
      {/* Action Button: Button_7 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_7')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '22px', top: '134px', width: '108px', height: '21px' }}>
        <span className="truncate w-full text-center">7</span>
      </button>
      {/* Action Button: Button_2 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_2')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '22px', top: '154px', width: '108px', height: '21px' }}>
        <span className="truncate w-full text-center">2</span>
      </button>
      {/* Action Button: Button_1 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_1')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '22px', top: '175px', width: '108px', height: '21px' }}>
        <span className="truncate w-full text-center">1</span>
      </button>
      {/* Action Button: Button_4 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_4')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '22px', top: '194px', width: '108px', height: '21px' }}>
        <span className="truncate w-full text-center">4</span>
      </button>
      {/* Action Button: Button_6 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_6')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '22px', top: '234px', width: '108px', height: '21px' }}>
        <span className="truncate w-full text-center">6</span>
      </button>
      {/* Action Button: Button_8 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_8')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '22px', top: '256px', width: '108px', height: '21px' }}>
        <span className="truncate w-full text-center">8</span>
      </button>
      {/* Action Button: Button_9 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_9')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '22px', top: '277px', width: '108px', height: '21px' }}>
        <span className="truncate w-full text-center">9</span>
      </button>
      {/* Action Button: Button_24 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_24')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '22px', top: '215px', width: '108px', height: '21px' }}>
        <span className="truncate w-full text-center">24</span>
      </button>
      {/* Action Button: Button_31 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_31')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '22px', top: '299px', width: '108px', height: '21px' }}>
        <span className="truncate w-full text-center">31</span>
      </button>
      {/* Action Button: Button_5 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_5')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '23px', top: '396px', width: '108px', height: '21px' }}>
        <span className="truncate w-full text-center">5</span>
      </button>
      {/* Action Button: Button_10 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_10')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '23px', top: '416px', width: '108px', height: '21px' }}>
        <span className="truncate w-full text-center">10</span>
      </button>
      {/* Action Button: Button_11 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_11')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '23px', top: '437px', width: '108px', height: '21px' }}>
        <span className="truncate w-full text-center">11</span>
      </button>
      {/* Action Button: Button_12 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_12')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '23px', top: '456px', width: '108px', height: '21px' }}>
        <span className="truncate w-full text-center">12</span>
      </button>
      {/* Action Button: Button_13 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_13')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '23px', top: '496px', width: '108px', height: '21px' }}>
        <span className="truncate w-full text-center">13</span>
      </button>
      {/* Action Button: Button_16 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_16')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '23px', top: '518px', width: '108px', height: '21px' }}>
        <span className="truncate w-full text-center">16</span>
      </button>
      {/* Action Button: Button_17 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_17')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '23px', top: '539px', width: '108px', height: '21px' }}>
        <span className="truncate w-full text-center">17</span>
      </button>
      {/* Action Button: Button_18 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_18')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '23px', top: '477px', width: '108px', height: '21px' }}>
        <span className="truncate w-full text-center">18</span>
      </button>
      {/* Action Button: Button_19 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_19')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '23px', top: '561px', width: '108px', height: '21px' }}>
        <span className="truncate w-full text-center">19</span>
      </button>
      {/* Schematic Trace: Line_23 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '357px', top: '317px', width: '278px' }} />
      {/* Schematic Trace: Line_45 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '357px', top: '421px', width: '278px' }} />
      {/* Schematic Trace: Line_46 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '357px', top: '474px', width: '278px' }} />
      {/* Schematic Trace: Line_47 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '357px', top: '530px', width: '278px' }} />
      {/* Schematic Trace: Line_55 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '357px', top: '211px', width: '278px' }} />
      {/* Schematic Trace: Line_1 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '358px', top: '369px', width: '278px' }} />
      {/* Schematic Trace: Line_2 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '352px', top: '264px', width: '278px' }} />
      {/* Schematic Trace: Line_3 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '360px', top: '159px', width: '278px' }} />
      {/* Live OPC UA Status Badge */}
      <div className="absolute bottom-1 right-2 z-30 px-2 py-0.5 rounded bg-slate-900/80 text-emerald-300 text-[10px] font-mono border border-emerald-500/40 flex items-center gap-2">
        <span>OPC UA Live: {opcUaCount} tags</span>
      </div>
    </div>
  );
}

export default MarriageMB190MB190R02Component;
