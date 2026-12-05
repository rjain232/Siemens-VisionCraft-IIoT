import React, { useState, useEffect, useRef } from 'react';

function SewAPCComponent({ apiBaseUrl = '', wsBaseUrl = '', onNavigate = null } = {}) {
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
      ws.send(JSON.stringify({ type: 'SUBSCRIBE_OPCUA_TAGS', screen: "Sew_APC", tags: ["Sew_APC_Sel","Sew_HMI_Interface_APCControl.ManFwd","Sew_HMI_Interface_APCControl.PO.cmd.x15_Heartbeat_IN","Sew_HMI_Interface_APCControl.PO.cmd.x14_Activate_StandBy_Mode","Sew_HMI_Interface_APCControl.PO.cmd.x13_Activate_Output_Stage_Inhibit","Sew_HMI_Interface_APCControl.PO.cmd.x12_Deactivate_SW_Limit_switches","Sew_HMI_Interface_APCControl.PO.cmd.x11_Reserved","Sew_HMI_Interface_APCControl.PO.cmd.x10_Activate_DriveTrain2","Sew_HMI_Interface_APCControl.PO.cmd.x9_Reserved","Sew_HMI_Interface_APCControl.PO.cmd.x8_Fault_Reset","Sew_HMI_Interface_APCControl.PO.cmd.x7_Start_Stop","Sew_HMI_Interface_APCControl.PO.cmd.x6_Apply_relative_Position","Sew_HMI_Interface_APCControl.PO.cmd.x5_Jog_negative","Sew_HMI_Interface_APCControl.PO.cmd.x4_Jog_positive","Sew_HMI_Interface_APCControl.PO.cmd.x3_Release_Brake","Sew_HMI_Interface_APCControl.PO.cmd.x2_Reserved","Sew_HMI_Interface_APCControl.PO.cmd.x1_Enable_Application_Stop","Sew_HMI_Interface_APCControl.PO.cmd.x0_Enable_Emergency_Stop","Sew_HMI_Interface_APCControl.iPI.status.x7_In_Position_signal_active","Sew_HMI_Interface_APCControl.iPI.status.x6_New_Relative_Position_applied","Sew_HMI_Interface_APCControl.iPI.status.x5_Active_Drive_referenced","Sew_HMI_Interface_APCControl.iPI.status.x4_Motor_turning","Sew_HMI_Interface_APCControl.iPI.status.x3_Brake_released","Sew_HMI_Interface_APCControl.iPI.status.x2_Output_Stage_enabled","Sew_HMI_Interface_APCControl.iPI.status.x1_STO_inactive","Sew_HMI_Interface_APCControl.iPI.status.x0_Ready","Sew_HMI_Interface_APCControl.iPI.status.x15_Heartbeat_OUT","Sew_HMI_Interface_APCControl.iPI.status.x14_StandBy_mode_active","Sew_HMI_Interface_APCControl.iPI.status.x13_Reserved","Sew_HMI_Interface_APCControl.iPI.status.x12_SW_Limit_switches_inactive","Sew_HMI_Interface_APCControl.iPI.status.x11_Setp_actual_speed_comp_signal_active","Sew_HMI_Interface_APCControl.iPI.status.x10_DriveTrain2_active","Sew_HMI_Interface_APCControl.iPI.status.x9_Warning","Sew_HMI_Interface_APCControl.iPI.status.x8_Fault","Sew_HMI_Interface_APCControl.iPI.wStatus_main_fault_sub_fault","Sew_HMI_Interface_APCControl.iPI.iActual_Torque","Sew_HMI_Interface_APCControl.iPI.iActual_Speed"] }));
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
    <div className="relative bg-[#CED3D7] text-[#262221] font-sans border border-[#9CAFB7] shadow-2xl overflow-hidden select-none" style={{ width: '1316px', height: '705px', minHeight: '705px' }}>
      {/* Siemens TIA Portal Engineering Background */}
      <div className="absolute inset-0 bg-[#CED3D7]" />
      <div className="absolute inset-0 bg-[radial-gradient(#9CAFB7_1.2px,transparent_1.2px)] bg-[size:16px_16px] opacity-70 pointer-events-none" />

      {/* Group Container Rectangle: Rectangle_3 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '194px', top: '365px', width: '865px', height: '300px' }} />
      {/* Group Container Rectangle: Rectangle_1 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '195px', top: '113px', width: '866px', height: '250px' }} />
      {/* Group Container Rectangle: Frame_SendToDrive_1 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '201px', top: '369px', width: '199px', height: '294px' }} />
      {/* Group Container Rectangle: Frame_SendToDrive_3 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '405px', top: '369px', width: '199px', height: '294px' }} />
      {/* Header Label: Title_ScreenOverview_X390_Y2 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '390px', top: '7px', width: '510px', height: '57px' }}>
        <span className="truncate">Sew APC</span>
      </div>
      {/* Diagnostic Row: Text field_3 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '194px', top: '308px', width: '868px', height: '31px' }}>
        <span className="truncate font-sans">Text field 3</span>
      </div>
      {/* Diagnostic Row: Text field_1 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '194px', top: '113px', width: '866px', height: '31px' }}>
        <span className="truncate font-sans">Text field 1</span>
      </div>
      {/* Header Interactive Selector Dropdown: 符号 IO 域_7 */}
      <select value={liveTags["符号 IO 域_7"] ?? liveTags["Sew_APC_Sel"] !== undefined ? String(liveTags["符号 IO 域_7"] ?? liveTags["Sew_APC_Sel"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('符号 IO 域_7', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '479px', top: '72px', width: '290px', height: '38px' }}>
        {(liveTags["符号 IO 域_7"] ?? liveTags["Sew_APC_Sel"]) !== undefined && <option value={String(liveTags["符号 IO 域_7"] ?? liveTags["Sew_APC_Sel"])}>{String(liveTags["符号 IO 域_7"] ?? liveTags["Sew_APC_Sel"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Action Button: 按钮_2 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('按钮_2')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-sm rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '279px', top: '171px', width: '140px', height: '60px' }}>
        <span className="truncate w-full text-center">Button 2</span>
      </button>
      {/* Action Button: Button_Back */}
      <button onClick={() => window.historyBackOrStation && window.historyBackOrStation()} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '2px', top: '2px', width: '90px', height: '60px' }}>
        <span className="flex items-center gap-1.5 truncate"><img src="/tia_graphics/SICAR_Back01_Black_24x12.png" alt="" className="w-3.5 h-2.5 brightness-200 invert" onError={(e)=>{e.target.style.display='none';}} /><span className="truncate">Back</span></span>
      </button>
      {/* Diagnostic Row: Text_DigitalOutputs_17 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '426px', top: '570px', width: '186px', height: '20px' }}>
        <span className="truncate font-sans">Text DigitalOutputs 17</span>
      </div>
      {/* Diagnostic Row: Text_ConrolDataToDrive_2 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '407px', top: '372px', width: '148px', height: '23px' }}>
        <span className="truncate font-sans">Text ConrolDataToDrive 2</span>
      </div>
      {/* Diagnostic Row: Text_ConrolDataToDrive_3 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '407px', top: '372px', width: '148px', height: '23px' }}>
        <span className="truncate font-sans">Text ConrolDataToDrive 3</span>
      </div>
      {/* Diagnostic Row: Text_DigitalOutputs_7 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '426px', top: '490px', width: '158px', height: '20px' }}>
        <span className="truncate font-sans">Text DigitalOutputs 7</span>
      </div>
      {/* Diagnostic Row: Text_DigitalOutputs_13 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '426px', top: '586px', width: '158px', height: '20px' }}>
        <span className="truncate font-sans">Text DigitalOutputs 13</span>
      </div>
      {/* Diagnostic Row: Text_DigitalOutputs_15 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '426px', top: '618px', width: '158px', height: '20px' }}>
        <span className="truncate font-sans">Text DigitalOutputs 15</span>
      </div>
      {/* Diagnostic Row: Text_ConrolDataToDrive_1 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '205px', top: '373px', width: '148px', height: '21px' }}>
        <span className="truncate font-sans">Text ConrolDataToDrive 1</span>
      </div>
      {/* Diagnostic Row: Text field_8 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '622px', top: '447px', width: '94px', height: '29px' }}>
        <span className="truncate font-sans">Text field 8</span>
      </div>
      {/* Diagnostic Row: Text field_2 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '622px', top: '411px', width: '94px', height: '29px' }}>
        <span className="truncate font-sans">Text field 2</span>
      </div>
      {/* Diagnostic Row: Text field_4 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '622px', top: '375px', width: '94px', height: '29px' }}>
        <span className="truncate font-sans">Text field 4</span>
      </div>
      {/* Diagnostic Row: Text_DigitalOutputs_28 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-semibold text-[8px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '229px', top: '588px', width: '161px', height: '16px' }}>
        <span className="truncate font-sans">Text DigitalOutputs 28</span>
      </div>
      {/* Diagnostic Row: Text_DigitalOutputs_2 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '426px', top: '395px', width: '124px', height: '20px' }}>
        <span className="truncate font-sans">Text DigitalOutputs 2</span>
      </div>
      {/* Diagnostic Row: Text_DigitalOutputs_3 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '426px', top: '410px', width: '124px', height: '20px' }}>
        <span className="truncate font-sans">Text DigitalOutputs 3</span>
      </div>
      {/* Diagnostic Row: Text_DigitalOutputs_4 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '426px', top: '426px', width: '124px', height: '20px' }}>
        <span className="truncate font-sans">Text DigitalOutputs 4</span>
      </div>
      {/* Diagnostic Row: Text_DigitalOutputs_5 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '426px', top: '458px', width: '124px', height: '20px' }}>
        <span className="truncate font-sans">Text DigitalOutputs 5</span>
      </div>
      {/* Diagnostic Row: Text_DigitalOutputs_6 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '426px', top: '474px', width: '124px', height: '20px' }}>
        <span className="truncate font-sans">Text DigitalOutputs 6</span>
      </div>
      {/* Diagnostic Row: Text_DigitalOutputs_8 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '426px', top: '506px', width: '124px', height: '20px' }}>
        <span className="truncate font-sans">Text DigitalOutputs 8</span>
      </div>
      {/* Diagnostic Row: Text_DigitalOutputs_9 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '426px', top: '442px', width: '124px', height: '20px' }}>
        <span className="truncate font-sans">Text DigitalOutputs 9</span>
      </div>
      {/* Diagnostic Row: Text_DigitalOutputs_10 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '426px', top: '522px', width: '124px', height: '20px' }}>
        <span className="truncate font-sans">Text DigitalOutputs 10</span>
      </div>
      {/* Diagnostic Row: Text_DigitalOutputs_11 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '426px', top: '538px', width: '124px', height: '20px' }}>
        <span className="truncate font-sans">Text DigitalOutputs 11</span>
      </div>
      {/* Diagnostic Row: Text_DigitalOutputs_12 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '426px', top: '554px', width: '124px', height: '20px' }}>
        <span className="truncate font-sans">Text DigitalOutputs 12</span>
      </div>
      {/* Diagnostic Row: Text_DigitalOutputs_14 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '426px', top: '602px', width: '124px', height: '20px' }}>
        <span className="truncate font-sans">Text DigitalOutputs 14</span>
      </div>
      {/* Diagnostic Row: Text_DigitalOutputs_16 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '426px', top: '634px', width: '124px', height: '20px' }}>
        <span className="truncate font-sans">Text DigitalOutputs 16</span>
      </div>
      {/* Diagnostic Row: Text_DigitalOutputs_33 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-semibold text-[8px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '229px', top: '397px', width: '146px', height: '16px' }}>
        <span className="truncate font-sans">Text DigitalOutputs 33</span>
      </div>
      {/* Process Value IOField: FaultNo */}
      <div title={String((liveTags["FaultNo"] ?? liveTags["FaultNo"] ?? liveTags["Sew_HMI_Interface_APCControl.iPI.wStatus_main_fault_sub_fault"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '724px', top: '446px', width: '65px', height: '31px' }}>
        <span className="truncate">{String((liveTags["FaultNo"] ?? liveTags["FaultNo"] ?? liveTags["Sew_HMI_Interface_APCControl.iPI.wStatus_main_fault_sub_fault"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: FaultNo_2 */}
      <div title={String((liveTags["FaultNo_2"] ?? liveTags["FaultNo_2"] ?? liveTags["Sew_HMI_Interface_APCControl.iPI.iActual_Torque"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '724px', top: '410px', width: '65px', height: '31px' }}>
        <span className="truncate">{String((liveTags["FaultNo_2"] ?? liveTags["FaultNo_2"] ?? liveTags["Sew_HMI_Interface_APCControl.iPI.iActual_Torque"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: FaultNo_3 */}
      <div title={String((liveTags["FaultNo_3"] ?? liveTags["FaultNo_3"] ?? liveTags["Sew_HMI_Interface_APCControl.iPI.iActual_Speed"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '724px', top: '374px', width: '65px', height: '31px' }}>
        <span className="truncate">{String((liveTags["FaultNo_3"] ?? liveTags["FaultNo_3"] ?? liveTags["Sew_HMI_Interface_APCControl.iPI.iActual_Speed"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Text_DigitalOutputs_34 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-semibold text-[8px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '229px', top: '412px', width: '124px', height: '16px' }}>
        <span className="truncate font-sans">Text DigitalOutputs 34</span>
      </div>
      {/* Diagnostic Row: Text_DigitalOutputs_35 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-semibold text-[8px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '229px', top: '428px', width: '124px', height: '16px' }}>
        <span className="truncate font-sans">Text DigitalOutputs 35</span>
      </div>
      {/* Diagnostic Row: Text_DigitalOutputs_40 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-semibold text-[8px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '229px', top: '444px', width: '124px', height: '16px' }}>
        <span className="truncate font-sans">Text DigitalOutputs 40</span>
      </div>
      {/* Diagnostic Row: Text_DigitalOutputs_36 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-semibold text-[8px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '229px', top: '460px', width: '124px', height: '16px' }}>
        <span className="truncate font-sans">Text DigitalOutputs 36</span>
      </div>
      {/* Diagnostic Row: Text_DigitalOutputs_37 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-semibold text-[8px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '229px', top: '476px', width: '124px', height: '16px' }}>
        <span className="truncate font-sans">Text DigitalOutputs 37</span>
      </div>
      {/* Diagnostic Row: Text_DigitalOutputs_24 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-semibold text-[8px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '229px', top: '492px', width: '124px', height: '16px' }}>
        <span className="truncate font-sans">Text DigitalOutputs 24</span>
      </div>
      {/* Diagnostic Row: Text_DigitalOutputs_38 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-semibold text-[8px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '229px', top: '508px', width: '124px', height: '16px' }}>
        <span className="truncate font-sans">Text DigitalOutputs 38</span>
      </div>
      {/* Diagnostic Row: Text_DigitalOutputs_25 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-semibold text-[8px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '229px', top: '524px', width: '124px', height: '16px' }}>
        <span className="truncate font-sans">Text DigitalOutputs 25</span>
      </div>
      {/* Diagnostic Row: Text_DigitalOutputs_39 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-semibold text-[8px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '229px', top: '540px', width: '124px', height: '16px' }}>
        <span className="truncate font-sans">Text DigitalOutputs 39</span>
      </div>
      {/* Diagnostic Row: Text_DigitalOutputs_26 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-semibold text-[8px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '229px', top: '556px', width: '124px', height: '16px' }}>
        <span className="truncate font-sans">Text DigitalOutputs 26</span>
      </div>
      {/* Diagnostic Row: Text_DigitalOutputs_1 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-semibold text-[8px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '229px', top: '572px', width: '124px', height: '16px' }}>
        <span className="truncate font-sans">Text DigitalOutputs 1</span>
      </div>
      {/* Diagnostic Row: Text_DigitalOutputs_30 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-semibold text-[8px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '229px', top: '604px', width: '124px', height: '16px' }}>
        <span className="truncate font-sans">Text DigitalOutputs 30</span>
      </div>
      {/* Diagnostic Row: Text_DigitalOutputs_31 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-semibold text-[8px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '229px', top: '620px', width: '124px', height: '16px' }}>
        <span className="truncate font-sans">Text DigitalOutputs 31</span>
      </div>
      {/* Diagnostic Row: Text_DigitalOutputs_32 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-semibold text-[8px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '229px', top: '636px', width: '124px', height: '16px' }}>
        <span className="truncate font-sans">Text DigitalOutputs 32</span>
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

export default SewAPCComponent;
