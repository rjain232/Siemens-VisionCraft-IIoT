import React, { useState, useEffect, useRef } from 'react';

function ProductionCountSummaryComponent({ apiBaseUrl = '', wsBaseUrl = '', onNavigate = null } = {}) {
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
      ws.send(JSON.stringify({ type: 'SUBSCRIBE_OPCUA_TAGS', screen: "ProductionCountSummary", tags: ["Production_Station{0}.Target.Shift_A_Variant_1","Production_Station{0}.Actual.Shift_A_Variant_1","Production_Station{0}.Target.Shift_A_Variant_2","Production_Station{0}.Actual.Shift_A_Variant_2","Production_Station{0}.Target.Total_Shift_A","Production_Station{0}.Actual.Total_Shift_A","Production_Station{0}.Target.Shift_B_Variant_1","Production_Station{0}.Actual.Shift_B_Variant_1","Production_Station{0}.Target.Shift_B_Variant_2","Production_Station{0}.Actual.Shift_B_Variant_2","Production_Station{0}.Target.Total_Shift_B","Production_Station{0}.Actual.Total_Shift_B","Production_Station{0}.Target.Shift_C_Variant_1","Production_Station{0}.Actual.Shift_C_Variant_1","Production_Station{0}.Target.Shift_C_Variant_2","Production_Station{0}.Actual.Shift_C_Variant_2","Production_Station{0}.Target.Total_Shift_C","Production_Station{0}.Actual.Total_Shift_C","Production_Station{0}.Actual.Shift_A_Plan_Production_Count","Production_Station{0}.Actual.Shift_A_Delta_of_production","Production_Station{0}.Actual.Shift_B_Plan_Production_Count","Production_Station{0}.Actual.Shift_B_Delta_of_production","Production_Station{0}.Actual.Shift_C_Plan_Production_Count","Production_Station{0}.Actual.Shift_C_Delta_of_production","Production_Station{0}.TargetPrevious.Shift_A_Variant_1","Production_Station{0}.ActualPrevious.Shift_A_Variant_1","Production_Station{0}.TargetPrevious.Shift_A_Variant_2","Production_Station{0}.ActualPrevious.Shift_A_Variant_2","Production_Station{0}.TargetPrevious.Total_Shift_A","Production_Station{0}.ActualPrevious.Total_Shift_A","Production_Station{0}.TargetPrevious.Shift_B_Variant_1","Production_Station{0}.ActualPrevious.Shift_B_Variant_1","Production_Station{0}.TargetPrevious.Shift_B_Variant_2","Production_Station{0}.ActualPrevious.Shift_B_Variant_2","Production_Station{0}.TargetPrevious.Total_Shift_B","Production_Station{0}.ActualPrevious.Total_Shift_B","Production_Station{0}.TargetPrevious.Shift_C_Variant_1","Production_Station{0}.ActualPrevious.Shift_C_Variant_1","Production_Station{0}.TargetPrevious.Shift_C_Variant_2","Production_Station{0}.ActualPrevious.Shift_C_Variant_2","Production_Station{0}.TargetPrevious.Total_Shift_C","Production_Station{0}.ActualPrevious.Total_Shift_C","Production_Station{0}.ActualPrevious.Shift_A_Plan_Production_Count","Production_Station{0}.ActualPrevious.Shift_A_Delta_of_production","Production_Station{0}.ActualPrevious.Shift_B_Plan_Production_Count","Production_Station{0}.ActualPrevious.Shift_B_Delta_of_production","Production_Station{0}.ActualPrevious.Shift_C_Plan_Production_Count","Production_Station{0}.ActualPrevious.Shift_C_Delta_of_production"] }));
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
    <div className="relative bg-[#CED3D7] text-[#262221] font-sans border border-[#9CAFB7] shadow-2xl overflow-hidden select-none" style={{ width: '1317px', height: '673px', minHeight: '673px' }}>
      {/* Siemens TIA Portal Engineering Background */}
      <div className="absolute inset-0 bg-[#CED3D7]" />
      <div className="absolute inset-0 bg-[radial-gradient(#9CAFB7_1.2px,transparent_1.2px)] bg-[size:16px_16px] opacity-70 pointer-events-none" />

      {/* Header Label: Casella di testo_26 */}
      <div className="absolute bg-transparent text-[#262221] font-bold text-sm flex items-center justify-center px-1.5 z-20" style={{ left: '4px', top: '6px', width: '1273px', height: '53px' }}>
        <span className="truncate">Casella di testo 26</span>
      </div>
      {/* Header Label: Casella di testo_7 */}
      <div className="absolute bg-transparent text-[#262221] font-bold text-xs flex items-center justify-center px-1.5 z-20" style={{ left: '491px', top: '50px', width: '389px', height: '49px' }}>
        <span className="truncate">Casella di testo 7</span>
      </div>
      {/* Header Label: Casella di testo_6 */}
      <div className="absolute bg-transparent text-[#262221] font-bold text-xs flex items-center justify-center px-1.5 z-20" style={{ left: '491px', top: '51px', width: '389px', height: '49px' }}>
        <span className="truncate">Casella di testo 6</span>
      </div>
      {/* Header Label: Casella di testo_20 */}
      <div className="absolute bg-transparent text-[#262221] font-bold text-sm flex items-center justify-center px-1.5 z-20" style={{ left: '0px', top: '50px', width: '97px', height: '99px' }}>
        <span className="truncate">Casella di testo 20</span>
      </div>
      {/* Header Label: Casella di testo_28 */}
      <div className="absolute bg-transparent text-[#262221] font-bold text-sm flex items-center justify-center px-1.5 z-20" style={{ left: '0px', top: '51px', width: '97px', height: '99px' }}>
        <span className="truncate">Casella di testo 28</span>
      </div>
      {/* Header Label: Casella di testo_21 */}
      <div className="absolute bg-transparent text-[#262221] font-bold text-xs flex items-center justify-center px-1.5 z-20" style={{ left: '99px', top: '50px', width: '194px', height: '49px' }}>
        <span className="truncate">Casella di testo 21</span>
      </div>
      {/* Header Label: Casella di testo_22 */}
      <div className="absolute bg-transparent text-[#262221] font-bold text-xs flex items-center justify-center px-1.5 z-20" style={{ left: '295px', top: '50px', width: '194px', height: '49px' }}>
        <span className="truncate">Casella di testo 22</span>
      </div>
      {/* Header Label: Casella di testo_4 */}
      <div className="absolute bg-transparent text-[#262221] font-bold text-xs flex items-center justify-center px-1.5 z-20" style={{ left: '99px', top: '51px', width: '194px', height: '49px' }}>
        <span className="truncate">Casella di testo 4</span>
      </div>
      {/* Header Label: Casella di testo_5 */}
      <div className="absolute bg-transparent text-[#262221] font-bold text-xs flex items-center justify-center px-1.5 z-20" style={{ left: '295px', top: '51px', width: '194px', height: '49px' }}>
        <span className="truncate">Casella di testo 5</span>
      </div>
      {/* Process Value IOField: IO 域_1 */}
      <div title={String((liveTags["IO 域_1"] ?? liveTags["IO 域_1"] ?? liveTags["Production_Station{0}.Target.Shift_A_Variant_1"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '99px', top: '151px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_1"] ?? liveTags["IO 域_1"] ?? liveTags["Production_Station{0}.Target.Shift_A_Variant_1"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_2 */}
      <div title={String((liveTags["IO 域_2"] ?? liveTags["IO 域_2"] ?? liveTags["Production_Station{0}.Actual.Shift_A_Variant_1"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '197px', top: '151px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_2"] ?? liveTags["IO 域_2"] ?? liveTags["Production_Station{0}.Actual.Shift_A_Variant_1"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Casella di testo_8 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '0px', top: '151px', width: '97px', height: '49px' }}>
        <span className="truncate font-sans">Casella di testo 8</span>
      </div>
      {/* Process Value IOField: IO 域_3 */}
      <div title={String((liveTags["IO 域_3"] ?? liveTags["IO 域_3"] ?? liveTags["Production_Station{0}.Target.Shift_A_Variant_2"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '295px', top: '151px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_3"] ?? liveTags["IO 域_3"] ?? liveTags["Production_Station{0}.Target.Shift_A_Variant_2"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_46 */}
      <div title={String((liveTags["IO 域_46"] ?? liveTags["IO 域_46"] ?? liveTags["Production_Station{0}.Actual.Shift_A_Variant_2"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '392px', top: '151px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_46"] ?? liveTags["IO 域_46"] ?? liveTags["Production_Station{0}.Actual.Shift_A_Variant_2"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_47 */}
      <div title={String((liveTags["IO 域_47"] ?? liveTags["IO 域_47"] ?? liveTags["Production_Station{0}.Target.Total_Shift_A"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '491px', top: '151px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_47"] ?? liveTags["IO 域_47"] ?? liveTags["Production_Station{0}.Target.Total_Shift_A"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_50 */}
      <div title={String((liveTags["IO 域_50"] ?? liveTags["IO 域_50"] ?? liveTags["Production_Station{0}.Actual.Total_Shift_A"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '588px', top: '151px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_50"] ?? liveTags["IO 域_50"] ?? liveTags["Production_Station{0}.Actual.Total_Shift_A"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_51 */}
      <div title={String((liveTags["IO 域_51"] ?? liveTags["IO 域_51"] ?? liveTags["Production_Station{0}.Target.Shift_B_Variant_1"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '99px', top: '201px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_51"] ?? liveTags["IO 域_51"] ?? liveTags["Production_Station{0}.Target.Shift_B_Variant_1"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_52 */}
      <div title={String((liveTags["IO 域_52"] ?? liveTags["IO 域_52"] ?? liveTags["Production_Station{0}.Actual.Shift_B_Variant_1"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '198px', top: '201px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_52"] ?? liveTags["IO 域_52"] ?? liveTags["Production_Station{0}.Actual.Shift_B_Variant_1"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Casella di testo_13 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1px', top: '201px', width: '97px', height: '49px' }}>
        <span className="truncate font-sans">Casella di testo 13</span>
      </div>
      {/* Process Value IOField: IO 域_55 */}
      <div title={String((liveTags["IO 域_55"] ?? liveTags["IO 域_55"] ?? liveTags["Production_Station{0}.Target.Shift_B_Variant_2"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '296px', top: '201px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_55"] ?? liveTags["IO 域_55"] ?? liveTags["Production_Station{0}.Target.Shift_B_Variant_2"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_56 */}
      <div title={String((liveTags["IO 域_56"] ?? liveTags["IO 域_56"] ?? liveTags["Production_Station{0}.Actual.Shift_B_Variant_2"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '393px', top: '201px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_56"] ?? liveTags["IO 域_56"] ?? liveTags["Production_Station{0}.Actual.Shift_B_Variant_2"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_57 */}
      <div title={String((liveTags["IO 域_57"] ?? liveTags["IO 域_57"] ?? liveTags["Production_Station{0}.Target.Total_Shift_B"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '491px', top: '201px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_57"] ?? liveTags["IO 域_57"] ?? liveTags["Production_Station{0}.Target.Total_Shift_B"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_60 */}
      <div title={String((liveTags["IO 域_60"] ?? liveTags["IO 域_60"] ?? liveTags["Production_Station{0}.Actual.Total_Shift_B"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '588px', top: '201px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_60"] ?? liveTags["IO 域_60"] ?? liveTags["Production_Station{0}.Actual.Total_Shift_B"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Casella di testo_14 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '99px', top: '101px', width: '97px', height: '49px' }}>
        <span className="truncate font-sans">Casella di testo 14</span>
      </div>
      {/* Diagnostic Row: Casella di testo_15 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '196px', top: '101px', width: '97px', height: '49px' }}>
        <span className="truncate font-sans">Casella di testo 15</span>
      </div>
      {/* Diagnostic Row: Casella di testo_16 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '392px', top: '101px', width: '97px', height: '49px' }}>
        <span className="truncate font-sans">Casella di testo 16</span>
      </div>
      {/* Diagnostic Row: Casella di testo_17 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '491px', top: '101px', width: '97px', height: '49px' }}>
        <span className="truncate font-sans">Casella di testo 17</span>
      </div>
      {/* Diagnostic Row: Casella di testo_18 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '588px', top: '101px', width: '97px', height: '49px' }}>
        <span className="truncate font-sans">Casella di testo 18</span>
      </div>
      {/* Diagnostic Row: Casella di testo_19 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '295px', top: '101px', width: '97px', height: '49px' }}>
        <span className="truncate font-sans">Casella di testo 19</span>
      </div>
      {/* Process Value IOField: IO 域_61 */}
      <div title={String((liveTags["IO 域_61"] ?? liveTags["IO 域_61"] ?? liveTags["Production_Station{0}.Target.Shift_C_Variant_1"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '99px', top: '251px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_61"] ?? liveTags["IO 域_61"] ?? liveTags["Production_Station{0}.Target.Shift_C_Variant_1"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_62 */}
      <div title={String((liveTags["IO 域_62"] ?? liveTags["IO 域_62"] ?? liveTags["Production_Station{0}.Actual.Shift_C_Variant_1"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '198px', top: '251px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_62"] ?? liveTags["IO 域_62"] ?? liveTags["Production_Station{0}.Actual.Shift_C_Variant_1"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Casella di testo_23 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1px', top: '251px', width: '97px', height: '49px' }}>
        <span className="truncate font-sans">Casella di testo 23</span>
      </div>
      {/* Process Value IOField: IO 域_65 */}
      <div title={String((liveTags["IO 域_65"] ?? liveTags["IO 域_65"] ?? liveTags["Production_Station{0}.Target.Shift_C_Variant_2"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '296px', top: '251px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_65"] ?? liveTags["IO 域_65"] ?? liveTags["Production_Station{0}.Target.Shift_C_Variant_2"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_67 */}
      <div title={String((liveTags["IO 域_67"] ?? liveTags["IO 域_67"] ?? liveTags["Production_Station{0}.Actual.Shift_C_Variant_2"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '393px', top: '251px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_67"] ?? liveTags["IO 域_67"] ?? liveTags["Production_Station{0}.Actual.Shift_C_Variant_2"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_70 */}
      <div title={String((liveTags["IO 域_70"] ?? liveTags["IO 域_70"] ?? liveTags["Production_Station{0}.Target.Total_Shift_C"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '491px', top: '251px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_70"] ?? liveTags["IO 域_70"] ?? liveTags["Production_Station{0}.Target.Total_Shift_C"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_73 */}
      <div title={String((liveTags["IO 域_73"] ?? liveTags["IO 域_73"] ?? liveTags["Production_Station{0}.Actual.Total_Shift_C"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '588px', top: '251px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_73"] ?? liveTags["IO 域_73"] ?? liveTags["Production_Station{0}.Actual.Total_Shift_C"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Casella di testo_1 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '686px', top: '101px', width: '97px', height: '49px' }}>
        <span className="truncate font-sans">Casella di testo 1</span>
      </div>
      {/* Diagnostic Row: Casella di testo_2 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '783px', top: '101px', width: '97px', height: '49px' }}>
        <span className="truncate font-sans">Casella di testo 2</span>
      </div>
      {/* Process Value IOField: IO 域_4 */}
      <div title={String((liveTags["IO 域_4"] ?? liveTags["IO 域_4"] ?? liveTags["Production_Station{0}.Actual.Shift_A_Plan_Production_Count"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '687px', top: '151px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_4"] ?? liveTags["IO 域_4"] ?? liveTags["Production_Station{0}.Actual.Shift_A_Plan_Production_Count"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_5 */}
      <div title={String((liveTags["IO 域_5"] ?? liveTags["IO 域_5"] ?? liveTags["Production_Station{0}.Actual.Shift_A_Delta_of_production"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '783px', top: '151px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_5"] ?? liveTags["IO 域_5"] ?? liveTags["Production_Station{0}.Actual.Shift_A_Delta_of_production"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_6 */}
      <div title={String((liveTags["IO 域_6"] ?? liveTags["IO 域_6"] ?? liveTags["Production_Station{0}.Actual.Shift_B_Plan_Production_Count"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '687px', top: '201px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_6"] ?? liveTags["IO 域_6"] ?? liveTags["Production_Station{0}.Actual.Shift_B_Plan_Production_Count"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_7 */}
      <div title={String((liveTags["IO 域_7"] ?? liveTags["IO 域_7"] ?? liveTags["Production_Station{0}.Actual.Shift_B_Delta_of_production"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '783px', top: '201px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_7"] ?? liveTags["IO 域_7"] ?? liveTags["Production_Station{0}.Actual.Shift_B_Delta_of_production"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_8 */}
      <div title={String((liveTags["IO 域_8"] ?? liveTags["IO 域_8"] ?? liveTags["Production_Station{0}.Actual.Shift_C_Plan_Production_Count"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '687px', top: '251px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_8"] ?? liveTags["IO 域_8"] ?? liveTags["Production_Station{0}.Actual.Shift_C_Plan_Production_Count"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_9 */}
      <div title={String((liveTags["IO 域_9"] ?? liveTags["IO 域_9"] ?? liveTags["Production_Station{0}.Actual.Shift_C_Delta_of_production"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '783px', top: '251px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_9"] ?? liveTags["IO 域_9"] ?? liveTags["Production_Station{0}.Actual.Shift_C_Delta_of_production"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_20 */}
      <div title={String((liveTags["IO 域_20"] ?? liveTags["IO 域_20"] ?? liveTags["Production_Station{0}.TargetPrevious.Shift_A_Variant_1"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '99px', top: '152px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_20"] ?? liveTags["IO 域_20"] ?? liveTags["Production_Station{0}.TargetPrevious.Shift_A_Variant_1"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_21 */}
      <div title={String((liveTags["IO 域_21"] ?? liveTags["IO 域_21"] ?? liveTags["Production_Station{0}.ActualPrevious.Shift_A_Variant_1"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '197px', top: '152px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_21"] ?? liveTags["IO 域_21"] ?? liveTags["Production_Station{0}.ActualPrevious.Shift_A_Variant_1"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Casella di testo_29 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '0px', top: '152px', width: '97px', height: '49px' }}>
        <span className="truncate font-sans">Casella di testo 29</span>
      </div>
      {/* Process Value IOField: IO 域_22 */}
      <div title={String((liveTags["IO 域_22"] ?? liveTags["IO 域_22"] ?? liveTags["Production_Station{0}.TargetPrevious.Shift_A_Variant_2"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '295px', top: '152px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_22"] ?? liveTags["IO 域_22"] ?? liveTags["Production_Station{0}.TargetPrevious.Shift_A_Variant_2"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_23 */}
      <div title={String((liveTags["IO 域_23"] ?? liveTags["IO 域_23"] ?? liveTags["Production_Station{0}.ActualPrevious.Shift_A_Variant_2"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '392px', top: '152px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_23"] ?? liveTags["IO 域_23"] ?? liveTags["Production_Station{0}.ActualPrevious.Shift_A_Variant_2"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_24 */}
      <div title={String((liveTags["IO 域_24"] ?? liveTags["IO 域_24"] ?? liveTags["Production_Station{0}.TargetPrevious.Total_Shift_A"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '491px', top: '152px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_24"] ?? liveTags["IO 域_24"] ?? liveTags["Production_Station{0}.TargetPrevious.Total_Shift_A"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_25 */}
      <div title={String((liveTags["IO 域_25"] ?? liveTags["IO 域_25"] ?? liveTags["Production_Station{0}.ActualPrevious.Total_Shift_A"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '588px', top: '152px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_25"] ?? liveTags["IO 域_25"] ?? liveTags["Production_Station{0}.ActualPrevious.Total_Shift_A"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_26 */}
      <div title={String((liveTags["IO 域_26"] ?? liveTags["IO 域_26"] ?? liveTags["Production_Station{0}.TargetPrevious.Shift_B_Variant_1"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '99px', top: '202px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_26"] ?? liveTags["IO 域_26"] ?? liveTags["Production_Station{0}.TargetPrevious.Shift_B_Variant_1"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_27 */}
      <div title={String((liveTags["IO 域_27"] ?? liveTags["IO 域_27"] ?? liveTags["Production_Station{0}.ActualPrevious.Shift_B_Variant_1"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '198px', top: '202px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_27"] ?? liveTags["IO 域_27"] ?? liveTags["Production_Station{0}.ActualPrevious.Shift_B_Variant_1"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Casella di testo_30 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1px', top: '202px', width: '97px', height: '49px' }}>
        <span className="truncate font-sans">Casella di testo 30</span>
      </div>
      {/* Process Value IOField: IO 域_28 */}
      <div title={String((liveTags["IO 域_28"] ?? liveTags["IO 域_28"] ?? liveTags["Production_Station{0}.TargetPrevious.Shift_B_Variant_2"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '296px', top: '202px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_28"] ?? liveTags["IO 域_28"] ?? liveTags["Production_Station{0}.TargetPrevious.Shift_B_Variant_2"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_29 */}
      <div title={String((liveTags["IO 域_29"] ?? liveTags["IO 域_29"] ?? liveTags["Production_Station{0}.ActualPrevious.Shift_B_Variant_2"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '393px', top: '202px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_29"] ?? liveTags["IO 域_29"] ?? liveTags["Production_Station{0}.ActualPrevious.Shift_B_Variant_2"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_30 */}
      <div title={String((liveTags["IO 域_30"] ?? liveTags["IO 域_30"] ?? liveTags["Production_Station{0}.TargetPrevious.Total_Shift_B"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '492px', top: '202px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_30"] ?? liveTags["IO 域_30"] ?? liveTags["Production_Station{0}.TargetPrevious.Total_Shift_B"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_31 */}
      <div title={String((liveTags["IO 域_31"] ?? liveTags["IO 域_31"] ?? liveTags["Production_Station{0}.ActualPrevious.Total_Shift_B"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '589px', top: '202px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_31"] ?? liveTags["IO 域_31"] ?? liveTags["Production_Station{0}.ActualPrevious.Total_Shift_B"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Casella di testo_31 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '99px', top: '102px', width: '97px', height: '49px' }}>
        <span className="truncate font-sans">Casella di testo 31</span>
      </div>
      {/* Diagnostic Row: Casella di testo_32 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '196px', top: '102px', width: '97px', height: '49px' }}>
        <span className="truncate font-sans">Casella di testo 32</span>
      </div>
      {/* Diagnostic Row: Casella di testo_27 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '392px', top: '102px', width: '97px', height: '49px' }}>
        <span className="truncate font-sans">Casella di testo 27</span>
      </div>
      {/* Diagnostic Row: Casella di testo_25 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '491px', top: '102px', width: '97px', height: '49px' }}>
        <span className="truncate font-sans">Casella di testo 25</span>
      </div>
      {/* Diagnostic Row: Casella di testo_24 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '588px', top: '102px', width: '97px', height: '49px' }}>
        <span className="truncate font-sans">Casella di testo 24</span>
      </div>
      {/* Diagnostic Row: Casella di testo_10 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '295px', top: '102px', width: '97px', height: '49px' }}>
        <span className="truncate font-sans">Casella di testo 10</span>
      </div>
      {/* Process Value IOField: IO 域_10 */}
      <div title={String((liveTags["IO 域_10"] ?? liveTags["IO 域_10"] ?? liveTags["Production_Station{0}.TargetPrevious.Shift_C_Variant_1"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '99px', top: '252px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_10"] ?? liveTags["IO 域_10"] ?? liveTags["Production_Station{0}.TargetPrevious.Shift_C_Variant_1"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_11 */}
      <div title={String((liveTags["IO 域_11"] ?? liveTags["IO 域_11"] ?? liveTags["Production_Station{0}.ActualPrevious.Shift_C_Variant_1"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '198px', top: '252px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_11"] ?? liveTags["IO 域_11"] ?? liveTags["Production_Station{0}.ActualPrevious.Shift_C_Variant_1"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Casella di testo_9 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1px', top: '252px', width: '97px', height: '49px' }}>
        <span className="truncate font-sans">Casella di testo 9</span>
      </div>
      {/* Process Value IOField: IO 域_12 */}
      <div title={String((liveTags["IO 域_12"] ?? liveTags["IO 域_12"] ?? liveTags["Production_Station{0}.TargetPrevious.Shift_C_Variant_2"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '296px', top: '252px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_12"] ?? liveTags["IO 域_12"] ?? liveTags["Production_Station{0}.TargetPrevious.Shift_C_Variant_2"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_13 */}
      <div title={String((liveTags["IO 域_13"] ?? liveTags["IO 域_13"] ?? liveTags["Production_Station{0}.ActualPrevious.Shift_C_Variant_2"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '393px', top: '252px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_13"] ?? liveTags["IO 域_13"] ?? liveTags["Production_Station{0}.ActualPrevious.Shift_C_Variant_2"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_19 */}
      <div title={String((liveTags["IO 域_19"] ?? liveTags["IO 域_19"] ?? liveTags["Production_Station{0}.TargetPrevious.Total_Shift_C"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '492px', top: '252px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_19"] ?? liveTags["IO 域_19"] ?? liveTags["Production_Station{0}.TargetPrevious.Total_Shift_C"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_14 */}
      <div title={String((liveTags["IO 域_14"] ?? liveTags["IO 域_14"] ?? liveTags["Production_Station{0}.ActualPrevious.Total_Shift_C"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '589px', top: '252px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_14"] ?? liveTags["IO 域_14"] ?? liveTags["Production_Station{0}.ActualPrevious.Total_Shift_C"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Casella di testo_11 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '686px', top: '102px', width: '97px', height: '49px' }}>
        <span className="truncate font-sans">Casella di testo 11</span>
      </div>
      {/* Diagnostic Row: Casella di testo_12 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '783px', top: '102px', width: '97px', height: '49px' }}>
        <span className="truncate font-sans">Casella di testo 12</span>
      </div>
      {/* Process Value IOField: IO 域_15 */}
      <div title={String((liveTags["IO 域_15"] ?? liveTags["IO 域_15"] ?? liveTags["Production_Station{0}.ActualPrevious.Shift_A_Plan_Production_Count"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '686px', top: '152px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_15"] ?? liveTags["IO 域_15"] ?? liveTags["Production_Station{0}.ActualPrevious.Shift_A_Plan_Production_Count"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_16 */}
      <div title={String((liveTags["IO 域_16"] ?? liveTags["IO 域_16"] ?? liveTags["Production_Station{0}.ActualPrevious.Shift_A_Delta_of_production"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '783px', top: '152px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_16"] ?? liveTags["IO 域_16"] ?? liveTags["Production_Station{0}.ActualPrevious.Shift_A_Delta_of_production"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_17 */}
      <div title={String((liveTags["IO 域_17"] ?? liveTags["IO 域_17"] ?? liveTags["Production_Station{0}.ActualPrevious.Shift_B_Plan_Production_Count"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '687px', top: '202px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_17"] ?? liveTags["IO 域_17"] ?? liveTags["Production_Station{0}.ActualPrevious.Shift_B_Plan_Production_Count"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_18 */}
      <div title={String((liveTags["IO 域_18"] ?? liveTags["IO 域_18"] ?? liveTags["Production_Station{0}.ActualPrevious.Shift_B_Delta_of_production"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '784px', top: '202px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_18"] ?? liveTags["IO 域_18"] ?? liveTags["Production_Station{0}.ActualPrevious.Shift_B_Delta_of_production"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_32 */}
      <div title={String((liveTags["IO 域_32"] ?? liveTags["IO 域_32"] ?? liveTags["Production_Station{0}.ActualPrevious.Shift_C_Plan_Production_Count"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '687px', top: '252px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_32"] ?? liveTags["IO 域_32"] ?? liveTags["Production_Station{0}.ActualPrevious.Shift_C_Plan_Production_Count"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_33 */}
      <div title={String((liveTags["IO 域_33"] ?? liveTags["IO 域_33"] ?? liveTags["Production_Station{0}.ActualPrevious.Shift_C_Delta_of_production"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '784px', top: '252px', width: '97px', height: '49px' }}>
        <span className="truncate">{String((liveTags["IO 域_33"] ?? liveTags["IO 域_33"] ?? liveTags["Production_Station{0}.ActualPrevious.Shift_C_Delta_of_production"] ?? '0.00'))}</span>
      </div>
      {/* Live OPC UA Status Badge */}
      <div className="absolute bottom-1 right-2 z-30 px-2 py-0.5 rounded bg-slate-900/80 text-emerald-300 text-[10px] font-mono border border-emerald-500/40 flex items-center gap-2">
        <span>OPC UA Live: {opcUaCount} tags</span>
      </div>
    </div>
  );
}

export default ProductionCountSummaryComponent;
