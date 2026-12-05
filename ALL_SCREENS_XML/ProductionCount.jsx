import React, { useState, useEffect, useRef } from 'react';

function ProductionCountComponent({ apiBaseUrl = '', wsBaseUrl = '', onNavigate = null } = {}) {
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
      ws.send(JSON.stringify({ type: 'SUBSCRIBE_OPCUA_TAGS', screen: "ProductionCount", tags: ["ProductionCountIndex","Production_ShiftC_Hour.1_Time","Data_block_1.test","ProductionCount.Target.Hourly_JPH_Target","ProductionCount.HourWiseCount.Shift_C_Hour_1_Delta","Production_ShiftC_Hour.2_Time","ProductionCount.HourWiseCount.Shift_C_Hour_2_Total","ProductionCount.HourWiseCount.Shift_C_Hour_2_Delta","Production_ShiftC_Hour.3_Time","ProductionCount.HourWiseCount.Shift_C_Hour_3_Total","ProductionCount.HourWiseCount.Shift_C_Hour_3_Delta","Production_ShiftC_Hour.4_Time","ProductionCount.HourWiseCount.Shift_C_Hour_4_Total","ProductionCount.HourWiseCount.Shift_C_Hour_4_Delta","Production_ShiftC_Hour.5_Time","ProductionCount.HourWiseCount.Shift_C_Hour_5_Total","ProductionCount.HourWiseCount.Shift_C_Hour_5_Delta","Production_ShiftC_Hour.6_Time","ProductionCount.HourWiseCount.Shift_C_Hour_6_Total","ProductionCount.HourWiseCount.Shift_C_Hour_6_Delta","Production_ShiftC_Hour.7_Time","ProductionCount.HourWiseCount.Shift_C_Hour_7_Total","ProductionCount.HourWiseCount.Shift_C_Hour_7_Delta","Production_ShiftC_Hour.8_Time","ProductionCount.HourWiseCount.Shift_C_Hour_8_Total","ProductionCount.HourWiseCount.Shift_C_Hour_8_Delta","ProductionCount.Target.Total_Shift_C","ProductionCount.Actual.Total_Shift_C","ProductionCount.Actual.Shift_C_Loss_In_Sec","ProductionCount.Actual.Shift_C_Current_JPH","ProductionCount.Actual.Shift_C_Delta_of_production","ProductionCount.Actual.Shift_C_Plan_Production_Count","Production_ShiftB_Hour.1_Time","ProductionCount.HourWiseCount.Shift_B_Hour_1_Total","ProductionCount.HourWiseCount.Shift_B_Hour_1_Delta","Production_ShiftB_Hour.2_Time","ProductionCount.HourWiseCount.Shift_B_Hour_2_Total","ProductionCount.HourWiseCount.Shift_B_Hour_2_Delta","Production_ShiftB_Hour.3_Time","ProductionCount.HourWiseCount.Shift_B_Hour_3_Total","ProductionCount.HourWiseCount.Shift_B_Hour_3_Delta","Production_ShiftB_Hour.4_Time","ProductionCount.HourWiseCount.Shift_B_Hour_4_Total","ProductionCount.HourWiseCount.Shift_B_Hour_4_Delta","Production_ShiftB_Hour.5_Time","ProductionCount.HourWiseCount.Shift_B_Hour_5_Total","ProductionCount.HourWiseCount.Shift_B_Hour_5_Delta","Production_ShiftB_Hour.6_Time","ProductionCount.HourWiseCount.Shift_B_Hour_6_Total","ProductionCount.HourWiseCount.Shift_B_Hour_6_Delta","Production_ShiftB_Hour.7_Time","ProductionCount.HourWiseCount.Shift_B_Hour_7_Total","ProductionCount.HourWiseCount.Shift_B_Hour_7_Delta","Production_ShiftB_Hour.8_Time","ProductionCount.HourWiseCount.Shift_B_Hour_8_Total","ProductionCount.HourWiseCount.Shift_B_Hour_8_Delta","Production_ShiftB_Hour.9_Time","ProductionCount.HourWiseCount.Shift_B_Hour_9_Total","ProductionCount.HourWiseCount.Shift_B_Hour_9_Delta","ProductionCount.Target.Total_Shift_B","ProductionCount.Actual.Total_Shift_B","ProductionCount.Actual.Shift_B_Loss_In_Sec","ProductionCount.Actual.Shift_B_Current_JPH","ProductionCount.Actual.Shift_B_Delta_of_production","ProductionCount.Actual.Shift_B_Plan_Production_Count","Production_ShiftA_Hour.1_Time","ProductionCount.HourWiseCount.Shift_A_Hour_1_Total","ProductionCount.HourWiseCount.Shift_A_Hour_1_Delta","Production_ShiftA_Hour.2_Time","ProductionCount.HourWiseCount.Shift_A_Hour_2_Total","ProductionCount.HourWiseCount.Shift_A_Hour_2_Delta","Production_ShiftA_Hour.3_Time","ProductionCount.HourWiseCount.Shift_A_Hour_3_Total","ProductionCount.HourWiseCount.Shift_A_Hour_3_Delta","Production_ShiftA_Hour.4_Time","ProductionCount.HourWiseCount.Shift_A_Hour_4_Total","ProductionCount.HourWiseCount.Shift_A_Hour_4_Delta","Production_ShiftA_Hour.5_Time","ProductionCount.HourWiseCount.Shift_A_Hour_5_Total","ProductionCount.HourWiseCount.Shift_A_Hour_5_Delta","Production_ShiftA_Hour.6_Time","ProductionCount.HourWiseCount.Shift_A_Hour_6_Total","ProductionCount.HourWiseCount.Shift_A_Hour_6_Delta","Production_ShiftA_Hour.7_Time","ProductionCount.HourWiseCount.Shift_A_Hour_7_Total","ProductionCount.HourWiseCount.Shift_A_Hour_7_Delta","Production_ShiftA_Hour.8_Time","ProductionCount.HourWiseCount.Shift_A_Hour_8_Total","ProductionCount.HourWiseCount.Shift_A_Hour_8_Delta","Production_ShiftA_Hour.9_Time","ProductionCount.HourWiseCount.Shift_A_Hour_9_Total","ProductionCount.HourWiseCount.Shift_A_Hour_9_Delta","ProductionCount.Target.Total_Shift_A","ProductionCount.Actual.Total_Shift_A","ProductionCount.Actual.Shift_A_Loss_In_Sec","ProductionCount.Actual.Shift_A_Current_JPH","ProductionCount.Actual.Shift_A_Delta_of_production","ProductionCount.Actual.Shift_A_Plan_Production_Count","ProductionCount.Target.Total","ProductionCount.Actual.Total","ProductionCount.Actual.Day_Plan_Production_Count","ProductionCount.Actual.Day_Delta_of_production","Production_Stop_Loss_Calculation"] }));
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
    <div className="relative bg-[#CED3D7] text-[#262221] font-sans border border-[#9CAFB7] shadow-2xl overflow-hidden select-none" style={{ width: '1317px', height: '707px', minHeight: '707px' }}>
      {/* Siemens TIA Portal Engineering Background */}
      <div className="absolute inset-0 bg-[#CED3D7]" />
      <div className="absolute inset-0 bg-[radial-gradient(#9CAFB7_1.2px,transparent_1.2px)] bg-[size:16px_16px] opacity-70 pointer-events-none" />

      {/* Header Label: Casella di testo_26 */}
      <div className="absolute bg-transparent text-[#262221] font-bold text-sm flex items-center justify-center px-1.5 z-20" style={{ left: '4px', top: '6px', width: '1273px', height: '53px' }}>
        <span className="truncate">Casella di testo 26</span>
      </div>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_1 */}
      <select value={liveTags["Symbolic IO field_1"] ?? liveTags["ProductionCountIndex"] !== undefined ? String(liveTags["Symbolic IO field_1"] ?? liveTags["ProductionCountIndex"]) : undefined} onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('Symbolic IO field_1', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-sm rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '14px', top: '70px', width: '400px', height: '72px' }}>
        {(liveTags["Symbolic IO field_1"] ?? liveTags["ProductionCountIndex"]) !== undefined && <option value={String(liveTags["Symbolic IO field_1"] ?? liveTags["ProductionCountIndex"])}>{String(liveTags["Symbolic IO field_1"] ?? liveTags["ProductionCountIndex"])}</option>}
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Diagnostic Row: Casella di testo_14 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '864px', top: '147px', width: '400px', height: '34px' }}>
        <span className="truncate font-sans">Casella di testo 14</span>
      </div>
      {/* Diagnostic Row: Casella di testo_1 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '438px', top: '147px', width: '400px', height: '34px' }}>
        <span className="truncate font-sans">Casella di testo 1</span>
      </div>
      {/* Diagnostic Row: Casella di testo_47 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '14px', top: '147px', width: '400px', height: '34px' }}>
        <span className="truncate font-sans">Casella di testo 47</span>
      </div>
      {/* Process Value IOField: IO 域_244 */}
      <div title={String((liveTags["IO 域_244"] ?? liveTags["IO 域_244"] ?? liveTags["ProductionCount.Target.Total"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '440px', top: '90px', width: '176px', height: '52px' }}>
        <span className="truncate">{String((liveTags["IO 域_244"] ?? liveTags["IO 域_244"] ?? liveTags["ProductionCount.Target.Total"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_243 */}
      <div title={String((liveTags["IO 域_243"] ?? liveTags["IO 域_243"] ?? liveTags["ProductionCount.Actual.Total"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '620px', top: '90px', width: '176px', height: '52px' }}>
        <span className="truncate">{String((liveTags["IO 域_243"] ?? liveTags["IO 域_243"] ?? liveTags["ProductionCount.Actual.Total"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_91 */}
      <div title={String((liveTags["IO 域_91"] ?? liveTags["IO 域_91"] ?? liveTags["ProductionCount.Actual.Day_Plan_Production_Count"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '801px', top: '90px', width: '176px', height: '52px' }}>
        <span className="truncate">{String((liveTags["IO 域_91"] ?? liveTags["IO 域_91"] ?? liveTags["ProductionCount.Actual.Day_Plan_Production_Count"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_1 */}
      <div title={String((liveTags["IO 域_1"] ?? liveTags["IO 域_1"] ?? liveTags["ProductionCount.Actual.Day_Delta_of_production"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '983px', top: '89px', width: '176px', height: '52px' }}>
        <span className="truncate">{String((liveTags["IO 域_1"] ?? liveTags["IO 域_1"] ?? liveTags["ProductionCount.Actual.Day_Delta_of_production"] ?? '0.00'))}</span>
      </div>
      {/* Action Button: Button_15 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_15')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-sm rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '1161px', top: '69px', width: '102px', height: '72px' }}>
        <span className="truncate w-full text-center">15</span>
      </button>
      {/* Process Value IOField: IO 域_66 */}
      <div title={String((liveTags["IO 域_66"] ?? liveTags["IO 域_66"] ?? liveTags["ProductionCount.Target.Total_Shift_C"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '864px', top: '552px', width: '132px', height: '46px' }}>
        <span className="truncate">{String((liveTags["IO 域_66"] ?? liveTags["IO 域_66"] ?? liveTags["ProductionCount.Target.Total_Shift_C"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_68 */}
      <div title={String((liveTags["IO 域_68"] ?? liveTags["IO 域_68"] ?? liveTags["ProductionCount.Actual.Total_Shift_C"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '998px', top: '552px', width: '132px', height: '46px' }}>
        <span className="truncate">{String((liveTags["IO 域_68"] ?? liveTags["IO 域_68"] ?? liveTags["ProductionCount.Actual.Total_Shift_C"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_69 */}
      <div title={String((liveTags["IO 域_69"] ?? liveTags["IO 域_69"] ?? liveTags["ProductionCount.Actual.Shift_C_Loss_In_Sec"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '998px', top: '621px', width: '132px', height: '46px' }}>
        <span className="truncate">{String((liveTags["IO 域_69"] ?? liveTags["IO 域_69"] ?? liveTags["ProductionCount.Actual.Shift_C_Loss_In_Sec"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_71 */}
      <div title={String((liveTags["IO 域_71"] ?? liveTags["IO 域_71"] ?? liveTags["ProductionCount.Actual.Shift_C_Current_JPH"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '864px', top: '621px', width: '132px', height: '46px' }}>
        <span className="truncate">{String((liveTags["IO 域_71"] ?? liveTags["IO 域_71"] ?? liveTags["ProductionCount.Actual.Shift_C_Current_JPH"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_72 */}
      <div title={String((liveTags["IO 域_72"] ?? liveTags["IO 域_72"] ?? liveTags["ProductionCount.Actual.Shift_C_Delta_of_production"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1131px', top: '621px', width: '132px', height: '46px' }}>
        <span className="truncate">{String((liveTags["IO 域_72"] ?? liveTags["IO 域_72"] ?? liveTags["ProductionCount.Actual.Shift_C_Delta_of_production"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_79 */}
      <div title={String((liveTags["IO 域_79"] ?? liveTags["IO 域_79"] ?? liveTags["ProductionCount.Actual.Shift_C_Plan_Production_Count"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1131px', top: '552px', width: '132px', height: '46px' }}>
        <span className="truncate">{String((liveTags["IO 域_79"] ?? liveTags["IO 域_79"] ?? liveTags["ProductionCount.Actual.Shift_C_Plan_Production_Count"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_16 */}
      <div title={String((liveTags["IO 域_16"] ?? liveTags["IO 域_16"] ?? liveTags["ProductionCount.Target.Total_Shift_B"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '438px', top: '552px', width: '132px', height: '46px' }}>
        <span className="truncate">{String((liveTags["IO 域_16"] ?? liveTags["IO 域_16"] ?? liveTags["ProductionCount.Target.Total_Shift_B"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_17 */}
      <div title={String((liveTags["IO 域_17"] ?? liveTags["IO 域_17"] ?? liveTags["ProductionCount.Actual.Total_Shift_B"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '572px', top: '552px', width: '132px', height: '46px' }}>
        <span className="truncate">{String((liveTags["IO 域_17"] ?? liveTags["IO 域_17"] ?? liveTags["ProductionCount.Actual.Total_Shift_B"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_18 */}
      <div title={String((liveTags["IO 域_18"] ?? liveTags["IO 域_18"] ?? liveTags["ProductionCount.Actual.Shift_B_Loss_In_Sec"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '572px', top: '621px', width: '132px', height: '46px' }}>
        <span className="truncate">{String((liveTags["IO 域_18"] ?? liveTags["IO 域_18"] ?? liveTags["ProductionCount.Actual.Shift_B_Loss_In_Sec"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_19 */}
      <div title={String((liveTags["IO 域_19"] ?? liveTags["IO 域_19"] ?? liveTags["ProductionCount.Actual.Shift_B_Current_JPH"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '438px', top: '621px', width: '132px', height: '46px' }}>
        <span className="truncate">{String((liveTags["IO 域_19"] ?? liveTags["IO 域_19"] ?? liveTags["ProductionCount.Actual.Shift_B_Current_JPH"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_20 */}
      <div title={String((liveTags["IO 域_20"] ?? liveTags["IO 域_20"] ?? liveTags["ProductionCount.Actual.Shift_B_Delta_of_production"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '705px', top: '621px', width: '132px', height: '46px' }}>
        <span className="truncate">{String((liveTags["IO 域_20"] ?? liveTags["IO 域_20"] ?? liveTags["ProductionCount.Actual.Shift_B_Delta_of_production"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_22 */}
      <div title={String((liveTags["IO 域_22"] ?? liveTags["IO 域_22"] ?? liveTags["ProductionCount.Actual.Shift_B_Plan_Production_Count"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '705px', top: '552px', width: '132px', height: '46px' }}>
        <span className="truncate">{String((liveTags["IO 域_22"] ?? liveTags["IO 域_22"] ?? liveTags["ProductionCount.Actual.Shift_B_Plan_Production_Count"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_162 */}
      <div title={String((liveTags["IO 域_162"] ?? liveTags["IO 域_162"] ?? liveTags["ProductionCount.Target.Total_Shift_A"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '14px', top: '552px', width: '132px', height: '46px' }}>
        <span className="truncate">{String((liveTags["IO 域_162"] ?? liveTags["IO 域_162"] ?? liveTags["ProductionCount.Target.Total_Shift_A"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_171 */}
      <div title={String((liveTags["IO 域_171"] ?? liveTags["IO 域_171"] ?? liveTags["ProductionCount.Actual.Total_Shift_A"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '148px', top: '552px', width: '132px', height: '46px' }}>
        <span className="truncate">{String((liveTags["IO 域_171"] ?? liveTags["IO 域_171"] ?? liveTags["ProductionCount.Actual.Total_Shift_A"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_164 */}
      <div title={String((liveTags["IO 域_164"] ?? liveTags["IO 域_164"] ?? liveTags["ProductionCount.Actual.Shift_A_Loss_In_Sec"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '148px', top: '621px', width: '132px', height: '46px' }}>
        <span className="truncate">{String((liveTags["IO 域_164"] ?? liveTags["IO 域_164"] ?? liveTags["ProductionCount.Actual.Shift_A_Loss_In_Sec"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_3 */}
      <div title={String((liveTags["IO 域_3"] ?? liveTags["IO 域_3"] ?? liveTags["ProductionCount.Actual.Shift_A_Current_JPH"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '14px', top: '621px', width: '132px', height: '46px' }}>
        <span className="truncate">{String((liveTags["IO 域_3"] ?? liveTags["IO 域_3"] ?? liveTags["ProductionCount.Actual.Shift_A_Current_JPH"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_161 */}
      <div title={String((liveTags["IO 域_161"] ?? liveTags["IO 域_161"] ?? liveTags["ProductionCount.Actual.Shift_A_Delta_of_production"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '281px', top: '621px', width: '132px', height: '46px' }}>
        <span className="truncate">{String((liveTags["IO 域_161"] ?? liveTags["IO 域_161"] ?? liveTags["ProductionCount.Actual.Shift_A_Delta_of_production"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_50 */}
      <div title={String((liveTags["IO 域_50"] ?? liveTags["IO 域_50"] ?? liveTags["ProductionCount.Actual.Shift_A_Plan_Production_Count"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '281px', top: '552px', width: '132px', height: '46px' }}>
        <span className="truncate">{String((liveTags["IO 域_50"] ?? liveTags["IO 域_50"] ?? liveTags["ProductionCount.Actual.Shift_A_Plan_Production_Count"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_82 */}
      <div title={String((liveTags["IO 域_82"] ?? liveTags["IO 域_82"] ?? liveTags["Production_ShiftC_Hour.1_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '864px', top: '217px', width: '106px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_82"] ?? liveTags["IO 域_82"] ?? liveTags["Production_ShiftC_Hour.1_Time"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Casella di testo_21 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '864px', top: '183px', width: '106px', height: '34px' }}>
        <span className="truncate font-sans">Casella di testo 21</span>
      </div>
      {/* Process Value IOField: IO 域_86 */}
      <div title={String((liveTags["IO 域_86"] ?? liveTags["IO 域_86"] ?? liveTags["Production_ShiftC_Hour.2_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '864px', top: '252px', width: '106px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_86"] ?? liveTags["IO 域_86"] ?? liveTags["Production_ShiftC_Hour.2_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_90 */}
      <div title={String((liveTags["IO 域_90"] ?? liveTags["IO 域_90"] ?? liveTags["Production_ShiftC_Hour.3_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '864px', top: '287px', width: '106px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_90"] ?? liveTags["IO 域_90"] ?? liveTags["Production_ShiftC_Hour.3_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_95 */}
      <div title={String((liveTags["IO 域_95"] ?? liveTags["IO 域_95"] ?? liveTags["Production_ShiftC_Hour.4_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '864px', top: '323px', width: '106px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_95"] ?? liveTags["IO 域_95"] ?? liveTags["Production_ShiftC_Hour.4_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_120 */}
      <div title={String((liveTags["IO 域_120"] ?? liveTags["IO 域_120"] ?? liveTags["Production_ShiftC_Hour.5_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '864px', top: '359px', width: '106px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_120"] ?? liveTags["IO 域_120"] ?? liveTags["Production_ShiftC_Hour.5_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_124 */}
      <div title={String((liveTags["IO 域_124"] ?? liveTags["IO 域_124"] ?? liveTags["Production_ShiftC_Hour.6_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '864px', top: '394px', width: '106px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_124"] ?? liveTags["IO 域_124"] ?? liveTags["Production_ShiftC_Hour.6_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_46 */}
      <div title={String((liveTags["IO 域_46"] ?? liveTags["IO 域_46"] ?? liveTags["Production_ShiftC_Hour.7_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '864px', top: '429px', width: '106px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_46"] ?? liveTags["IO 域_46"] ?? liveTags["Production_ShiftC_Hour.7_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_51 */}
      <div title={String((liveTags["IO 域_51"] ?? liveTags["IO 域_51"] ?? liveTags["Production_ShiftC_Hour.8_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '864px', top: '464px', width: '106px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_51"] ?? liveTags["IO 域_51"] ?? liveTags["Production_ShiftC_Hour.8_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_25 */}
      <div title={String((liveTags["IO 域_25"] ?? liveTags["IO 域_25"] ?? liveTags["Production_ShiftB_Hour.1_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '438px', top: '217px', width: '106px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_25"] ?? liveTags["IO 域_25"] ?? liveTags["Production_ShiftB_Hour.1_Time"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Casella di testo_8 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '438px', top: '183px', width: '106px', height: '34px' }}>
        <span className="truncate font-sans">Casella di testo 8</span>
      </div>
      {/* Process Value IOField: IO 域_29 */}
      <div title={String((liveTags["IO 域_29"] ?? liveTags["IO 域_29"] ?? liveTags["Production_ShiftB_Hour.2_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '438px', top: '252px', width: '106px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_29"] ?? liveTags["IO 域_29"] ?? liveTags["Production_ShiftB_Hour.2_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_33 */}
      <div title={String((liveTags["IO 域_33"] ?? liveTags["IO 域_33"] ?? liveTags["Production_ShiftB_Hour.3_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '438px', top: '287px', width: '106px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_33"] ?? liveTags["IO 域_33"] ?? liveTags["Production_ShiftB_Hour.3_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_37 */}
      <div title={String((liveTags["IO 域_37"] ?? liveTags["IO 域_37"] ?? liveTags["Production_ShiftB_Hour.4_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '438px', top: '323px', width: '106px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_37"] ?? liveTags["IO 域_37"] ?? liveTags["Production_ShiftB_Hour.4_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_41 */}
      <div title={String((liveTags["IO 域_41"] ?? liveTags["IO 域_41"] ?? liveTags["Production_ShiftB_Hour.5_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '438px', top: '359px', width: '106px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_41"] ?? liveTags["IO 域_41"] ?? liveTags["Production_ShiftB_Hour.5_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_44 */}
      <div title={String((liveTags["IO 域_44"] ?? liveTags["IO 域_44"] ?? liveTags["Production_ShiftB_Hour.6_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '438px', top: '394px', width: '106px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_44"] ?? liveTags["IO 域_44"] ?? liveTags["Production_ShiftB_Hour.6_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_4 */}
      <div title={String((liveTags["IO 域_4"] ?? liveTags["IO 域_4"] ?? liveTags["Production_ShiftB_Hour.7_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '438px', top: '429px', width: '106px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_4"] ?? liveTags["IO 域_4"] ?? liveTags["Production_ShiftB_Hour.7_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_8 */}
      <div title={String((liveTags["IO 域_8"] ?? liveTags["IO 域_8"] ?? liveTags["Production_ShiftB_Hour.8_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '438px', top: '464px', width: '106px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_8"] ?? liveTags["IO 域_8"] ?? liveTags["Production_ShiftB_Hour.8_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_12 */}
      <div title={String((liveTags["IO 域_12"] ?? liveTags["IO 域_12"] ?? liveTags["Production_ShiftB_Hour.9_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '438px', top: '499px', width: '106px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_12"] ?? liveTags["IO 域_12"] ?? liveTags["Production_ShiftB_Hour.9_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_76 */}
      <div title={String((liveTags["IO 域_76"] ?? liveTags["IO 域_76"] ?? liveTags["Production_ShiftA_Hour.1_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '14px', top: '217px', width: '106px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_76"] ?? liveTags["IO 域_76"] ?? liveTags["Production_ShiftA_Hour.1_Time"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Casella di testo_43 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '14px', top: '183px', width: '106px', height: '34px' }}>
        <span className="truncate font-sans">Casella di testo 43</span>
      </div>
      {/* Process Value IOField: IO 域_57 */}
      <div title={String((liveTags["IO 域_57"] ?? liveTags["IO 域_57"] ?? liveTags["Production_ShiftA_Hour.2_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '14px', top: '252px', width: '106px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_57"] ?? liveTags["IO 域_57"] ?? liveTags["Production_ShiftA_Hour.2_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_65 */}
      <div title={String((liveTags["IO 域_65"] ?? liveTags["IO 域_65"] ?? liveTags["Production_ShiftA_Hour.3_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '14px', top: '287px', width: '106px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_65"] ?? liveTags["IO 域_65"] ?? liveTags["Production_ShiftA_Hour.3_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_74 */}
      <div title={String((liveTags["IO 域_74"] ?? liveTags["IO 域_74"] ?? liveTags["Production_ShiftA_Hour.4_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '14px', top: '323px', width: '106px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_74"] ?? liveTags["IO 域_74"] ?? liveTags["Production_ShiftA_Hour.4_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_103 */}
      <div title={String((liveTags["IO 域_103"] ?? liveTags["IO 域_103"] ?? liveTags["Production_ShiftA_Hour.5_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '14px', top: '359px', width: '106px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_103"] ?? liveTags["IO 域_103"] ?? liveTags["Production_ShiftA_Hour.5_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_107 */}
      <div title={String((liveTags["IO 域_107"] ?? liveTags["IO 域_107"] ?? liveTags["Production_ShiftA_Hour.6_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '14px', top: '394px', width: '106px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_107"] ?? liveTags["IO 域_107"] ?? liveTags["Production_ShiftA_Hour.6_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_111 */}
      <div title={String((liveTags["IO 域_111"] ?? liveTags["IO 域_111"] ?? liveTags["Production_ShiftA_Hour.7_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '14px', top: '429px', width: '106px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_111"] ?? liveTags["IO 域_111"] ?? liveTags["Production_ShiftA_Hour.7_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_115 */}
      <div title={String((liveTags["IO 域_115"] ?? liveTags["IO 域_115"] ?? liveTags["Production_ShiftA_Hour.8_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '14px', top: '464px', width: '106px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_115"] ?? liveTags["IO 域_115"] ?? liveTags["Production_ShiftA_Hour.8_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_101 */}
      <div title={String((liveTags["IO 域_101"] ?? liveTags["IO 域_101"] ?? liveTags["Production_ShiftA_Hour.9_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '14px', top: '499px', width: '106px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_101"] ?? liveTags["IO 域_101"] ?? liveTags["Production_ShiftA_Hour.9_Time"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Casella di testo_55 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '440px', top: '70px', width: '176px', height: '19px' }}>
        <span className="truncate font-sans">Casella di testo 55</span>
      </div>
      {/* Diagnostic Row: Casella di testo_53 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '620px', top: '70px', width: '176px', height: '19px' }}>
        <span className="truncate font-sans">Casella di testo 53</span>
      </div>
      {/* Diagnostic Row: Casella di testo_16 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '801px', top: '70px', width: '176px', height: '19px' }}>
        <span className="truncate font-sans">Casella di testo 16</span>
      </div>
      {/* Diagnostic Row: Casella di testo_7 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '983px', top: '69px', width: '176px', height: '19px' }}>
        <span className="truncate font-sans">Casella di testo 7</span>
      </div>
      {/* Process Value IOField: IO 域_83 */}
      <div title={String((liveTags["IO 域_83"] ?? liveTags["IO 域_83"] ?? liveTags["Data_block_1.test"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '972px', top: '217px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_83"] ?? liveTags["IO 域_83"] ?? liveTags["Data_block_1.test"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_84 */}
      <div title={String((liveTags["IO 域_84"] ?? liveTags["IO 域_84"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1070px', top: '217px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_84"] ?? liveTags["IO 域_84"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_85 */}
      <div title={String((liveTags["IO 域_85"] ?? liveTags["IO 域_85"] ?? liveTags["ProductionCount.HourWiseCount.Shift_C_Hour_1_Delta"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1168px', top: '217px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_85"] ?? liveTags["IO 域_85"] ?? liveTags["ProductionCount.HourWiseCount.Shift_C_Hour_1_Delta"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Casella di testo_23 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '972px', top: '183px', width: '96px', height: '34px' }}>
        <span className="truncate font-sans">Casella di testo 23</span>
      </div>
      {/* Diagnostic Row: Casella di testo_24 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1070px', top: '183px', width: '96px', height: '34px' }}>
        <span className="truncate font-sans">Casella di testo 24</span>
      </div>
      {/* Diagnostic Row: Casella di testo_25 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1168px', top: '183px', width: '96px', height: '34px' }}>
        <span className="truncate font-sans">Casella di testo 25</span>
      </div>
      {/* Process Value IOField: IO 域_87 */}
      <div title={String((liveTags["IO 域_87"] ?? liveTags["IO 域_87"] ?? liveTags["ProductionCount.HourWiseCount.Shift_C_Hour_2_Total"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '972px', top: '252px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_87"] ?? liveTags["IO 域_87"] ?? liveTags["ProductionCount.HourWiseCount.Shift_C_Hour_2_Total"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_88 */}
      <div title={String((liveTags["IO 域_88"] ?? liveTags["IO 域_88"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1070px', top: '252px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_88"] ?? liveTags["IO 域_88"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_89 */}
      <div title={String((liveTags["IO 域_89"] ?? liveTags["IO 域_89"] ?? liveTags["ProductionCount.HourWiseCount.Shift_C_Hour_2_Delta"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1168px', top: '252px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_89"] ?? liveTags["IO 域_89"] ?? liveTags["ProductionCount.HourWiseCount.Shift_C_Hour_2_Delta"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_92 */}
      <div title={String((liveTags["IO 域_92"] ?? liveTags["IO 域_92"] ?? liveTags["ProductionCount.HourWiseCount.Shift_C_Hour_3_Total"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '972px', top: '287px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_92"] ?? liveTags["IO 域_92"] ?? liveTags["ProductionCount.HourWiseCount.Shift_C_Hour_3_Total"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_93 */}
      <div title={String((liveTags["IO 域_93"] ?? liveTags["IO 域_93"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1070px', top: '287px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_93"] ?? liveTags["IO 域_93"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_94 */}
      <div title={String((liveTags["IO 域_94"] ?? liveTags["IO 域_94"] ?? liveTags["ProductionCount.HourWiseCount.Shift_C_Hour_3_Delta"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1168px', top: '287px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_94"] ?? liveTags["IO 域_94"] ?? liveTags["ProductionCount.HourWiseCount.Shift_C_Hour_3_Delta"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_96 */}
      <div title={String((liveTags["IO 域_96"] ?? liveTags["IO 域_96"] ?? liveTags["ProductionCount.HourWiseCount.Shift_C_Hour_4_Total"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '972px', top: '323px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_96"] ?? liveTags["IO 域_96"] ?? liveTags["ProductionCount.HourWiseCount.Shift_C_Hour_4_Total"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_97 */}
      <div title={String((liveTags["IO 域_97"] ?? liveTags["IO 域_97"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1070px', top: '323px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_97"] ?? liveTags["IO 域_97"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_98 */}
      <div title={String((liveTags["IO 域_98"] ?? liveTags["IO 域_98"] ?? liveTags["ProductionCount.HourWiseCount.Shift_C_Hour_4_Delta"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1168px', top: '323px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_98"] ?? liveTags["IO 域_98"] ?? liveTags["ProductionCount.HourWiseCount.Shift_C_Hour_4_Delta"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_122 */}
      <div title={String((liveTags["IO 域_122"] ?? liveTags["IO 域_122"] ?? liveTags["ProductionCount.HourWiseCount.Shift_C_Hour_5_Total"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '972px', top: '359px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_122"] ?? liveTags["IO 域_122"] ?? liveTags["ProductionCount.HourWiseCount.Shift_C_Hour_5_Total"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_123 */}
      <div title={String((liveTags["IO 域_123"] ?? liveTags["IO 域_123"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1070px', top: '359px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_123"] ?? liveTags["IO 域_123"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_81 */}
      <div title={String((liveTags["IO 域_81"] ?? liveTags["IO 域_81"] ?? liveTags["ProductionCount.HourWiseCount.Shift_C_Hour_5_Delta"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1168px', top: '359px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_81"] ?? liveTags["IO 域_81"] ?? liveTags["ProductionCount.HourWiseCount.Shift_C_Hour_5_Delta"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_80 */}
      <div title={String((liveTags["IO 域_80"] ?? liveTags["IO 域_80"] ?? liveTags["ProductionCount.HourWiseCount.Shift_C_Hour_6_Total"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '972px', top: '394px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_80"] ?? liveTags["IO 域_80"] ?? liveTags["ProductionCount.HourWiseCount.Shift_C_Hour_6_Total"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_78 */}
      <div title={String((liveTags["IO 域_78"] ?? liveTags["IO 域_78"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1070px', top: '394px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_78"] ?? liveTags["IO 域_78"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_45 */}
      <div title={String((liveTags["IO 域_45"] ?? liveTags["IO 域_45"] ?? liveTags["ProductionCount.HourWiseCount.Shift_C_Hour_6_Delta"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1168px', top: '394px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_45"] ?? liveTags["IO 域_45"] ?? liveTags["ProductionCount.HourWiseCount.Shift_C_Hour_6_Delta"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_47 */}
      <div title={String((liveTags["IO 域_47"] ?? liveTags["IO 域_47"] ?? liveTags["ProductionCount.HourWiseCount.Shift_C_Hour_7_Total"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '972px', top: '429px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_47"] ?? liveTags["IO 域_47"] ?? liveTags["ProductionCount.HourWiseCount.Shift_C_Hour_7_Total"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_48 */}
      <div title={String((liveTags["IO 域_48"] ?? liveTags["IO 域_48"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1070px', top: '429px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_48"] ?? liveTags["IO 域_48"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_49 */}
      <div title={String((liveTags["IO 域_49"] ?? liveTags["IO 域_49"] ?? liveTags["ProductionCount.HourWiseCount.Shift_C_Hour_7_Delta"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1168px', top: '429px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_49"] ?? liveTags["IO 域_49"] ?? liveTags["ProductionCount.HourWiseCount.Shift_C_Hour_7_Delta"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_52 */}
      <div title={String((liveTags["IO 域_52"] ?? liveTags["IO 域_52"] ?? liveTags["ProductionCount.HourWiseCount.Shift_C_Hour_8_Total"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '972px', top: '464px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_52"] ?? liveTags["IO 域_52"] ?? liveTags["ProductionCount.HourWiseCount.Shift_C_Hour_8_Total"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_53 */}
      <div title={String((liveTags["IO 域_53"] ?? liveTags["IO 域_53"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1070px', top: '464px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_53"] ?? liveTags["IO 域_53"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_54 */}
      <div title={String((liveTags["IO 域_54"] ?? liveTags["IO 域_54"] ?? liveTags["ProductionCount.HourWiseCount.Shift_C_Hour_8_Delta"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1168px', top: '464px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_54"] ?? liveTags["IO 域_54"] ?? liveTags["ProductionCount.HourWiseCount.Shift_C_Hour_8_Delta"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_26 */}
      <div title={String((liveTags["IO 域_26"] ?? liveTags["IO 域_26"] ?? liveTags["ProductionCount.HourWiseCount.Shift_B_Hour_1_Total"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '546px', top: '217px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_26"] ?? liveTags["IO 域_26"] ?? liveTags["ProductionCount.HourWiseCount.Shift_B_Hour_1_Total"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_27 */}
      <div title={String((liveTags["IO 域_27"] ?? liveTags["IO 域_27"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '644px', top: '217px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_27"] ?? liveTags["IO 域_27"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_28 */}
      <div title={String((liveTags["IO 域_28"] ?? liveTags["IO 域_28"] ?? liveTags["ProductionCount.HourWiseCount.Shift_B_Hour_1_Delta"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '742px', top: '217px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_28"] ?? liveTags["IO 域_28"] ?? liveTags["ProductionCount.HourWiseCount.Shift_B_Hour_1_Delta"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Casella di testo_9 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '546px', top: '183px', width: '96px', height: '34px' }}>
        <span className="truncate font-sans">Casella di testo 9</span>
      </div>
      {/* Diagnostic Row: Casella di testo_10 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '644px', top: '183px', width: '96px', height: '34px' }}>
        <span className="truncate font-sans">Casella di testo 10</span>
      </div>
      {/* Diagnostic Row: Casella di testo_12 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '742px', top: '183px', width: '96px', height: '34px' }}>
        <span className="truncate font-sans">Casella di testo 12</span>
      </div>
      {/* Process Value IOField: IO 域_30 */}
      <div title={String((liveTags["IO 域_30"] ?? liveTags["IO 域_30"] ?? liveTags["ProductionCount.HourWiseCount.Shift_B_Hour_2_Total"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '546px', top: '252px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_30"] ?? liveTags["IO 域_30"] ?? liveTags["ProductionCount.HourWiseCount.Shift_B_Hour_2_Total"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_31 */}
      <div title={String((liveTags["IO 域_31"] ?? liveTags["IO 域_31"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '644px', top: '252px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_31"] ?? liveTags["IO 域_31"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_32 */}
      <div title={String((liveTags["IO 域_32"] ?? liveTags["IO 域_32"] ?? liveTags["ProductionCount.HourWiseCount.Shift_B_Hour_2_Delta"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '742px', top: '252px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_32"] ?? liveTags["IO 域_32"] ?? liveTags["ProductionCount.HourWiseCount.Shift_B_Hour_2_Delta"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_34 */}
      <div title={String((liveTags["IO 域_34"] ?? liveTags["IO 域_34"] ?? liveTags["ProductionCount.HourWiseCount.Shift_B_Hour_3_Total"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '546px', top: '287px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_34"] ?? liveTags["IO 域_34"] ?? liveTags["ProductionCount.HourWiseCount.Shift_B_Hour_3_Total"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_35 */}
      <div title={String((liveTags["IO 域_35"] ?? liveTags["IO 域_35"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '644px', top: '287px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_35"] ?? liveTags["IO 域_35"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_36 */}
      <div title={String((liveTags["IO 域_36"] ?? liveTags["IO 域_36"] ?? liveTags["ProductionCount.HourWiseCount.Shift_B_Hour_3_Delta"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '742px', top: '287px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_36"] ?? liveTags["IO 域_36"] ?? liveTags["ProductionCount.HourWiseCount.Shift_B_Hour_3_Delta"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_38 */}
      <div title={String((liveTags["IO 域_38"] ?? liveTags["IO 域_38"] ?? liveTags["ProductionCount.HourWiseCount.Shift_B_Hour_4_Total"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '546px', top: '323px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_38"] ?? liveTags["IO 域_38"] ?? liveTags["ProductionCount.HourWiseCount.Shift_B_Hour_4_Total"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_39 */}
      <div title={String((liveTags["IO 域_39"] ?? liveTags["IO 域_39"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '644px', top: '323px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_39"] ?? liveTags["IO 域_39"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_40 */}
      <div title={String((liveTags["IO 域_40"] ?? liveTags["IO 域_40"] ?? liveTags["ProductionCount.HourWiseCount.Shift_B_Hour_4_Delta"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '742px', top: '323px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_40"] ?? liveTags["IO 域_40"] ?? liveTags["ProductionCount.HourWiseCount.Shift_B_Hour_4_Delta"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_42 */}
      <div title={String((liveTags["IO 域_42"] ?? liveTags["IO 域_42"] ?? liveTags["ProductionCount.HourWiseCount.Shift_B_Hour_5_Total"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '546px', top: '359px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_42"] ?? liveTags["IO 域_42"] ?? liveTags["ProductionCount.HourWiseCount.Shift_B_Hour_5_Total"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_43 */}
      <div title={String((liveTags["IO 域_43"] ?? liveTags["IO 域_43"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '644px', top: '359px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_43"] ?? liveTags["IO 域_43"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_24 */}
      <div title={String((liveTags["IO 域_24"] ?? liveTags["IO 域_24"] ?? liveTags["ProductionCount.HourWiseCount.Shift_B_Hour_5_Delta"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '742px', top: '359px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_24"] ?? liveTags["IO 域_24"] ?? liveTags["ProductionCount.HourWiseCount.Shift_B_Hour_5_Delta"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_23 */}
      <div title={String((liveTags["IO 域_23"] ?? liveTags["IO 域_23"] ?? liveTags["ProductionCount.HourWiseCount.Shift_B_Hour_6_Total"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '546px', top: '394px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_23"] ?? liveTags["IO 域_23"] ?? liveTags["ProductionCount.HourWiseCount.Shift_B_Hour_6_Total"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_21 */}
      <div title={String((liveTags["IO 域_21"] ?? liveTags["IO 域_21"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '644px', top: '394px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_21"] ?? liveTags["IO 域_21"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_2 */}
      <div title={String((liveTags["IO 域_2"] ?? liveTags["IO 域_2"] ?? liveTags["ProductionCount.HourWiseCount.Shift_B_Hour_6_Delta"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '742px', top: '394px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_2"] ?? liveTags["IO 域_2"] ?? liveTags["ProductionCount.HourWiseCount.Shift_B_Hour_6_Delta"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_5 */}
      <div title={String((liveTags["IO 域_5"] ?? liveTags["IO 域_5"] ?? liveTags["ProductionCount.HourWiseCount.Shift_B_Hour_7_Total"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '546px', top: '429px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_5"] ?? liveTags["IO 域_5"] ?? liveTags["ProductionCount.HourWiseCount.Shift_B_Hour_7_Total"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_6 */}
      <div title={String((liveTags["IO 域_6"] ?? liveTags["IO 域_6"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '644px', top: '429px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_6"] ?? liveTags["IO 域_6"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_7 */}
      <div title={String((liveTags["IO 域_7"] ?? liveTags["IO 域_7"] ?? liveTags["ProductionCount.HourWiseCount.Shift_B_Hour_7_Delta"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '742px', top: '429px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_7"] ?? liveTags["IO 域_7"] ?? liveTags["ProductionCount.HourWiseCount.Shift_B_Hour_7_Delta"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_9 */}
      <div title={String((liveTags["IO 域_9"] ?? liveTags["IO 域_9"] ?? liveTags["ProductionCount.HourWiseCount.Shift_B_Hour_8_Total"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '546px', top: '464px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_9"] ?? liveTags["IO 域_9"] ?? liveTags["ProductionCount.HourWiseCount.Shift_B_Hour_8_Total"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_10 */}
      <div title={String((liveTags["IO 域_10"] ?? liveTags["IO 域_10"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '644px', top: '464px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_10"] ?? liveTags["IO 域_10"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_11 */}
      <div title={String((liveTags["IO 域_11"] ?? liveTags["IO 域_11"] ?? liveTags["ProductionCount.HourWiseCount.Shift_B_Hour_8_Delta"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '742px', top: '464px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_11"] ?? liveTags["IO 域_11"] ?? liveTags["ProductionCount.HourWiseCount.Shift_B_Hour_8_Delta"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_13 */}
      <div title={String((liveTags["IO 域_13"] ?? liveTags["IO 域_13"] ?? liveTags["ProductionCount.HourWiseCount.Shift_B_Hour_9_Total"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '546px', top: '499px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_13"] ?? liveTags["IO 域_13"] ?? liveTags["ProductionCount.HourWiseCount.Shift_B_Hour_9_Total"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_14 */}
      <div title={String((liveTags["IO 域_14"] ?? liveTags["IO 域_14"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '644px', top: '499px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_14"] ?? liveTags["IO 域_14"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_15 */}
      <div title={String((liveTags["IO 域_15"] ?? liveTags["IO 域_15"] ?? liveTags["ProductionCount.HourWiseCount.Shift_B_Hour_9_Delta"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '742px', top: '499px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_15"] ?? liveTags["IO 域_15"] ?? liveTags["ProductionCount.HourWiseCount.Shift_B_Hour_9_Delta"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_77 */}
      <div title={String((liveTags["IO 域_77"] ?? liveTags["IO 域_77"] ?? liveTags["ProductionCount.HourWiseCount.Shift_A_Hour_1_Total"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '122px', top: '217px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_77"] ?? liveTags["IO 域_77"] ?? liveTags["ProductionCount.HourWiseCount.Shift_A_Hour_1_Total"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_55 */}
      <div title={String((liveTags["IO 域_55"] ?? liveTags["IO 域_55"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '220px', top: '217px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_55"] ?? liveTags["IO 域_55"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_56 */}
      <div title={String((liveTags["IO 域_56"] ?? liveTags["IO 域_56"] ?? liveTags["ProductionCount.HourWiseCount.Shift_A_Hour_1_Delta"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '318px', top: '217px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_56"] ?? liveTags["IO 域_56"] ?? liveTags["ProductionCount.HourWiseCount.Shift_A_Hour_1_Delta"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Casella di testo_49 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '122px', top: '183px', width: '96px', height: '34px' }}>
        <span className="truncate font-sans">Casella di testo 49</span>
      </div>
      {/* Diagnostic Row: Casella di testo_27 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '220px', top: '183px', width: '96px', height: '34px' }}>
        <span className="truncate font-sans">Casella di testo 27</span>
      </div>
      {/* Diagnostic Row: Casella di testo_28 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '318px', top: '183px', width: '96px', height: '34px' }}>
        <span className="truncate font-sans">Casella di testo 28</span>
      </div>
      {/* Process Value IOField: IO 域_60 */}
      <div title={String((liveTags["IO 域_60"] ?? liveTags["IO 域_60"] ?? liveTags["ProductionCount.HourWiseCount.Shift_A_Hour_2_Total"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '122px', top: '252px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_60"] ?? liveTags["IO 域_60"] ?? liveTags["ProductionCount.HourWiseCount.Shift_A_Hour_2_Total"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_61 */}
      <div title={String((liveTags["IO 域_61"] ?? liveTags["IO 域_61"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '220px', top: '252px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_61"] ?? liveTags["IO 域_61"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_62 */}
      <div title={String((liveTags["IO 域_62"] ?? liveTags["IO 域_62"] ?? liveTags["ProductionCount.HourWiseCount.Shift_A_Hour_2_Delta"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '318px', top: '252px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_62"] ?? liveTags["IO 域_62"] ?? liveTags["ProductionCount.HourWiseCount.Shift_A_Hour_2_Delta"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_67 */}
      <div title={String((liveTags["IO 域_67"] ?? liveTags["IO 域_67"] ?? liveTags["ProductionCount.HourWiseCount.Shift_A_Hour_3_Total"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '122px', top: '287px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_67"] ?? liveTags["IO 域_67"] ?? liveTags["ProductionCount.HourWiseCount.Shift_A_Hour_3_Total"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_70 */}
      <div title={String((liveTags["IO 域_70"] ?? liveTags["IO 域_70"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '220px', top: '287px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_70"] ?? liveTags["IO 域_70"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_73 */}
      <div title={String((liveTags["IO 域_73"] ?? liveTags["IO 域_73"] ?? liveTags["ProductionCount.HourWiseCount.Shift_A_Hour_3_Delta"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '318px', top: '287px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_73"] ?? liveTags["IO 域_73"] ?? liveTags["ProductionCount.HourWiseCount.Shift_A_Hour_3_Delta"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_75 */}
      <div title={String((liveTags["IO 域_75"] ?? liveTags["IO 域_75"] ?? liveTags["ProductionCount.HourWiseCount.Shift_A_Hour_4_Total"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '122px', top: '323px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_75"] ?? liveTags["IO 域_75"] ?? liveTags["ProductionCount.HourWiseCount.Shift_A_Hour_4_Total"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_99 */}
      <div title={String((liveTags["IO 域_99"] ?? liveTags["IO 域_99"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '220px', top: '323px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_99"] ?? liveTags["IO 域_99"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_100 */}
      <div title={String((liveTags["IO 域_100"] ?? liveTags["IO 域_100"] ?? liveTags["ProductionCount.HourWiseCount.Shift_A_Hour_4_Delta"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '318px', top: '323px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_100"] ?? liveTags["IO 域_100"] ?? liveTags["ProductionCount.HourWiseCount.Shift_A_Hour_4_Delta"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_104 */}
      <div title={String((liveTags["IO 域_104"] ?? liveTags["IO 域_104"] ?? liveTags["ProductionCount.HourWiseCount.Shift_A_Hour_5_Total"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '122px', top: '359px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_104"] ?? liveTags["IO 域_104"] ?? liveTags["ProductionCount.HourWiseCount.Shift_A_Hour_5_Total"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_105 */}
      <div title={String((liveTags["IO 域_105"] ?? liveTags["IO 域_105"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '220px', top: '359px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_105"] ?? liveTags["IO 域_105"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_106 */}
      <div title={String((liveTags["IO 域_106"] ?? liveTags["IO 域_106"] ?? liveTags["ProductionCount.HourWiseCount.Shift_A_Hour_5_Delta"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '318px', top: '359px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_106"] ?? liveTags["IO 域_106"] ?? liveTags["ProductionCount.HourWiseCount.Shift_A_Hour_5_Delta"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_108 */}
      <div title={String((liveTags["IO 域_108"] ?? liveTags["IO 域_108"] ?? liveTags["ProductionCount.HourWiseCount.Shift_A_Hour_6_Total"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '122px', top: '394px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_108"] ?? liveTags["IO 域_108"] ?? liveTags["ProductionCount.HourWiseCount.Shift_A_Hour_6_Total"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_109 */}
      <div title={String((liveTags["IO 域_109"] ?? liveTags["IO 域_109"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '220px', top: '394px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_109"] ?? liveTags["IO 域_109"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_110 */}
      <div title={String((liveTags["IO 域_110"] ?? liveTags["IO 域_110"] ?? liveTags["ProductionCount.HourWiseCount.Shift_A_Hour_6_Delta"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '318px', top: '394px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_110"] ?? liveTags["IO 域_110"] ?? liveTags["ProductionCount.HourWiseCount.Shift_A_Hour_6_Delta"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_112 */}
      <div title={String((liveTags["IO 域_112"] ?? liveTags["IO 域_112"] ?? liveTags["ProductionCount.HourWiseCount.Shift_A_Hour_7_Total"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '122px', top: '429px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_112"] ?? liveTags["IO 域_112"] ?? liveTags["ProductionCount.HourWiseCount.Shift_A_Hour_7_Total"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_113 */}
      <div title={String((liveTags["IO 域_113"] ?? liveTags["IO 域_113"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '220px', top: '429px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_113"] ?? liveTags["IO 域_113"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_114 */}
      <div title={String((liveTags["IO 域_114"] ?? liveTags["IO 域_114"] ?? liveTags["ProductionCount.HourWiseCount.Shift_A_Hour_7_Delta"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '318px', top: '429px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_114"] ?? liveTags["IO 域_114"] ?? liveTags["ProductionCount.HourWiseCount.Shift_A_Hour_7_Delta"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_116 */}
      <div title={String((liveTags["IO 域_116"] ?? liveTags["IO 域_116"] ?? liveTags["ProductionCount.HourWiseCount.Shift_A_Hour_8_Total"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '122px', top: '464px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_116"] ?? liveTags["IO 域_116"] ?? liveTags["ProductionCount.HourWiseCount.Shift_A_Hour_8_Total"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_117 */}
      <div title={String((liveTags["IO 域_117"] ?? liveTags["IO 域_117"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '220px', top: '464px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_117"] ?? liveTags["IO 域_117"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_118 */}
      <div title={String((liveTags["IO 域_118"] ?? liveTags["IO 域_118"] ?? liveTags["ProductionCount.HourWiseCount.Shift_A_Hour_8_Delta"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '318px', top: '464px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_118"] ?? liveTags["IO 域_118"] ?? liveTags["ProductionCount.HourWiseCount.Shift_A_Hour_8_Delta"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_102 */}
      <div title={String((liveTags["IO 域_102"] ?? liveTags["IO 域_102"] ?? liveTags["ProductionCount.HourWiseCount.Shift_A_Hour_9_Total"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '122px', top: '499px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_102"] ?? liveTags["IO 域_102"] ?? liveTags["ProductionCount.HourWiseCount.Shift_A_Hour_9_Total"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_119 */}
      <div title={String((liveTags["IO 域_119"] ?? liveTags["IO 域_119"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '220px', top: '499px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_119"] ?? liveTags["IO 域_119"] ?? liveTags["ProductionCount.Target.Hourly_JPH_Target"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_121 */}
      <div title={String((liveTags["IO 域_121"] ?? liveTags["IO 域_121"] ?? liveTags["ProductionCount.HourWiseCount.Shift_A_Hour_9_Delta"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '318px', top: '499px', width: '96px', height: '34px' }}>
        <span className="truncate">{String((liveTags["IO 域_121"] ?? liveTags["IO 域_121"] ?? liveTags["ProductionCount.HourWiseCount.Shift_A_Hour_9_Delta"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Casella di testo_15 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '864px', top: '535px', width: '132px', height: '17px' }}>
        <span className="truncate font-sans">Casella di testo 15</span>
      </div>
      {/* Diagnostic Row: Casella di testo_17 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '998px', top: '535px', width: '132px', height: '17px' }}>
        <span className="truncate font-sans">Casella di testo 17</span>
      </div>
      {/* Diagnostic Row: Casella di testo_18 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '998px', top: '602px', width: '132px', height: '17px' }}>
        <span className="truncate font-sans">Casella di testo 18</span>
      </div>
      {/* Diagnostic Row: Casella di testo_19 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '864px', top: '602px', width: '132px', height: '17px' }}>
        <span className="truncate font-sans">Casella di testo 19</span>
      </div>
      {/* Diagnostic Row: Casella di testo_20 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1131px', top: '602px', width: '132px', height: '17px' }}>
        <span className="truncate font-sans">Casella di testo 20</span>
      </div>
      {/* Diagnostic Row: Casella di testo_29 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1131px', top: '535px', width: '132px', height: '17px' }}>
        <span className="truncate font-sans">Casella di testo 29</span>
      </div>
      {/* Diagnostic Row: Casella di testo_2 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '438px', top: '535px', width: '132px', height: '17px' }}>
        <span className="truncate font-sans">Casella di testo 2</span>
      </div>
      {/* Diagnostic Row: Casella di testo_3 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '572px', top: '535px', width: '132px', height: '17px' }}>
        <span className="truncate font-sans">Casella di testo 3</span>
      </div>
      {/* Diagnostic Row: Casella di testo_4 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '572px', top: '602px', width: '132px', height: '17px' }}>
        <span className="truncate font-sans">Casella di testo 4</span>
      </div>
      {/* Diagnostic Row: Casella di testo_5 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '438px', top: '602px', width: '132px', height: '17px' }}>
        <span className="truncate font-sans">Casella di testo 5</span>
      </div>
      {/* Diagnostic Row: Casella di testo_6 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '705px', top: '602px', width: '132px', height: '17px' }}>
        <span className="truncate font-sans">Casella di testo 6</span>
      </div>
      {/* Diagnostic Row: Casella di testo_13 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '705px', top: '535px', width: '132px', height: '17px' }}>
        <span className="truncate font-sans">Casella di testo 13</span>
      </div>
      {/* Diagnostic Row: Casella di testo_69 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '14px', top: '535px', width: '132px', height: '17px' }}>
        <span className="truncate font-sans">Casella di testo 69</span>
      </div>
      {/* Diagnostic Row: Casella di testo_72 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '148px', top: '535px', width: '132px', height: '17px' }}>
        <span className="truncate font-sans">Casella di testo 72</span>
      </div>
      {/* Diagnostic Row: Casella di testo_70 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '148px', top: '602px', width: '132px', height: '17px' }}>
        <span className="truncate font-sans">Casella di testo 70</span>
      </div>
      {/* Diagnostic Row: Casella di testo_11 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '14px', top: '602px', width: '132px', height: '17px' }}>
        <span className="truncate font-sans">Casella di testo 11</span>
      </div>
      {/* Diagnostic Row: Casella di testo_68 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '281px', top: '602px', width: '132px', height: '17px' }}>
        <span className="truncate font-sans">Casella di testo 68</span>
      </div>
      {/* Diagnostic Row: Casella di testo_22 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[9px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '281px', top: '535px', width: '132px', height: '17px' }}>
        <span className="truncate font-sans">Casella di testo 22</span>
      </div>
      {/* Live OPC UA Status Badge */}
      <div className="absolute bottom-1 right-2 z-30 px-2 py-0.5 rounded bg-slate-900/80 text-emerald-300 text-[10px] font-mono border border-emerald-500/40 flex items-center gap-2">
        <span>OPC UA Live: {opcUaCount} tags</span>
      </div>
    </div>
  );
}

export default ProductionCountComponent;
