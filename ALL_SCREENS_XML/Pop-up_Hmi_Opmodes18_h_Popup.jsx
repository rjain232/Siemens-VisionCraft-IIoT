import React, { useState, useEffect, useRef } from 'react';

function PopupHmiOpmodes18hPopupComponent({ apiBaseUrl = '', wsBaseUrl = '', onNavigate = null } = {}) {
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
      ws.send(JSON.stringify({ type: 'SUBSCRIBE_OPCUA_TAGS', screen: "Pop-up_Hmi_Opmodes18_h_Popup", tags: ["interfaceHmi.visButtonWide","interfaceHmi.stateHeaderForAnimation[7]","interfaceHmi.stateHeaderForAnimation[0]","interfaceHmi.stateHeaderForAnimation[1]","interfaceHmi.stateHeaderForAnimation[2]","interfaceHmi.stateHeaderForAnimation[3]","interfaceHmi.stateHeaderForAnimation[4]","interfaceHmi.stateHeaderForAnimation[5]","interfaceHmi.stateHeaderForAnimation[6]","interfaceHmi.stateHeaderForAnimation[8]","interfaceHmi.stateHeaderForAnimation[9]","interfaceHmi.stateHeaderForAnimation[10]","interfaceHmi.stateHeaderForAnimation[11]","interfaceHmi.stateHeaderForAnimation[12]","interfaceHmi.stateHeaderForAnimation[13]","interfaceHmi.stateHeaderForAnimation[14]","interfaceHmi.stateHeaderForAnimation[15]","interfaceHmi.stateHeaderForAnimation[16]","interfaceHmi.stateHeaderForAnimation[17]"] }));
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
    <div className="relative bg-[#CED3D7] text-[#262221] font-sans border border-[#9CAFB7] shadow-2xl overflow-hidden select-none" style={{ width: '625px', height: '580px', minHeight: '580px' }}>
      {/* Siemens TIA Portal Engineering Background */}
      <div className="absolute inset-0 bg-[#CED3D7]" />
      <div className="absolute inset-0 bg-[radial-gradient(#9CAFB7_1.2px,transparent_1.2px)] bg-[size:16px_16px] opacity-70 pointer-events-none" />

      {/* Group Container Rectangle: Background */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '0px', top: '0px', width: '585px', height: '540px' }} />
      {/* Header Label: Descr_OPMode */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[9px] flex items-center justify-center px-1.5 z-20" style={{ left: '108px', top: '26px', width: '305px', height: '20px' }}>
        <span className="truncate">Descr OPMode</span>
      </div>
      {/* Action Button: Button_Back */}
      <button onClick={() => window.historyBackOrStation && window.historyBackOrStation()} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '1px', top: '1px', width: '90px', height: '60px' }}>
        <span className="flex items-center gap-1.5 truncate"><img src="/tia_graphics/SICAR_Back01_Black_24x12.png" alt="" className="w-3.5 h-2.5 brightness-200 invert" onError={(e)=>{e.target.style.display='none';}} /><span className="truncate">Back</span></span>
      </button>
      {/* Action Button: Button_Close */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_Close')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '492px', top: '1px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Close</span>
      </button>
      {/* Header Label: Text_HmiPanelNo */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[10px] flex items-center justify-center px-1.5 z-20" style={{ left: '244px', top: '50px', width: '160px', height: '23px' }}>
        <span className="truncate">Text HmiPanelNo</span>
      </div>
      {/* Diagnostic Row: Textfeld_1 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '77px', top: '106px', width: '29px', height: '30px' }}>
        <span className="truncate font-sans">Textfeld 1</span>
      </div>
      {/* Group Container Rectangle: Dummy8 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '293px', top: '111px', width: '25px', height: '25px' }} />
      {/* Group Container Rectangle: Dummy9 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '319px', top: '111px', width: '25px', height: '25px' }} />
      {/* Group Container Rectangle: Dummy10 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '345px', top: '111px', width: '25px', height: '25px' }} />
      {/* Group Container Rectangle: Dummy11 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '371px', top: '111px', width: '25px', height: '25px' }} />
      {/* Group Container Rectangle: Dummy12 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '397px', top: '111px', width: '25px', height: '25px' }} />
      {/* Group Container Rectangle: Dummy6 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '241px', top: '111px', width: '25px', height: '25px' }} />
      {/* Diagnostic Row: State_OPMode8_Select */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '293px', top: '80px', width: '25px', height: '25px' }}>
        <span className="truncate font-sans">State OPMode8 Select</span>
      </div>
      {/* Diagnostic Row: State_OPMode8_NotSelect */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '293px', top: '80px', width: '25px', height: '25px' }}>
        <span className="truncate font-sans">State OPMode8 NotSelect</span>
      </div>
      {/* Group Container Rectangle: State_OPMode8_Vis */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '293px', top: '80px', width: '25px', height: '25px' }} />
      {/* Group Container Rectangle: Dummy7 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '267px', top: '111px', width: '25px', height: '25px' }} />
      {/* Diagnostic Row: State_OPMode1_Select */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '111px', top: '80px', width: '25px', height: '25px' }}>
        <span className="truncate font-sans">State OPMode1 Select</span>
      </div>
      {/* Diagnostic Row: State_OPMode1_NotSelect */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '111px', top: '80px', width: '25px', height: '25px' }}>
        <span className="truncate font-sans">State OPMode1 NotSelect</span>
      </div>
      {/* Group Container Rectangle: State_OPMode1_Vis */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '111px', top: '80px', width: '25px', height: '25px' }} />
      {/* Diagnostic Row: State_OPMode2_Select */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '137px', top: '80px', width: '25px', height: '25px' }}>
        <span className="truncate font-sans">State OPMode2 Select</span>
      </div>
      {/* Diagnostic Row: State_OPMode2_NotSelect */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '137px', top: '80px', width: '25px', height: '25px' }}>
        <span className="truncate font-sans">State OPMode2 NotSelect</span>
      </div>
      {/* Group Container Rectangle: State_OPMode2_Vis */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '137px', top: '80px', width: '25px', height: '25px' }} />
      {/* Diagnostic Row: State_OPMode3_Select */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '163px', top: '80px', width: '25px', height: '25px' }}>
        <span className="truncate font-sans">State OPMode3 Select</span>
      </div>
      {/* Diagnostic Row: State_OPMode3_NotSelect */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '163px', top: '80px', width: '25px', height: '25px' }}>
        <span className="truncate font-sans">State OPMode3 NotSelect</span>
      </div>
      {/* Group Container Rectangle: State_OPMode3_Vis */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '163px', top: '80px', width: '25px', height: '25px' }} />
      {/* Diagnostic Row: State_OPMode4_Select */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '189px', top: '80px', width: '25px', height: '25px' }}>
        <span className="truncate font-sans">State OPMode4 Select</span>
      </div>
      {/* Diagnostic Row: State_OPMode4_NotSelect */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '189px', top: '80px', width: '25px', height: '25px' }}>
        <span className="truncate font-sans">State OPMode4 NotSelect</span>
      </div>
      {/* Group Container Rectangle: State_OPMode4_Vis */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '189px', top: '80px', width: '25px', height: '25px' }} />
      {/* Diagnostic Row: State_OPMode5_Select */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '215px', top: '80px', width: '25px', height: '25px' }}>
        <span className="truncate font-sans">State OPMode5 Select</span>
      </div>
      {/* Diagnostic Row: State_OPMode5_NotSelect */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '215px', top: '80px', width: '25px', height: '25px' }}>
        <span className="truncate font-sans">State OPMode5 NotSelect</span>
      </div>
      {/* Group Container Rectangle: State_OPMode5_Vis */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '215px', top: '80px', width: '25px', height: '25px' }} />
      {/* Diagnostic Row: State_OPMode6_Select */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '241px', top: '80px', width: '25px', height: '25px' }}>
        <span className="truncate font-sans">State OPMode6 Select</span>
      </div>
      {/* Diagnostic Row: State_OPMode6_NotSelect */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '241px', top: '80px', width: '25px', height: '25px' }}>
        <span className="truncate font-sans">State OPMode6 NotSelect</span>
      </div>
      {/* Group Container Rectangle: State_OPMode6_Vis */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '241px', top: '80px', width: '25px', height: '25px' }} />
      {/* Diagnostic Row: State_OPMode7_Select */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '267px', top: '80px', width: '25px', height: '25px' }}>
        <span className="truncate font-sans">State OPMode7 Select</span>
      </div>
      {/* Diagnostic Row: State_OPMode7_NotSelect */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '267px', top: '80px', width: '25px', height: '25px' }}>
        <span className="truncate font-sans">State OPMode7 NotSelect</span>
      </div>
      {/* Group Container Rectangle: State_OPMode7_Vis */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '267px', top: '80px', width: '25px', height: '25px' }} />
      {/* Diagnostic Row: State_OPMode9_Select */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '319px', top: '80px', width: '25px', height: '25px' }}>
        <span className="truncate font-sans">State OPMode9 Select</span>
      </div>
      {/* Diagnostic Row: State_OPMode9_NotSelect */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '319px', top: '80px', width: '25px', height: '25px' }}>
        <span className="truncate font-sans">State OPMode9 NotSelect</span>
      </div>
      {/* Group Container Rectangle: State_OPMode9_Vis */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '319px', top: '80px', width: '25px', height: '25px' }} />
      {/* Diagnostic Row: State_OPMode10_Select */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '345px', top: '80px', width: '25px', height: '25px' }}>
        <span className="truncate font-sans">State OPMode10 Select</span>
      </div>
      {/* Diagnostic Row: State_OPMode10_NotSelect */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '345px', top: '80px', width: '25px', height: '25px' }}>
        <span className="truncate font-sans">State OPMode10 NotSelect</span>
      </div>
      {/* Group Container Rectangle: State_OPMode10_Vis */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '345px', top: '80px', width: '25px', height: '25px' }} />
      {/* Diagnostic Row: State_OPMode11_Select */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '371px', top: '80px', width: '25px', height: '25px' }}>
        <span className="truncate font-sans">State OPMode11 Select</span>
      </div>
      {/* Diagnostic Row: State_OPMode11_NotSelect */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '371px', top: '80px', width: '25px', height: '25px' }}>
        <span className="truncate font-sans">State OPMode11 NotSelect</span>
      </div>
      {/* Group Container Rectangle: State_OPMode11_Vis */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '371px', top: '80px', width: '25px', height: '25px' }} />
      {/* Diagnostic Row: State_OPMode12_Select */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '397px', top: '80px', width: '25px', height: '25px' }}>
        <span className="truncate font-sans">State OPMode12 Select</span>
      </div>
      {/* Diagnostic Row: State_OPMode12_NotSelect */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '397px', top: '80px', width: '25px', height: '25px' }}>
        <span className="truncate font-sans">State OPMode12 NotSelect</span>
      </div>
      {/* Group Container Rectangle: State_OPMode12_Vis */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '397px', top: '80px', width: '25px', height: '25px' }} />
      {/* Group Container Rectangle: Dummy13 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '424px', top: '111px', width: '25px', height: '25px' }} />
      {/* Group Container Rectangle: Dummy14 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '450px', top: '111px', width: '25px', height: '25px' }} />
      {/* Group Container Rectangle: Dummy15 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '476px', top: '111px', width: '25px', height: '25px' }} />
      {/* Group Container Rectangle: Dummy16 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '502px', top: '111px', width: '25px', height: '25px' }} />
      {/* Group Container Rectangle: Dummy17 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '528px', top: '111px', width: '25px', height: '25px' }} />
      {/* Diagnostic Row: State_OPMode13_Select */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '424px', top: '80px', width: '25px', height: '25px' }}>
        <span className="truncate font-sans">State OPMode13 Select</span>
      </div>
      {/* Diagnostic Row: State_OPMode13_NotSelect */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '424px', top: '80px', width: '25px', height: '25px' }}>
        <span className="truncate font-sans">State OPMode13 NotSelect</span>
      </div>
      {/* Group Container Rectangle: State_OPMode13_Vis */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '424px', top: '80px', width: '25px', height: '25px' }} />
      {/* Diagnostic Row: State_OPMode14_Select */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '450px', top: '80px', width: '25px', height: '25px' }}>
        <span className="truncate font-sans">State OPMode14 Select</span>
      </div>
      {/* Diagnostic Row: State_OPMode14_NotSelect */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '450px', top: '80px', width: '25px', height: '25px' }}>
        <span className="truncate font-sans">State OPMode14 NotSelect</span>
      </div>
      {/* Group Container Rectangle: State_OPMode14_Vis */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '450px', top: '80px', width: '25px', height: '25px' }} />
      {/* Diagnostic Row: State_OPMode15_Select */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '476px', top: '80px', width: '25px', height: '25px' }}>
        <span className="truncate font-sans">State OPMode15 Select</span>
      </div>
      {/* Diagnostic Row: State_OPMode15_NotSelect */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '476px', top: '80px', width: '25px', height: '25px' }}>
        <span className="truncate font-sans">State OPMode15 NotSelect</span>
      </div>
      {/* Group Container Rectangle: State_OPMode15_Vis */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '476px', top: '80px', width: '25px', height: '25px' }} />
      {/* Diagnostic Row: State_OPMode16_Select */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '502px', top: '80px', width: '25px', height: '25px' }}>
        <span className="truncate font-sans">State OPMode16 Select</span>
      </div>
      {/* Diagnostic Row: State_OPMode16_NotSelect */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '502px', top: '80px', width: '25px', height: '25px' }}>
        <span className="truncate font-sans">State OPMode16 NotSelect</span>
      </div>
      {/* Group Container Rectangle: State_OPMode16_Vis */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '502px', top: '80px', width: '25px', height: '25px' }} />
      {/* Diagnostic Row: State_OPMode17_Select */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '528px', top: '80px', width: '25px', height: '25px' }}>
        <span className="truncate font-sans">State OPMode17 Select</span>
      </div>
      {/* Diagnostic Row: State_OPMode17_NotSelect */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '528px', top: '80px', width: '25px', height: '25px' }}>
        <span className="truncate font-sans">State OPMode17 NotSelect</span>
      </div>
      {/* Group Container Rectangle: State_OPMode17_Vis */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '528px', top: '80px', width: '25px', height: '25px' }} />
      {/* Group Container Rectangle: Dummy18 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '554px', top: '111px', width: '25px', height: '25px' }} />
      {/* Diagnostic Row: State_OPMode18_Select */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '554px', top: '80px', width: '25px', height: '25px' }}>
        <span className="truncate font-sans">State OPMode18 Select</span>
      </div>
      {/* Diagnostic Row: State_OPMode18_NotSelect */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '554px', top: '80px', width: '25px', height: '25px' }}>
        <span className="truncate font-sans">State OPMode18 NotSelect</span>
      </div>
      {/* Group Container Rectangle: State_OPMode18_Vis */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '554px', top: '80px', width: '25px', height: '25px' }} />
      {/* Live OPC UA Status Badge */}
      <div className="absolute bottom-1 right-2 z-30 px-2 py-0.5 rounded bg-slate-900/80 text-emerald-300 text-[10px] font-mono border border-emerald-500/40 flex items-center gap-2">
        <span>OPC UA Live: {opcUaCount} tags</span>
      </div>
    </div>
  );
}

export default PopupHmiOpmodes18hPopupComponent;
