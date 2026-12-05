import React, { useState, useEffect, useRef } from 'react';

function PopupMigWeldComponent({ apiBaseUrl = '', wsBaseUrl = '', onNavigate = null } = {}) {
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
      ws.send(JSON.stringify({ type: 'SUBSCRIBE_OPCUA_TAGS', screen: "Pop-up_Mig Weld", tags: ["GlobalRobotHmiInterface_InterfaceHmi{0}.plantIdentifier","GlobalRobotHmiInterface_MigWeld HMI{0}.Input.Command Value Out of Range","Robot_index","GlobalRobotHmiInterface_MigWeld HMI{0}.Input.Heartbeat Power source","GlobalRobotHmiInterface_MigWeld HMI{0}.Input.Power Source Ready","GlobalRobotHmiInterface_MigWeld HMI{0}.Input.Collisionbox Active","GlobalRobotHmiInterface_MigWeld HMI{0}.Input.Process Active","GlobalRobotHmiInterface_MigWeld HMI{0}.Input.Current Flow","GlobalRobotHmiInterface_MigWeld HMI{0}.Input.Arc Stable Touch Signal","GlobalRobotHmiInterface_MigWeld HMI{0}.Input.Main Current Signal","GlobalRobotHmiInterface_MigWeld HMI{0}.Input.Touch Signal","GlobalRobotHmiInterface_MigWeld HMI{0}.Input.Robot Motion Release","GlobalRobotHmiInterface_MigWeld HMI{0}.Input.Torch Body Gripped","GlobalRobotHmiInterface_MigWeld HMI{0}.Input.Correction Out of Range","GlobalRobotHmiInterface_MigWeld HMI{0}.Input.Process Bit 0","GlobalRobotHmiInterface_MigWeld HMI{0}.Input.Process Bit 1","GlobalRobotHmiInterface_MigWeld HMI{0}.Input.Spare_3","GlobalRobotHmiInterface_MigWeld HMI{0}.Input.Process Bit 4","GlobalRobotHmiInterface_MigWeld HMI{0}.Input.Process Bit 2","GlobalRobotHmiInterface_MigWeld HMI{0}.Input.Process Bit 3","GlobalRobotHmiInterface_MigWeld HMI{0}.Input.Wire_Cut_Cyl_Adv","GlobalRobotHmiInterface_MigWeld HMI{0}.Input.Wire_Cut_Cyl_Ret","GlobalRobotHmiInterface_MigWeld HMI{0}.Input.Contact Tip Change","GlobalRobotHmiInterface_MigWeld HMI{0}.Input.Nozzle Change","GlobalRobotHmiInterface_MigWeld HMI{0}.Input.Torch Check","GlobalRobotHmiInterface_MigWeld HMI{0}.Input.Spare_4","GlobalRobotHmiInterface_MigWeld HMI{0}.Input.Spool Change","GlobalRobotHmiInterface_MigWeld HMI{0}.Input.Torch Clean Running"] }));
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
    <div className="relative bg-[#CED3D7] text-[#262221] font-sans border border-[#9CAFB7] shadow-2xl overflow-hidden select-none" style={{ width: '434px', height: '539px', minHeight: '539px' }}>
      {/* Siemens TIA Portal Engineering Background */}
      <div className="absolute inset-0 bg-[#CED3D7]" />
      <div className="absolute inset-0 bg-[radial-gradient(#9CAFB7_1.2px,transparent_1.2px)] bg-[size:16px_16px] opacity-70 pointer-events-none" />

      {/* Group Container Rectangle: Background */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '-1px', top: '49px', width: '395px', height: '450px' }} />
      {/* Group Container Rectangle: 矩形_4 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '29px', top: '69px', width: '324px', height: '354px' }} />
      {/* Diagnostic Row: Text field Robot Status_5 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '31px', top: '70px', width: '324px', height: '30px' }}>
        <span className="truncate font-sans">Text field Robot Status 5</span>
      </div>
      {/* Action Button: Cancel Mode */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Cancel Mode')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[11px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '315px', top: '4px', width: '76px', height: '42px' }}>
        <span className="truncate w-full text-center">Cancel Mode</span>
      </button>
      {/* Diagnostic Row: Text Filed E- Stop_17 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '41px', top: '345px', width: '148px', height: '21px' }}>
        <span className="truncate font-sans">Text Filed E- Stop 17</span>
      </div>
      {/* Diagnostic Row: Text Field In Auto On_9 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '41px', top: '105px', width: '148px', height: '21px' }}>
        <span className="truncate font-sans">Text Field In Auto On 9</span>
      </div>
      {/* Diagnostic Row: Text Field Home Position_17 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '41px', top: '129px', width: '148px', height: '21px' }}>
        <span className="truncate font-sans">Text Field Home Position 17</span>
      </div>
      {/* Diagnostic Row: Text Field Manual_17 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '41px', top: '273px', width: '148px', height: '21px' }}>
        <span className="truncate font-sans">Text Field Manual 17</span>
      </div>
      {/* Diagnostic Row: Text Field System Ready_9 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '41px', top: '153px', width: '148px', height: '21px' }}>
        <span className="truncate font-sans">Text Field System Ready 9</span>
      </div>
      {/* Diagnostic Row: Text Field Motor On_9 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '41px', top: '177px', width: '148px', height: '21px' }}>
        <span className="truncate font-sans">Text Field Motor On 9</span>
      </div>
      {/* Diagnostic Row: Text Field In Cycle_9 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '41px', top: '201px', width: '148px', height: '21px' }}>
        <span className="truncate font-sans">Text Field In Cycle 9</span>
      </div>
      {/* Diagnostic Row: Text Field Cycle On_17 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '41px', top: '225px', width: '148px', height: '21px' }}>
        <span className="truncate font-sans">Text Field Cycle On 17</span>
      </div>
      {/* Diagnostic Row: Text Field On Path_17 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '41px', top: '249px', width: '148px', height: '21px' }}>
        <span className="truncate font-sans">Text Field On Path 17</span>
      </div>
      {/* Diagnostic Row: Text Field Tryout Mode_17 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '41px', top: '297px', width: '148px', height: '21px' }}>
        <span className="truncate font-sans">Text Field Tryout Mode 17</span>
      </div>
      {/* Diagnostic Row: Text Field Stop_17 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '41px', top: '321px', width: '148px', height: '21px' }}>
        <span className="truncate font-sans">Text Field Stop 17</span>
      </div>
      {/* Diagnostic Row: Text Filed Error_9 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '41px', top: '369px', width: '148px', height: '21px' }}>
        <span className="truncate font-sans">Text Filed Error 9</span>
      </div>
      {/* Diagnostic Row: Text Filed Process Fault_9 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '41px', top: '393px', width: '148px', height: '21px' }}>
        <span className="truncate font-sans">Text Filed Process Fault 9</span>
      </div>
      {/* Diagnostic Row: Text Field Home Position_18 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '196px', top: '105px', width: '148px', height: '21px' }}>
        <span className="truncate font-sans">Text Field Home Position 18</span>
      </div>
      {/* Diagnostic Row: Text Filed E- Stop_18 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '196px', top: '249px', width: '148px', height: '21px' }}>
        <span className="truncate font-sans">Text Filed E- Stop 18</span>
      </div>
      {/* Diagnostic Row: Text Field Manual_18 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '196px', top: '177px', width: '148px', height: '21px' }}>
        <span className="truncate font-sans">Text Field Manual 18</span>
      </div>
      {/* Diagnostic Row: Text Field Cycle On_18 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '196px', top: '129px', width: '148px', height: '21px' }}>
        <span className="truncate font-sans">Text Field Cycle On 18</span>
      </div>
      {/* Diagnostic Row: Text Field On Path_18 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '196px', top: '153px', width: '148px', height: '21px' }}>
        <span className="truncate font-sans">Text Field On Path 18</span>
      </div>
      {/* Diagnostic Row: Text Field Tryout Mode_18 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '196px', top: '201px', width: '148px', height: '21px' }}>
        <span className="truncate font-sans">Text Field Tryout Mode 18</span>
      </div>
      {/* Diagnostic Row: Text Field Stop_18 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '196px', top: '225px', width: '148px', height: '21px' }}>
        <span className="truncate font-sans">Text Field Stop 18</span>
      </div>
      {/* Diagnostic Row: Text Field In Auto On_10 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '196px', top: '273px', width: '148px', height: '21px' }}>
        <span className="truncate font-sans">Text Field In Auto On 10</span>
      </div>
      {/* Diagnostic Row: Text Field Home Position_19 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '196px', top: '297px', width: '148px', height: '21px' }}>
        <span className="truncate font-sans">Text Field Home Position 19</span>
      </div>
      {/* Diagnostic Row: Text Field System Ready_10 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '196px', top: '321px', width: '148px', height: '21px' }}>
        <span className="truncate font-sans">Text Field System Ready 10</span>
      </div>
      {/* Diagnostic Row: Text Field Motor On_10 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '196px', top: '345px', width: '148px', height: '21px' }}>
        <span className="truncate font-sans">Text Field Motor On 10</span>
      </div>
      {/* Diagnostic Row: Text Field Motor On_1 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '196px', top: '392px', width: '148px', height: '21px' }}>
        <span className="truncate font-sans">Text Field Motor On 1</span>
      </div>
      {/* Diagnostic Row: Text Filed Error_1 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '196px', top: '368px', width: '148px', height: '21px' }}>
        <span className="truncate font-sans">Text Filed Error 1</span>
      </div>
      {/* Live OPC UA Status Badge */}
      <div className="absolute bottom-1 right-2 z-30 px-2 py-0.5 rounded bg-slate-900/80 text-emerald-300 text-[10px] font-mono border border-emerald-500/40 flex items-center gap-2">
        <span>OPC UA Live: {opcUaCount} tags</span>
      </div>
    </div>
  );
}

export default PopupMigWeldComponent;
