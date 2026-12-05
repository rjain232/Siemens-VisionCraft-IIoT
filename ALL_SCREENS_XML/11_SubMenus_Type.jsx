import React, { useState, useEffect, useRef } from 'react';

function Screen_11SubMenusTypeComponent({ apiBaseUrl = '', wsBaseUrl = '', onNavigate = null } = {}) {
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
      ws.send(JSON.stringify({ type: 'SUBSCRIBE_OPCUA_TAGS', screen: "11_SubMenus_Type", tags: ["Sew_TT_Sel","Local_Flag","Robot_index"] }));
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

      {/* Siemens SubMenu Authentic Navigation Button: txtOverview_6 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('SYSTEM_SETTINGS_1', 'system')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '0px', top: '339px', width: '100px', height: '52px' }}>
        <span className="truncate w-full font-sans">System</span>
      </button>
      {/* Siemens SubMenu Authentic Navigation Button: txtOverview_7 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('PN_DIAGNOSTIC_ALL', 'diagnostic')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '0px', top: '283px', width: '100px', height: '52px' }}>
        <span className="truncate w-full font-sans">Diagnostic</span>
      </button>
      {/* Siemens SubMenu Authentic Navigation Button: txtOverview_8 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('ALARM', 'proddata')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '0px', top: '224px', width: '100px', height: '52px' }}>
        <span className="truncate w-full font-sans">ProdData</span>
      </button>
      {/* Siemens SubMenu Authentic Navigation Button: txtOverview_9 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('ALARM', 'alarm')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '0px', top: '167px', width: '100px', height: '52px' }}>
        <span className="truncate w-full font-sans">Alarm</span>
      </button>
      {/* Siemens SubMenu Authentic Navigation Button: txtOverview_10 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('13_SubMenus_SEW', 'sew')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '0px', top: '108px', width: '100px', height: '52px' }}>
        <span className="truncate w-full font-sans">SEW-Drives</span>
      </button>
      {/* Siemens SubMenu Authentic Navigation Button: txtOverview_11 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('Robot_Kuka', 'robot')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '0px', top: '53px', width: '100px', height: '52px' }}>
        <span className="truncate w-full font-sans">Robot</span>
      </button>
      {/* Siemens SubMenu Authentic Navigation Button: txtOverview_12 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('StyleOverview', 'type')} className="absolute bg-[#00829E] text-white font-bold border-r-4 border-r-amber-400 shadow-md flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '0px', top: '0px', width: '100px', height: '52px' }}>
        <span className="truncate w-full font-sans">Type</span>
      </button>
      {/* Siemens SubMenu Authentic Navigation Button: txtOverview_2 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('OrderManagement', 'order_ctrl')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '0px', top: '490px', width: '100px', height: '49px' }}>
        <span className="truncate w-full font-sans">Order Control</span>
      </button>
      {/* Siemens SubMenu Authentic Navigation Button: txtOverview_13 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('Zone01TypeOverview', 'zone1')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '0px', top: '546px', width: '100px', height: '49px' }}>
        <span className="truncate w-full font-sans">Zone1Type Overview</span>
      </button>
      {/* Siemens SubMenu Authentic Navigation Button: txtOverview_15 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('OrderManagement', 'order_mgmt')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '0px', top: '711px', width: '100px', height: '49px' }}>
        <span className="truncate w-full font-sans">Order Management</span>
      </button>
      {/* Siemens SubMenu Authentic Navigation Button: txtOverview_16 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('Main', 'next')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '0px', top: '655px', width: '100px', height: '49px' }}>
        <span className="truncate w-full font-sans">Next</span>
      </button>
      {/* Siemens SubMenu Authentic Navigation Button: txtOverview_17 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('SEW_FIFO', 'fifo')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '0px', top: '599px', width: '100px', height: '49px' }}>
        <span className="truncate w-full font-sans">Central FIFO</span>
      </button>
      {/* Siemens SubMenu Authentic Navigation Button: txtOverview_4 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('StyleWrite', 'style_write')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '0px', top: '441px', width: '100px', height: '43px' }}>
        <span className="truncate w-full font-sans">Style.Write</span>
      </button>
      {/* Siemens SubMenu Authentic Navigation Button: txtOverview_5 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('StyleOverview', 'style_view')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '0px', top: '393px', width: '100px', height: '42px' }}>
        <span className="truncate w-full font-sans">Style.View</span>
      </button>
      {/* Siemens SubMenu Authentic Navigation Button: txtOverview_1 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('Main', 'overview')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '0px', top: '554px', width: '100px', height: '41px' }}>
        <span className="truncate w-full font-sans">Overview</span>
      </button>
      {/* Siemens SubMenu Authentic Navigation Button: txtOverview_3 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('RFIDWrite', 'rfid')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '394px', top: '557px', width: '100px', height: '41px' }}>
        <span className="truncate w-full font-sans">RFID</span>
      </button>
      {/* Siemens SubMenu Authentic Navigation Button: txtOverview_14 */}
      <button onClick={() => window.navigateToSubmenuScreen && window.navigateToSubmenuScreen('Zone02Overview', 'zone2')} className="absolute bg-[#027AAC] hover:bg-[#00829E] text-white font-semibold border-b border-[#005B7F] flex items-center justify-center px-1 text-center leading-tight transition cursor-pointer z-30 select-none text-[11px]" style={{ left: '0px', top: '607px', width: '100px', height: '41px' }}>
        <span className="truncate w-full font-sans">Zone2Type Overview</span>
      </button>
      {/* Schematic Trace: 线_1 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '0px', top: '391px', width: '97px' }} />
      {/* Live OPC UA Status Badge */}
      <div className="absolute bottom-1 right-2 z-30 px-2 py-0.5 rounded bg-slate-900/80 text-emerald-300 text-[10px] font-mono border border-emerald-500/40 flex items-center gap-2">
        <span>OPC UA Live: {opcUaCount} tags</span>
        <span className="text-cyan-300">| RDF Tags: Sew_TT_Sel={String(liveTags['Sew_TT_Sel'] ?? '-')}, Local_Flag={String(liveTags['Local_Flag'] ?? '-')}, Robot_index={String(liveTags['Robot_index'] ?? '-')}</span>
      </div>
    </div>
  );
}

export default Screen_11SubMenusTypeComponent;
