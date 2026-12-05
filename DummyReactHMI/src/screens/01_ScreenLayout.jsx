import React, { useState, useEffect, useRef } from 'react';

function Screen_01ScreenLayoutComponent({ apiBaseUrl = '', wsBaseUrl = '', onNavigate = null } = {}) {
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
      ws.send(JSON.stringify({ type: 'SUBSCRIBE_OPCUA_TAGS', screen: "01_ScreenLayout", tags: [] }));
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
    <div className="relative bg-[#CED3D7] text-[#262221] font-sans border border-[#9CAFB7] shadow-2xl overflow-hidden select-none" style={{ width: '1406px', height: '808px', minHeight: '808px' }}>
      {/* Siemens TIA Portal Engineering Background */}
      <div className="absolute inset-0 bg-[#CED3D7]" />
      <div className="absolute inset-0 bg-[radial-gradient(#9CAFB7_1.2px,transparent_1.2px)] bg-[size:16px_16px] opacity-70 pointer-events-none" />

      {/* Siemens Sub-Screen Window: swContent */}
      <div className="absolute border border-dashed border-[#027AAC]/60 bg-[#DEDFE1]/40 rounded-sm flex items-center justify-center p-2 text-slate-600 font-mono text-xs z-10" style={{ left: '0px', top: '95px', width: '1276px', height: '673px' }}>
        <span>[ScreenWindow: swContent]</span>
      </div>
      {/* Siemens Sub-Screen Window: swHeader */}
      <div className="absolute border border-dashed border-[#027AAC]/60 bg-[#DEDFE1]/40 rounded-sm flex items-center justify-center p-2 text-slate-600 font-mono text-xs z-10" style={{ left: '0px', top: '1px', width: '1366px', height: '65px' }}>
        <span>[ScreenWindow: swHeader]</span>
      </div>
      {/* Siemens Sub-Screen Window: swMainSmall */}
      <div className="absolute border border-dashed border-[#027AAC]/60 bg-[#DEDFE1]/40 rounded-sm flex items-center justify-center p-2 text-slate-600 font-mono text-xs z-10" style={{ left: '1276px', top: '65px', width: '90px', height: '703px' }}>
        <span>[ScreenWindow: swMainSmall]</span>
      </div>
      {/* Siemens Sub-Screen Window: swAlarm */}
      <div className="absolute border border-dashed border-[#027AAC]/60 bg-[#DEDFE1]/40 rounded-sm flex items-center justify-center p-2 text-slate-600 font-mono text-xs z-10" style={{ left: '0px', top: '65px', width: '1276px', height: '30px' }}>
        <span>[ScreenWindow: swAlarm]</span>
      </div>
      {/* Live OPC UA Status Badge */}
      <div className="absolute bottom-1 right-2 z-30 px-2 py-0.5 rounded bg-slate-900/80 text-emerald-300 text-[10px] font-mono border border-emerald-500/40 flex items-center gap-2">
        <span>OPC UA Live: {opcUaCount} tags</span>
      </div>
    </div>
  );
}

export default Screen_01ScreenLayoutComponent;
