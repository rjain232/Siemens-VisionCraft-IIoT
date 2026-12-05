import React, { useState, useEffect, useRef } from 'react';

function SYSTEMDIAGNOSTICDEVICEVIEWComponent({ apiBaseUrl = '', wsBaseUrl = '', onNavigate = null } = {}) {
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
      ws.send(JSON.stringify({ type: 'SUBSCRIBE_OPCUA_TAGS', screen: "SYSTEM_DIAGNOSTIC_DEVICE-VIEW", tags: [] }));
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
    <div className="relative bg-[#CED3D7] text-[#262221] font-sans border border-[#9CAFB7] shadow-2xl overflow-hidden select-none" style={{ width: '1320px', height: '709px', minHeight: '709px' }}>
      {/* Siemens TIA Portal Engineering Background */}
      <div className="absolute inset-0 bg-[#CED3D7]" />
      <div className="absolute inset-0 bg-[radial-gradient(#9CAFB7_1.2px,transparent_1.2px)] bg-[size:16px_16px] opacity-70 pointer-events-none" />

      {/* Siemens System Diagnostic View: 系统诊断控制_1 */}
      <div className="absolute bg-[#DEDFE1] border-2 border-[#9CAFB7] rounded-sm shadow-md flex flex-col p-2 overflow-hidden z-20" style={{ left: '0px', top: '66px', width: '1280px', height: '603px' }}>
        <span className="font-bold text-xs text-[#027AAC] mb-1">PROFINET System Hardware Topology</span>
        <div className="flex-1 bg-white rounded border border-[#C3C3C3] p-2 font-mono text-[10px] text-slate-700">
          <p className="text-[#027AAC] font-bold">PROFINET IP Base: {String(liveTags['Global_Dev_Line_ComstatusHMI_IP_Addres'] ?? '192.168.39.')}</p>
          <p className="text-slate-700 mt-1">Device Com OK (Live): {(() => { const v = liveTags['Global_Dev_Line_ComstatusHMI_Device_Com_OK']; if (!v) return 'Waiting for OPC UA...'; if (Array.isArray(v)) return `${v.filter(Boolean).length} / ${v.length} devices OK`; const s = String(v); const okCount = (s.match(/\btrue\b/g) || []).length; return `${okCount} devices OK (sample: ${s.slice(0, 48)})`; })()}</p>
        </div>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '390px', top: '2px', width: '510px', height: '57px' }}>
        <span className="truncate">SYSTEM DIAGNOSTIC DEVICE-VIEW</span>
      </div>
      {/* Action Button: SysDiag_Legend */}
      <button onClick={() => window.openSiemensLegendPopup && window.openSiemensLegendPopup()} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '1185px', top: '2px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Legend</span>
      </button>
      {/* Top Header Divider Line */}
      <div className="absolute border-t-2 border-[#9CAFB7] z-10" style={{ left: '0px', top: '64px', width: '100%' }} />
      {/* Live OPC UA Status Badge */}
      <div className="absolute bottom-1 right-2 z-30 px-2 py-0.5 rounded bg-slate-900/80 text-emerald-300 text-[10px] font-mono border border-emerald-500/40 flex items-center gap-2">
        <span>OPC UA Live: {opcUaCount} tags</span>
      </div>
    </div>
  );
}

export default SYSTEMDIAGNOSTICDEVICEVIEWComponent;
