import React, { useState, useEffect, useRef } from 'react';

function PopupVISIONOFFSETVALUESComponent({ apiBaseUrl = '', wsBaseUrl = '', onNavigate = null } = {}) {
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
      ws.send(JSON.stringify({ type: 'SUBSCRIBE_OPCUA_TAGS', screen: "Pop-up_VISION OFFSET VALUES", tags: ["GlobalRobotHmiInterface_InterfaceHmi{0}.plantIdentifier","GlobalRobotHmiInterface_Vision Offset HMI{0}.Output.X Offset in tenths of a mm","GlobalRobotHmiInterface_Vision Offset HMI{0}.Output.Y Offset in tenths of a mm","GlobalRobotHmiInterface_Vision Offset HMI{0}.Output.RX Offset in thousands of a degree","GlobalRobotHmiInterface_Vision Offset HMI{0}.Output.Z Offset in tenths of a mm","GlobalRobotHmiInterface_Vision Offset HMI{0}.Output.RZ Offset in thousands of a degree","GlobalRobotHmiInterface_Vision Offset HMI{0}.Output.RY Offset in thousands of a degree"] }));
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
    <div className="relative bg-[#CED3D7] text-[#262221] font-sans border border-[#9CAFB7] shadow-2xl overflow-hidden select-none" style={{ width: '434px', height: '675px', minHeight: '675px' }}>
      {/* Siemens TIA Portal Engineering Background */}
      <div className="absolute inset-0 bg-[#CED3D7]" />
      <div className="absolute inset-0 bg-[radial-gradient(#9CAFB7_1.2px,transparent_1.2px)] bg-[size:16px_16px] opacity-70 pointer-events-none" />

      {/* Group Container Rectangle: Background */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '-1px', top: '49px', width: '395px', height: '586px' }} />
      {/* Group Container Rectangle: 矩形_4 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '9px', top: '62px', width: '378px', height: '540px' }} />
      {/* Header Label: Text field Robot Status_5 */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-xs flex items-center justify-center px-1.5 z-20" style={{ left: '9px', top: '63px', width: '378px', height: '30px' }}>
        <span className="truncate">Text field Robot Status 5</span>
      </div>
      {/* Process Value IOField: FaultNo */}
      <div title={String((liveTags["FaultNo"] ?? liveTags["FaultNo"] ?? liveTags["GlobalRobotHmiInterface_Vision Offset HMI{0}.Output.X Offset in tenths of a mm"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '251px', top: '99px', width: '108px', height: '63px' }}>
        <span className="truncate">{String((liveTags["FaultNo"] ?? liveTags["FaultNo"] ?? liveTags["GlobalRobotHmiInterface_Vision Offset HMI{0}.Output.X Offset in tenths of a mm"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: FaultNo_1 */}
      <div title={String((liveTags["FaultNo_1"] ?? liveTags["FaultNo_1"] ?? liveTags["GlobalRobotHmiInterface_Vision Offset HMI{0}.Output.Y Offset in tenths of a mm"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '251px', top: '176px', width: '108px', height: '63px' }}>
        <span className="truncate">{String((liveTags["FaultNo_1"] ?? liveTags["FaultNo_1"] ?? liveTags["GlobalRobotHmiInterface_Vision Offset HMI{0}.Output.Y Offset in tenths of a mm"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: FaultNo_2 */}
      <div title={String((liveTags["FaultNo_2"] ?? liveTags["FaultNo_2"] ?? liveTags["GlobalRobotHmiInterface_Vision Offset HMI{0}.Output.RX Offset in thousands of a degree"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '250px', top: '331px', width: '108px', height: '63px' }}>
        <span className="truncate">{String((liveTags["FaultNo_2"] ?? liveTags["FaultNo_2"] ?? liveTags["GlobalRobotHmiInterface_Vision Offset HMI{0}.Output.RX Offset in thousands of a degree"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: FaultNo_3 */}
      <div title={String((liveTags["FaultNo_3"] ?? liveTags["FaultNo_3"] ?? liveTags["GlobalRobotHmiInterface_Vision Offset HMI{0}.Output.Z Offset in tenths of a mm"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '250px', top: '254px', width: '108px', height: '63px' }}>
        <span className="truncate">{String((liveTags["FaultNo_3"] ?? liveTags["FaultNo_3"] ?? liveTags["GlobalRobotHmiInterface_Vision Offset HMI{0}.Output.Z Offset in tenths of a mm"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: FaultNo_4 */}
      <div title={String((liveTags["FaultNo_4"] ?? liveTags["FaultNo_4"] ?? liveTags["GlobalRobotHmiInterface_Vision Offset HMI{0}.Output.RZ Offset in thousands of a degree"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '250px', top: '495px', width: '108px', height: '63px' }}>
        <span className="truncate">{String((liveTags["FaultNo_4"] ?? liveTags["FaultNo_4"] ?? liveTags["GlobalRobotHmiInterface_Vision Offset HMI{0}.Output.RZ Offset in thousands of a degree"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: FaultNo_5 */}
      <div title={String((liveTags["FaultNo_5"] ?? liveTags["FaultNo_5"] ?? liveTags["GlobalRobotHmiInterface_Vision Offset HMI{0}.Output.RY Offset in thousands of a degree"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '250px', top: '418px', width: '108px', height: '63px' }}>
        <span className="truncate">{String((liveTags["FaultNo_5"] ?? liveTags["FaultNo_5"] ?? liveTags["GlobalRobotHmiInterface_Vision Offset HMI{0}.Output.RY Offset in thousands of a degree"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Text field_8 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '20px', top: '117px', width: '223px', height: '29px' }}>
        <span className="truncate font-sans">Text field 8</span>
      </div>
      {/* Diagnostic Row: Text field_1 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '20px', top: '195px', width: '223px', height: '29px' }}>
        <span className="truncate font-sans">Text field 1</span>
      </div>
      {/* Diagnostic Row: Text field_2 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '19px', top: '350px', width: '223px', height: '29px' }}>
        <span className="truncate font-sans">Text field 2</span>
      </div>
      {/* Diagnostic Row: Text field_3 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '19px', top: '272px', width: '223px', height: '29px' }}>
        <span className="truncate font-sans">Text field 3</span>
      </div>
      {/* Diagnostic Row: Text field_4 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '19px', top: '514px', width: '223px', height: '29px' }}>
        <span className="truncate font-sans">Text field 4</span>
      </div>
      {/* Diagnostic Row: Text field_5 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '19px', top: '436px', width: '223px', height: '29px' }}>
        <span className="truncate font-sans">Text field 5</span>
      </div>
      {/* Action Button: Cancel Mode */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Cancel Mode')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[11px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '315px', top: '4px', width: '76px', height: '42px' }}>
        <span className="truncate w-full text-center">Cancel Mode</span>
      </button>
      {/* Live OPC UA Status Badge */}
      <div className="absolute bottom-1 right-2 z-30 px-2 py-0.5 rounded bg-slate-900/80 text-emerald-300 text-[10px] font-mono border border-emerald-500/40 flex items-center gap-2">
        <span>OPC UA Live: {opcUaCount} tags</span>
      </div>
    </div>
  );
}

export default PopupVISIONOFFSETVALUESComponent;
