import React, { useState, useEffect, useRef } from 'react';

function AndonComponent({ apiBaseUrl = '', wsBaseUrl = '', onNavigate = null } = {}) {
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
      ws.send(JSON.stringify({ type: 'SUBSCRIBE_OPCUA_TAGS', screen: "Andon", tags: ["LineAndonStatus.States","Production_Station{0}.Target.Total_Shift_A","Production_Station{0}.Actual.Shift_A_Delta_of_production","Production_Station{0}.Actual.Total_Shift_A","Production_Station{0}.Actual.Shift_A_Plan_Production_Count","Production_Station{0}.Actual.Shift_A_Current_JPH","Production_Station{0}.Target.Total_Shift_B","Production_Station{0}.Actual.Shift_B_Delta_of_production","Production_Station{0}.Actual.Total_Shift_B","Production_Station{0}.Actual.Shift_B_Plan_Production_Count","Production_Station{0}.Actual.Shift_B_Current_JPH","Production_Station{0}.Actual.Shift_C_Delta_of_production","Production_Station{0}.Actual.Shift_C_Current_JPH","Production_Station{0}.Target.Hourly_JPH_Target","Production_Buffer_Count","MB025AndonStatus.States","MB030LHAPCBSAndonStatus.States","MB030RHAPCBSAndonStatus.States","MB030RB01AndonStatus.States","MB030RB02AndonStatus.States","MB030RB03AndonStatus.States","Production_Buffer_Count_Next","Production_Buffer_Count_Previous","Production_Station{0}.Target.Total_Shift_C","Production_Station{0}.Actual.Total_Shift_C","Production_Station{0}.Actual.Shift_C_Plan_Production_Count","Production_Station{0}.Target.Total","Production_Station{0}.Actual.Total","Production_Station{0}.Actual.Day_Plan_Production_Count","Production_Station{0}.Actual.Day_Delta_of_production","Production_Station{0}.Actual.Shift_A_OEE","Production_Station{0}.Actual.Shift_B_OEE","Production_Station{0}.Actual.Shift_C_OEE","MB030LHAPCBSAndonStatus.MaintenanceCall.Current_Time","MB030LHAPCBSAndonStatus.QualityCallActive","MB030LHAPCBSAndonStatus.QualityCall.Current_Time","MB030LHAPCBSAndonStatus.MaintenanceCallActive","MB030LHAPCBSAndonStatus.MaterialCallActive","MB030LHAPCBSAndonStatus.MaterialCall.Current_Time","MB030LHAPCBSAndonStatus.ProductionCallActive","MB030LHAPCBSAndonStatus.ProductionCall.Current_Time","MB030RHAPCBSAndonStatus.MaintenanceCall.Current_Time","MB030RHAPCBSAndonStatus.QualityCallActive","MB030RHAPCBSAndonStatus.QualityCall.Current_Time","MB030RHAPCBSAndonStatus.MaintenanceCallActive","MB030RHAPCBSAndonStatus.MaterialCallActive","MB030RHAPCBSAndonStatus.MaterialCall.Current_Time","MB030RHAPCBSAndonStatus.ProductionCallActive","MB030RHAPCBSAndonStatus.ProductionCall.Current_Time","MB030RB01AndonStatus.MaintenanceCall.Current_Time","MB030RB01AndonStatus.QualityCallActive","MB030RB01AndonStatus.QualityCall.Current_Time","MB030RB01AndonStatus.MaintenanceCallActive","MB030RB01AndonStatus.MaterialCallActive","MB030RB01AndonStatus.MaterialCall.Current_Time","MB030RB01AndonStatus.ProductionCallActive","MB030RB01AndonStatus.ProductionCall.Current_Time","MB030RB02AndonStatus.MaintenanceCall.Current_Time","MB030RB02AndonStatus.QualityCallActive","MB030RB02AndonStatus.QualityCall.Current_Time","MB030RB02AndonStatus.MaintenanceCallActive","MB030RB02AndonStatus.MaterialCallActive","MB030RB02AndonStatus.MaterialCall.Current_Time","MB030RB02AndonStatus.ProductionCallActive","MB030RB02AndonStatus.ProductionCall.Current_Time","MB020AndonStatus.QualityCall.Current_Time","MB020AndonStatus.QualityCallActive","MB020AndonStatus.MaintenanceCallActive","MB020AndonStatus.MaterialCallActive","MB020AndonStatus.ProductionCallActive","MB025AndonStatus.MaintenanceCall.Current_Time","MB025AndonStatus.QualityCallActive","MB025AndonStatus.QualityCall.Current_Time","MB025AndonStatus.MaintenanceCallActive","MB025AndonStatus.MaterialCallActive","MB025AndonStatus.MaterialCall.Current_Time","MB025AndonStatus.ProductionCallActive","MB025AndonStatus.ProductionCall.Current_Time","MB030AndonStatus.MaintenanceCall.Current_Time","MB030AndonStatus.QualityCallActive","MB030AndonStatus.QualityCall.Current_Time","MB030AndonStatus.MaintenanceCallActive","MB030AndonStatus.MaterialCallActive","MB030AndonStatus.MaterialCall.Current_Time","MB030AndonStatus.ProductionCallActive","MB030AndonStatus.ProductionCall.Current_Time","MB040AndonStatus.MaintenanceCall.Current_Time","MB040AndonStatus.QualityCallActive","MB040AndonStatus.QualityCall.Current_Time","MB040AndonStatus.MaintenanceCallActive","MB040AndonStatus.MaterialCallActive","MB040AndonStatus.MaterialCall.Current_Time","MB040AndonStatus.ProductionCallActive","MB040AndonStatus.ProductionCall.Current_Time","MB030RB04AndonStatus.States","MB020AndonStatus.States","MB030RB06AndonStatus.States","MB030MANUALLOADINGAndonStatus.States","MB030AndonStatus.States","MB040AndonStatus.States","MB050AndonStatus.States","MB060AndonStatus.States","MB070AndonStatus.States","MB080AndonStatus.States","MB030RB06AndonStatus.MaintenanceCall.Current_Time","MB030RB06AndonStatus.QualityCallActive","MB030RB06AndonStatus.QualityCall.Current_Time","MB030RB06AndonStatus.MaintenanceCallActive","MB030RB06AndonStatus.MaterialCallActive","MB030RB06AndonStatus.MaterialCall.Current_Time","MB030RB06AndonStatus.ProductionCallActive","MB030RB06AndonStatus.ProductionCall.Current_Time","MB030MANUALLOADINGAndonStatus.MaintenanceCall.Current_Time","MB030MANUALLOADINGAndonStatus.QualityCallActive","MB030MANUALLOADINGAndonStatus.QualityCall.Current_Time","MB030MANUALLOADINGAndonStatus.MaintenanceCallActive","MB030MANUALLOADINGAndonStatus.MaterialCallActive","MB030MANUALLOADINGAndonStatus.MaterialCall.Current_Time","MB030MANUALLOADINGAndonStatus.ProductionCallActive","MB030MANUALLOADINGAndonStatus.ProductionCall.Current_Time","MB050AndonStatus.MaintenanceCall.Current_Time","MB050AndonStatus.QualityCallActive","MB050AndonStatus.QualityCall.Current_Time","MB050AndonStatus.MaintenanceCallActive","MB050AndonStatus.MaterialCallActive","MB050AndonStatus.MaterialCall.Current_Time","MB050AndonStatus.ProductionCallActive","MB050AndonStatus.ProductionCall.Current_Time","MB060AndonStatus.MaintenanceCall.Current_Time","MB060AndonStatus.QualityCallActive","MB060AndonStatus.QualityCall.Current_Time","MB060AndonStatus.MaintenanceCallActive","MB060AndonStatus.MaterialCallActive","MB060AndonStatus.MaterialCall.Current_Time","MB060AndonStatus.ProductionCallActive","MB060AndonStatus.ProductionCall.Current_Time","MB030RB03AndonStatus.MaintenanceCall.Current_Time","MB030RB03AndonStatus.QualityCallActive","MB030RB03AndonStatus.QualityCall.Current_Time","MB030RB03AndonStatus.MaintenanceCallActive","MB030RB03AndonStatus.MaterialCallActive","MB030RB03AndonStatus.MaterialCall.Current_Time","MB030RB03AndonStatus.ProductionCallActive","MB030RB03AndonStatus.ProductionCall.Current_Time","MB030RB04AndonStatus.MaintenanceCall.Current_Time","MB030RB04AndonStatus.QualityCallActive","MB030RB04AndonStatus.QualityCall.Current_Time","MB030RB04AndonStatus.MaintenanceCallActive","MB030RB04AndonStatus.MaterialCallActive","MB030RB04AndonStatus.MaterialCall.Current_Time","MB030RB04AndonStatus.ProductionCallActive","MB030RB04AndonStatus.ProductionCall.Current_Time","MB070AndonStatus.MaintenanceCall.Current_Time","MB070AndonStatus.QualityCallActive","MB070AndonStatus.QualityCall.Current_Time","MB070AndonStatus.MaintenanceCallActive","MB070AndonStatus.MaterialCallActive","MB070AndonStatus.MaterialCall.Current_Time","MB070AndonStatus.ProductionCallActive","MB070AndonStatus.ProductionCall.Current_Time","MB080AndonStatus.MaintenanceCall.Current_Time","MB080AndonStatus.QualityCallActive","MB080AndonStatus.QualityCall.Current_Time","MB080AndonStatus.MaintenanceCallActive","MB080AndonStatus.MaterialCallActive","MB080AndonStatus.MaterialCall.Current_Time","MB080AndonStatus.ProductionCallActive","MB080AndonStatus.ProductionCall.Current_Time"] }));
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
    <div className="relative bg-[#CED3D7] text-[#262221] font-sans border border-[#9CAFB7] shadow-2xl overflow-hidden select-none" style={{ width: '1314px', height: '673px', minHeight: '673px' }}>
      {/* Siemens TIA Portal Engineering Background */}
      <div className="absolute inset-0 bg-[#CED3D7]" />
      <div className="absolute inset-0 bg-[radial-gradient(#9CAFB7_1.2px,transparent_1.2px)] bg-[size:16px_16px] opacity-70 pointer-events-none" />

      {/* Header Label: Title_ScreenOverview_X390_Y2 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '9px', top: '7px', width: '1265px', height: '44px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Diagnostic Row: Text box_3 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '346px', top: '188px', width: '590px', height: '89px' }}>
        <span className="truncate font-sans">Text box 3</span>
      </div>
      {/* Diagnostic Row: Text box_32 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '262px', top: '278px', width: '255px', height: '96px' }}>
        <span className="truncate font-sans">Text box 32</span>
      </div>
      {/* Diagnostic Row: Text box_33 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '514px', top: '278px', width: '255px', height: '96px' }}>
        <span className="truncate font-sans">Text box 33</span>
      </div>
      {/* Diagnostic Row: Text box_34 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '764px', top: '278px', width: '255px', height: '96px' }}>
        <span className="truncate font-sans">Text box 34</span>
      </div>
      {/* Diagnostic Row: Text box_35 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1017px', top: '278px', width: '255px', height: '96px' }}>
        <span className="truncate font-sans">Text box 35</span>
      </div>
      {/* Diagnostic Row: Text box_36 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '10px', top: '373px', width: '255px', height: '96px' }}>
        <span className="truncate font-sans">Text box 36</span>
      </div>
      {/* Diagnostic Row: Text box_37 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '262px', top: '373px', width: '255px', height: '96px' }}>
        <span className="truncate font-sans">Text box 37</span>
      </div>
      {/* Diagnostic Row: Text box_1 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '514px', top: '373px', width: '255px', height: '96px' }}>
        <span className="truncate font-sans">Text box 1</span>
      </div>
      {/* Diagnostic Row: Text box_2 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '10px', top: '278px', width: '255px', height: '96px' }}>
        <span className="truncate font-sans">Text box 2</span>
      </div>
      {/* Diagnostic Row: Text box_4 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '764px', top: '373px', width: '255px', height: '96px' }}>
        <span className="truncate font-sans">Text box 4</span>
      </div>
      {/* Diagnostic Row: Text box_5 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1017px', top: '373px', width: '255px', height: '96px' }}>
        <span className="truncate font-sans">Text box 5</span>
      </div>
      {/* Diagnostic Row: Text box_6 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '10px', top: '469px', width: '255px', height: '96px' }}>
        <span className="truncate font-sans">Text box 6</span>
      </div>
      {/* Diagnostic Row: Text box_7 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '262px', top: '469px', width: '255px', height: '96px' }}>
        <span className="truncate font-sans">Text box 7</span>
      </div>
      {/* Diagnostic Row: Text box_8 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '514px', top: '469px', width: '255px', height: '96px' }}>
        <span className="truncate font-sans">Text box 8</span>
      </div>
      {/* Diagnostic Row: Text box_9 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '764px', top: '469px', width: '255px', height: '96px' }}>
        <span className="truncate font-sans">Text box 9</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_2 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '0px', top: '0px', width: '630px', height: '30px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_34 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '632px', top: '0px', width: '630px', height: '30px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_67 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '0px', top: '0px', width: '630px', height: '30px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_62 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '632px', top: '0px', width: '630px', height: '30px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_47 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '0px', top: '0px', width: '630px', height: '30px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_42 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '632px', top: '0px', width: '630px', height: '30px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_57 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '0px', top: '0px', width: '630px', height: '30px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_52 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '632px', top: '0px', width: '630px', height: '30px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_77 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '0px', top: '0px', width: '630px', height: '30px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_72 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '632px', top: '0px', width: '630px', height: '30px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_89 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '0px', top: '0px', width: '630px', height: '30px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_83 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '632px', top: '0px', width: '630px', height: '30px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_99 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '0px', top: '0px', width: '630px', height: '30px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_93 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '632px', top: '0px', width: '630px', height: '30px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_11 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '9px', top: '52px', width: '252px', height: '44px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_23 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '431px', top: '52px', width: '252px', height: '44px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_29 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '853px', top: '52px', width: '252px', height: '44px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Group Container Rectangle: Rectangle_36 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '297px', top: '0px', width: '115px', height: '81px' }} />
      {/* Group Container Rectangle: Rectangle_31 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '297px', top: '0px', width: '115px', height: '81px' }} />
      {/* Process Value IOField: IO field_1 */}
      <div title={String((liveTags["IO field_1"] ?? liveTags["IO field_1"] ?? undefined ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '9px', top: '7px', width: '168px', height: '44px' }}>
        <span className="truncate">{String((liveTags["IO field_1"] ?? liveTags["IO field_1"] ?? undefined ?? '0.00'))}</span>
      </div>
      {/* Group Container Rectangle: Rectangle_39 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '143px', top: '87px', width: '155px', height: '46px' }} />
      {/* Group Container Rectangle: Rectangle_40 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '143px', top: '0px', width: '155px', height: '46px' }} />
      {/* Group Container Rectangle: Rectangle_34 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '143px', top: '87px', width: '155px', height: '46px' }} />
      {/* Group Container Rectangle: Rectangle_35 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '143px', top: '0px', width: '155px', height: '46px' }} />
      {/* Group Container Rectangle: Rectangle_37 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '0px', top: '87px', width: '144px', height: '46px' }} />
      {/* Group Container Rectangle: Rectangle_32 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '0px', top: '87px', width: '144px', height: '46px' }} />
      {/* Header Label: Title_ScreenOverview_X390_Y2_12 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '313px', top: '31px', width: '189px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_30 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '313px', top: '64px', width: '189px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_35 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '945px', top: '31px', width: '189px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_37 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '945px', top: '64px', width: '189px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_66 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '313px', top: '31px', width: '189px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_64 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '313px', top: '64px', width: '189px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_61 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '945px', top: '31px', width: '189px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_69 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '945px', top: '64px', width: '189px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_46 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '313px', top: '31px', width: '189px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_44 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '313px', top: '64px', width: '189px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_41 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '945px', top: '31px', width: '189px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_49 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '945px', top: '64px', width: '189px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_56 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '313px', top: '31px', width: '189px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_54 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '313px', top: '64px', width: '189px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_51 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '945px', top: '31px', width: '189px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_59 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '945px', top: '64px', width: '189px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_76 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '313px', top: '31px', width: '189px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_74 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '313px', top: '64px', width: '189px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_71 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '945px', top: '31px', width: '189px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_79 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '945px', top: '64px', width: '189px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_87 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '313px', top: '31px', width: '189px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_85 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '313px', top: '64px', width: '189px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_82 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '945px', top: '31px', width: '189px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_80 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '945px', top: '64px', width: '189px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_97 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '313px', top: '31px', width: '189px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_95 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '313px', top: '64px', width: '189px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_92 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '945px', top: '31px', width: '189px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_90 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '945px', top: '64px', width: '189px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_31 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '0px', top: '31px', width: '184px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_32 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '0px', top: '64px', width: '184px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_33 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '632px', top: '31px', width: '184px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_36 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '632px', top: '64px', width: '184px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_68 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '0px', top: '31px', width: '184px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_65 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '0px', top: '64px', width: '184px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_63 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '632px', top: '31px', width: '184px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_60 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '632px', top: '64px', width: '184px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_48 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '0px', top: '31px', width: '184px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_45 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '0px', top: '64px', width: '184px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_43 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '632px', top: '31px', width: '184px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_40 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '632px', top: '64px', width: '184px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_58 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '0px', top: '31px', width: '184px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_55 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '0px', top: '64px', width: '184px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_53 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '632px', top: '31px', width: '184px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_50 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '632px', top: '64px', width: '184px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_78 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '0px', top: '31px', width: '184px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_75 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '0px', top: '64px', width: '184px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_73 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '632px', top: '31px', width: '184px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_70 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '632px', top: '64px', width: '184px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_88 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '0px', top: '31px', width: '184px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_86 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '0px', top: '64px', width: '184px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_84 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '632px', top: '31px', width: '184px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_81 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '632px', top: '64px', width: '184px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_98 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '0px', top: '31px', width: '184px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_96 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '0px', top: '64px', width: '184px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_94 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '632px', top: '31px', width: '184px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_91 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '632px', top: '64px', width: '184px', height: '32px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Text_38 */}
      <div className="absolute bg-transparent text-[#262221] font-bold text-sm flex items-center justify-center px-1.5 z-20" style={{ left: '297px', top: '15px', width: '115px', height: '51px' }}>
        <span className="truncate">Text 38</span>
      </div>
      {/* Header Label: Text_33 */}
      <div className="absolute bg-transparent text-[#262221] font-bold text-sm flex items-center justify-center px-1.5 z-20" style={{ left: '297px', top: '15px', width: '115px', height: '51px' }}>
        <span className="truncate">Text 33</span>
      </div>
      {/* Diagnostic Row: Text_39 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '5px', top: '90px', width: '133px', height: '38px' }}>
        <span className="truncate font-sans">Text 39</span>
      </div>
      {/* Diagnostic Row: Text_34 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '5px', top: '90px', width: '133px', height: '38px' }}>
        <span className="truncate font-sans">Text 34</span>
      </div>
      {/* Process Value IOField: IO 域_2 */}
      <div title={String((liveTags["IO 域_2"] ?? liveTags["IO 域_2"] ?? liveTags["MB030LHAPCBSAndonStatus.MaintenanceCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '504px', top: '31px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_2"] ?? liveTags["IO 域_2"] ?? liveTags["MB030LHAPCBSAndonStatus.MaintenanceCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_4 */}
      <div title={String((liveTags["IO 域_4"] ?? liveTags["IO 域_4"] ?? liveTags["MB030LHAPCBSAndonStatus.QualityCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '185px', top: '31px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_4"] ?? liveTags["IO 域_4"] ?? liveTags["MB030LHAPCBSAndonStatus.QualityCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_3 */}
      <div title={String((liveTags["IO 域_3"] ?? liveTags["IO 域_3"] ?? liveTags["MB030LHAPCBSAndonStatus.MaterialCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '185px', top: '64px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_3"] ?? liveTags["IO 域_3"] ?? liveTags["MB030LHAPCBSAndonStatus.MaterialCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_1 */}
      <div title={String((liveTags["IO 域_1"] ?? liveTags["IO 域_1"] ?? liveTags["MB030LHAPCBSAndonStatus.ProductionCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '504px', top: '64px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_1"] ?? liveTags["IO 域_1"] ?? liveTags["MB030LHAPCBSAndonStatus.ProductionCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_57 */}
      <div title={String((liveTags["IO 域_57"] ?? liveTags["IO 域_57"] ?? liveTags["MB030RHAPCBSAndonStatus.MaintenanceCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1136px', top: '31px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_57"] ?? liveTags["IO 域_57"] ?? liveTags["MB030RHAPCBSAndonStatus.MaintenanceCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_56 */}
      <div title={String((liveTags["IO 域_56"] ?? liveTags["IO 域_56"] ?? liveTags["MB030RHAPCBSAndonStatus.QualityCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '817px', top: '31px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_56"] ?? liveTags["IO 域_56"] ?? liveTags["MB030RHAPCBSAndonStatus.QualityCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_58 */}
      <div title={String((liveTags["IO 域_58"] ?? liveTags["IO 域_58"] ?? liveTags["MB030RHAPCBSAndonStatus.MaterialCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '817px', top: '64px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_58"] ?? liveTags["IO 域_58"] ?? liveTags["MB030RHAPCBSAndonStatus.MaterialCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_59 */}
      <div title={String((liveTags["IO 域_59"] ?? liveTags["IO 域_59"] ?? liveTags["MB030RHAPCBSAndonStatus.ProductionCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1136px', top: '64px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_59"] ?? liveTags["IO 域_59"] ?? liveTags["MB030RHAPCBSAndonStatus.ProductionCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_37 */}
      <div title={String((liveTags["IO 域_37"] ?? liveTags["IO 域_37"] ?? liveTags["MB030RB01AndonStatus.MaintenanceCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '504px', top: '31px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_37"] ?? liveTags["IO 域_37"] ?? liveTags["MB030RB01AndonStatus.MaintenanceCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_53 */}
      <div title={String((liveTags["IO 域_53"] ?? liveTags["IO 域_53"] ?? liveTags["MB030RB01AndonStatus.QualityCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '185px', top: '31px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_53"] ?? liveTags["IO 域_53"] ?? liveTags["MB030RB01AndonStatus.QualityCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_52 */}
      <div title={String((liveTags["IO 域_52"] ?? liveTags["IO 域_52"] ?? liveTags["MB030RB01AndonStatus.MaterialCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '185px', top: '64px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_52"] ?? liveTags["IO 域_52"] ?? liveTags["MB030RB01AndonStatus.MaterialCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_41 */}
      <div title={String((liveTags["IO 域_41"] ?? liveTags["IO 域_41"] ?? liveTags["MB030RB01AndonStatus.ProductionCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '504px', top: '64px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_41"] ?? liveTags["IO 域_41"] ?? liveTags["MB030RB01AndonStatus.ProductionCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_40 */}
      <div title={String((liveTags["IO 域_40"] ?? liveTags["IO 域_40"] ?? liveTags["MB030RB02AndonStatus.MaintenanceCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1136px', top: '31px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_40"] ?? liveTags["IO 域_40"] ?? liveTags["MB030RB02AndonStatus.MaintenanceCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_39 */}
      <div title={String((liveTags["IO 域_39"] ?? liveTags["IO 域_39"] ?? liveTags["MB030RB02AndonStatus.QualityCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '817px', top: '31px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_39"] ?? liveTags["IO 域_39"] ?? liveTags["MB030RB02AndonStatus.QualityCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_38 */}
      <div title={String((liveTags["IO 域_38"] ?? liveTags["IO 域_38"] ?? liveTags["MB030RB02AndonStatus.MaterialCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '817px', top: '64px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_38"] ?? liveTags["IO 域_38"] ?? liveTags["MB030RB02AndonStatus.MaterialCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_54 */}
      <div title={String((liveTags["IO 域_54"] ?? liveTags["IO 域_54"] ?? liveTags["MB030RB02AndonStatus.ProductionCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1136px', top: '64px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_54"] ?? liveTags["IO 域_54"] ?? liveTags["MB030RB02AndonStatus.ProductionCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_15 */}
      <div title={String((liveTags["IO 域_15"] ?? liveTags["IO 域_15"] ?? liveTags["MB020AndonStatus.QualityCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '504px', top: '31px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_15"] ?? liveTags["IO 域_15"] ?? liveTags["MB020AndonStatus.QualityCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_27 */}
      <div title={String((liveTags["IO 域_27"] ?? liveTags["IO 域_27"] ?? liveTags["MB020AndonStatus.QualityCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '185px', top: '31px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_27"] ?? liveTags["IO 域_27"] ?? liveTags["MB020AndonStatus.QualityCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_26 */}
      <div title={String((liveTags["IO 域_26"] ?? liveTags["IO 域_26"] ?? liveTags["MB020AndonStatus.QualityCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '185px', top: '64px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_26"] ?? liveTags["IO 域_26"] ?? liveTags["MB020AndonStatus.QualityCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_25 */}
      <div title={String((liveTags["IO 域_25"] ?? liveTags["IO 域_25"] ?? liveTags["MB020AndonStatus.QualityCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '504px', top: '64px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_25"] ?? liveTags["IO 域_25"] ?? liveTags["MB020AndonStatus.QualityCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_18 */}
      <div title={String((liveTags["IO 域_18"] ?? liveTags["IO 域_18"] ?? liveTags["MB025AndonStatus.MaintenanceCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1136px', top: '31px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_18"] ?? liveTags["IO 域_18"] ?? liveTags["MB025AndonStatus.MaintenanceCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_17 */}
      <div title={String((liveTags["IO 域_17"] ?? liveTags["IO 域_17"] ?? liveTags["MB025AndonStatus.QualityCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '817px', top: '31px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_17"] ?? liveTags["IO 域_17"] ?? liveTags["MB025AndonStatus.QualityCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_16 */}
      <div title={String((liveTags["IO 域_16"] ?? liveTags["IO 域_16"] ?? liveTags["MB025AndonStatus.MaterialCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '817px', top: '64px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_16"] ?? liveTags["IO 域_16"] ?? liveTags["MB025AndonStatus.MaterialCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_28 */}
      <div title={String((liveTags["IO 域_28"] ?? liveTags["IO 域_28"] ?? liveTags["MB025AndonStatus.ProductionCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1136px', top: '64px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_28"] ?? liveTags["IO 域_28"] ?? liveTags["MB025AndonStatus.ProductionCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_29 */}
      <div title={String((liveTags["IO 域_29"] ?? liveTags["IO 域_29"] ?? liveTags["MB030AndonStatus.MaintenanceCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '504px', top: '31px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_29"] ?? liveTags["IO 域_29"] ?? liveTags["MB030AndonStatus.MaintenanceCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_35 */}
      <div title={String((liveTags["IO 域_35"] ?? liveTags["IO 域_35"] ?? liveTags["MB030AndonStatus.QualityCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '185px', top: '31px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_35"] ?? liveTags["IO 域_35"] ?? liveTags["MB030AndonStatus.QualityCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_34 */}
      <div title={String((liveTags["IO 域_34"] ?? liveTags["IO 域_34"] ?? liveTags["MB030AndonStatus.MaterialCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '185px', top: '64px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_34"] ?? liveTags["IO 域_34"] ?? liveTags["MB030AndonStatus.MaterialCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_33 */}
      <div title={String((liveTags["IO 域_33"] ?? liveTags["IO 域_33"] ?? liveTags["MB030AndonStatus.ProductionCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '504px', top: '64px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_33"] ?? liveTags["IO 域_33"] ?? liveTags["MB030AndonStatus.ProductionCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_32 */}
      <div title={String((liveTags["IO 域_32"] ?? liveTags["IO 域_32"] ?? liveTags["MB040AndonStatus.MaintenanceCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1136px', top: '31px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_32"] ?? liveTags["IO 域_32"] ?? liveTags["MB040AndonStatus.MaintenanceCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_31 */}
      <div title={String((liveTags["IO 域_31"] ?? liveTags["IO 域_31"] ?? liveTags["MB040AndonStatus.QualityCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '817px', top: '31px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_31"] ?? liveTags["IO 域_31"] ?? liveTags["MB040AndonStatus.QualityCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_30 */}
      <div title={String((liveTags["IO 域_30"] ?? liveTags["IO 域_30"] ?? liveTags["MB040AndonStatus.MaterialCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '817px', top: '64px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_30"] ?? liveTags["IO 域_30"] ?? liveTags["MB040AndonStatus.MaterialCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_36 */}
      <div title={String((liveTags["IO 域_36"] ?? liveTags["IO 域_36"] ?? liveTags["MB040AndonStatus.ProductionCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1136px', top: '64px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_36"] ?? liveTags["IO 域_36"] ?? liveTags["MB040AndonStatus.ProductionCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_55 */}
      <div title={String((liveTags["IO 域_55"] ?? liveTags["IO 域_55"] ?? liveTags["MB030RB06AndonStatus.MaintenanceCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '504px', top: '31px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_55"] ?? liveTags["IO 域_55"] ?? liveTags["MB030RB06AndonStatus.MaintenanceCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_65 */}
      <div title={String((liveTags["IO 域_65"] ?? liveTags["IO 域_65"] ?? liveTags["MB030RB06AndonStatus.QualityCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '185px', top: '31px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_65"] ?? liveTags["IO 域_65"] ?? liveTags["MB030RB06AndonStatus.QualityCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_64 */}
      <div title={String((liveTags["IO 域_64"] ?? liveTags["IO 域_64"] ?? liveTags["MB030RB06AndonStatus.MaterialCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '185px', top: '64px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_64"] ?? liveTags["IO 域_64"] ?? liveTags["MB030RB06AndonStatus.MaterialCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_63 */}
      <div title={String((liveTags["IO 域_63"] ?? liveTags["IO 域_63"] ?? liveTags["MB030RB06AndonStatus.ProductionCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '504px', top: '64px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_63"] ?? liveTags["IO 域_63"] ?? liveTags["MB030RB06AndonStatus.ProductionCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_62 */}
      <div title={String((liveTags["IO 域_62"] ?? liveTags["IO 域_62"] ?? liveTags["MB030MANUALLOADINGAndonStatus.MaintenanceCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1136px', top: '31px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_62"] ?? liveTags["IO 域_62"] ?? liveTags["MB030MANUALLOADINGAndonStatus.MaintenanceCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_61 */}
      <div title={String((liveTags["IO 域_61"] ?? liveTags["IO 域_61"] ?? liveTags["MB030MANUALLOADINGAndonStatus.QualityCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '817px', top: '31px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_61"] ?? liveTags["IO 域_61"] ?? liveTags["MB030MANUALLOADINGAndonStatus.QualityCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_60 */}
      <div title={String((liveTags["IO 域_60"] ?? liveTags["IO 域_60"] ?? liveTags["MB030MANUALLOADINGAndonStatus.MaterialCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '817px', top: '64px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_60"] ?? liveTags["IO 域_60"] ?? liveTags["MB030MANUALLOADINGAndonStatus.MaterialCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_66 */}
      <div title={String((liveTags["IO 域_66"] ?? liveTags["IO 域_66"] ?? liveTags["MB030MANUALLOADINGAndonStatus.ProductionCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1136px', top: '64px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_66"] ?? liveTags["IO 域_66"] ?? liveTags["MB030MANUALLOADINGAndonStatus.ProductionCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_67 */}
      <div title={String((liveTags["IO 域_67"] ?? liveTags["IO 域_67"] ?? liveTags["MB050AndonStatus.MaintenanceCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '504px', top: '31px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_67"] ?? liveTags["IO 域_67"] ?? liveTags["MB050AndonStatus.MaintenanceCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_73 */}
      <div title={String((liveTags["IO 域_73"] ?? liveTags["IO 域_73"] ?? liveTags["MB050AndonStatus.QualityCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '185px', top: '31px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_73"] ?? liveTags["IO 域_73"] ?? liveTags["MB050AndonStatus.QualityCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_72 */}
      <div title={String((liveTags["IO 域_72"] ?? liveTags["IO 域_72"] ?? liveTags["MB050AndonStatus.MaterialCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '185px', top: '64px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_72"] ?? liveTags["IO 域_72"] ?? liveTags["MB050AndonStatus.MaterialCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_71 */}
      <div title={String((liveTags["IO 域_71"] ?? liveTags["IO 域_71"] ?? liveTags["MB050AndonStatus.ProductionCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '504px', top: '64px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_71"] ?? liveTags["IO 域_71"] ?? liveTags["MB050AndonStatus.ProductionCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_70 */}
      <div title={String((liveTags["IO 域_70"] ?? liveTags["IO 域_70"] ?? liveTags["MB060AndonStatus.MaintenanceCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1136px', top: '31px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_70"] ?? liveTags["IO 域_70"] ?? liveTags["MB060AndonStatus.MaintenanceCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_69 */}
      <div title={String((liveTags["IO 域_69"] ?? liveTags["IO 域_69"] ?? liveTags["MB060AndonStatus.QualityCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '817px', top: '31px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_69"] ?? liveTags["IO 域_69"] ?? liveTags["MB060AndonStatus.QualityCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_68 */}
      <div title={String((liveTags["IO 域_68"] ?? liveTags["IO 域_68"] ?? liveTags["MB060AndonStatus.MaterialCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '817px', top: '64px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_68"] ?? liveTags["IO 域_68"] ?? liveTags["MB060AndonStatus.MaterialCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_74 */}
      <div title={String((liveTags["IO 域_74"] ?? liveTags["IO 域_74"] ?? liveTags["MB060AndonStatus.ProductionCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1136px', top: '64px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_74"] ?? liveTags["IO 域_74"] ?? liveTags["MB060AndonStatus.ProductionCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_75 */}
      <div title={String((liveTags["IO 域_75"] ?? liveTags["IO 域_75"] ?? liveTags["MB030RB03AndonStatus.MaintenanceCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '504px', top: '31px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_75"] ?? liveTags["IO 域_75"] ?? liveTags["MB030RB03AndonStatus.MaintenanceCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_81 */}
      <div title={String((liveTags["IO 域_81"] ?? liveTags["IO 域_81"] ?? liveTags["MB030RB03AndonStatus.QualityCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '185px', top: '31px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_81"] ?? liveTags["IO 域_81"] ?? liveTags["MB030RB03AndonStatus.QualityCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_80 */}
      <div title={String((liveTags["IO 域_80"] ?? liveTags["IO 域_80"] ?? liveTags["MB030RB03AndonStatus.MaterialCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '185px', top: '64px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_80"] ?? liveTags["IO 域_80"] ?? liveTags["MB030RB03AndonStatus.MaterialCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_79 */}
      <div title={String((liveTags["IO 域_79"] ?? liveTags["IO 域_79"] ?? liveTags["MB030RB03AndonStatus.ProductionCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '504px', top: '64px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_79"] ?? liveTags["IO 域_79"] ?? liveTags["MB030RB03AndonStatus.ProductionCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_78 */}
      <div title={String((liveTags["IO 域_78"] ?? liveTags["IO 域_78"] ?? liveTags["MB030RB04AndonStatus.MaintenanceCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1136px', top: '31px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_78"] ?? liveTags["IO 域_78"] ?? liveTags["MB030RB04AndonStatus.MaintenanceCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_77 */}
      <div title={String((liveTags["IO 域_77"] ?? liveTags["IO 域_77"] ?? liveTags["MB030RB04AndonStatus.QualityCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '817px', top: '31px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_77"] ?? liveTags["IO 域_77"] ?? liveTags["MB030RB04AndonStatus.QualityCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_76 */}
      <div title={String((liveTags["IO 域_76"] ?? liveTags["IO 域_76"] ?? liveTags["MB030RB04AndonStatus.MaterialCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '817px', top: '64px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_76"] ?? liveTags["IO 域_76"] ?? liveTags["MB030RB04AndonStatus.MaterialCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_82 */}
      <div title={String((liveTags["IO 域_82"] ?? liveTags["IO 域_82"] ?? liveTags["MB030RB04AndonStatus.ProductionCall.Current_Time"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1136px', top: '64px', width: '126px', height: '32px' }}>
        <span className="truncate">{String((liveTags["IO 域_82"] ?? liveTags["IO 域_82"] ?? liveTags["MB030RB04AndonStatus.ProductionCall.Current_Time"] ?? '0.00'))}</span>
      </div>
      {/* Action Button: Move_Legend */}
      <button onClick={() => window.openSiemensLegendPopup && window.openSiemensLegendPopup()} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[11px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '1182px', top: '7px', width: '90px', height: '44px' }}>
        <span className="truncate w-full text-center">Legend</span>
      </button>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_1 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '9px', top: '97px', width: '84px', height: '44px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 1</span>
      </div>
      {/* Process Value IOField: IO 域_19 */}
      <div title={String((liveTags["IO 域_19"] ?? liveTags["IO 域_19"] ?? liveTags["Production_Station{0}.Target.Total_Shift_A"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '9px', top: '142px', width: '84px', height: '44px' }}>
        <span className="truncate">{String((liveTags["IO 域_19"] ?? liveTags["IO 域_19"] ?? liveTags["Production_Station{0}.Target.Total_Shift_A"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_5 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '261px', top: '97px', width: '84px', height: '44px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 5</span>
      </div>
      {/* Process Value IOField: IO 域_21 */}
      <div title={String((liveTags["IO 域_21"] ?? liveTags["IO 域_21"] ?? liveTags["Production_Station{0}.Actual.Shift_A_Delta_of_production"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '261px', top: '142px', width: '84px', height: '44px' }}>
        <span className="truncate">{String((liveTags["IO 域_21"] ?? liveTags["IO 域_21"] ?? liveTags["Production_Station{0}.Actual.Shift_A_Delta_of_production"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_3 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '93px', top: '97px', width: '84px', height: '44px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 3</span>
      </div>
      {/* Process Value IOField: IO 域_5 */}
      <div title={String((liveTags["IO 域_5"] ?? liveTags["IO 域_5"] ?? liveTags["Production_Station{0}.Actual.Total_Shift_A"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '93px', top: '142px', width: '84px', height: '44px' }}>
        <span className="truncate">{String((liveTags["IO 域_5"] ?? liveTags["IO 域_5"] ?? liveTags["Production_Station{0}.Actual.Total_Shift_A"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_4 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '177px', top: '97px', width: '84px', height: '44px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 4</span>
      </div>
      {/* Process Value IOField: IO 域_20 */}
      <div title={String((liveTags["IO 域_20"] ?? liveTags["IO 域_20"] ?? liveTags["Production_Station{0}.Actual.Shift_A_Plan_Production_Count"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '177px', top: '142px', width: '84px', height: '44px' }}>
        <span className="truncate">{String((liveTags["IO 域_20"] ?? liveTags["IO 域_20"] ?? liveTags["Production_Station{0}.Actual.Shift_A_Plan_Production_Count"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_6 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '345px', top: '97px', width: '84px', height: '44px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 6</span>
      </div>
      {/* Process Value IOField: IO 域_22 */}
      <div title={String((liveTags["IO 域_22"] ?? liveTags["IO 域_22"] ?? liveTags["Production_Station{0}.Actual.Shift_A_Current_JPH"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '345px', top: '142px', width: '84px', height: '44px' }}>
        <span className="truncate">{String((liveTags["IO 域_22"] ?? liveTags["IO 域_22"] ?? liveTags["Production_Station{0}.Actual.Shift_A_Current_JPH"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_18 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '431px', top: '97px', width: '84px', height: '44px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 18</span>
      </div>
      {/* Process Value IOField: IO 域_42 */}
      <div title={String((liveTags["IO 域_42"] ?? liveTags["IO 域_42"] ?? liveTags["Production_Station{0}.Target.Total_Shift_B"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '431px', top: '142px', width: '84px', height: '44px' }}>
        <span className="truncate">{String((liveTags["IO 域_42"] ?? liveTags["IO 域_42"] ?? liveTags["Production_Station{0}.Target.Total_Shift_B"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_19 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '683px', top: '97px', width: '84px', height: '44px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 19</span>
      </div>
      {/* Process Value IOField: IO 域_43 */}
      <div title={String((liveTags["IO 域_43"] ?? liveTags["IO 域_43"] ?? liveTags["Production_Station{0}.Actual.Shift_B_Delta_of_production"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '683px', top: '142px', width: '84px', height: '44px' }}>
        <span className="truncate">{String((liveTags["IO 域_43"] ?? liveTags["IO 域_43"] ?? liveTags["Production_Station{0}.Actual.Shift_B_Delta_of_production"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_20 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '515px', top: '97px', width: '84px', height: '44px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 20</span>
      </div>
      {/* Process Value IOField: IO 域_44 */}
      <div title={String((liveTags["IO 域_44"] ?? liveTags["IO 域_44"] ?? liveTags["Production_Station{0}.Actual.Total_Shift_B"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '515px', top: '142px', width: '84px', height: '44px' }}>
        <span className="truncate">{String((liveTags["IO 域_44"] ?? liveTags["IO 域_44"] ?? liveTags["Production_Station{0}.Actual.Total_Shift_B"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_21 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '599px', top: '97px', width: '84px', height: '44px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 21</span>
      </div>
      {/* Process Value IOField: IO 域_45 */}
      <div title={String((liveTags["IO 域_45"] ?? liveTags["IO 域_45"] ?? liveTags["Production_Station{0}.Actual.Shift_B_Plan_Production_Count"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '599px', top: '142px', width: '84px', height: '44px' }}>
        <span className="truncate">{String((liveTags["IO 域_45"] ?? liveTags["IO 域_45"] ?? liveTags["Production_Station{0}.Actual.Shift_B_Plan_Production_Count"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_22 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '767px', top: '97px', width: '84px', height: '44px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 22</span>
      </div>
      {/* Process Value IOField: IO 域_46 */}
      <div title={String((liveTags["IO 域_46"] ?? liveTags["IO 域_46"] ?? liveTags["Production_Station{0}.Actual.Shift_B_Current_JPH"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '767px', top: '142px', width: '84px', height: '44px' }}>
        <span className="truncate">{String((liveTags["IO 域_46"] ?? liveTags["IO 域_46"] ?? liveTags["Production_Station{0}.Actual.Shift_B_Current_JPH"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_25 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1105px', top: '97px', width: '84px', height: '44px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 25</span>
      </div>
      {/* Process Value IOField: IO 域_48 */}
      <div title={String((liveTags["IO 域_48"] ?? liveTags["IO 域_48"] ?? liveTags["Production_Station{0}.Actual.Shift_C_Delta_of_production"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1105px', top: '142px', width: '84px', height: '44px' }}>
        <span className="truncate">{String((liveTags["IO 域_48"] ?? liveTags["IO 域_48"] ?? liveTags["Production_Station{0}.Actual.Shift_C_Delta_of_production"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_28 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1189px', top: '97px', width: '84px', height: '44px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 28</span>
      </div>
      {/* Process Value IOField: IO 域_51 */}
      <div title={String((liveTags["IO 域_51"] ?? liveTags["IO 域_51"] ?? liveTags["Production_Station{0}.Actual.Shift_C_Current_JPH"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1189px', top: '142px', width: '84px', height: '44px' }}>
        <span className="truncate">{String((liveTags["IO 域_51"] ?? liveTags["IO 域_51"] ?? liveTags["Production_Station{0}.Actual.Shift_C_Current_JPH"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_7 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '9px', top: '188px', width: '84px', height: '44px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 7</span>
      </div>
      {/* Process Value IOField: IO 域_23 */}
      <div title={String((liveTags["IO 域_23"] ?? liveTags["IO 域_23"] ?? liveTags["Production_Station{0}.Target.Hourly_JPH_Target"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '9px', top: '233px', width: '84px', height: '44px' }}>
        <span className="truncate">{String((liveTags["IO 域_23"] ?? liveTags["IO 域_23"] ?? liveTags["Production_Station{0}.Target.Hourly_JPH_Target"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_8 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '177px', top: '188px', width: '84px', height: '44px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 8</span>
      </div>
      {/* Process Value IOField: IO 域_24 */}
      <div title={String((liveTags["IO 域_24"] ?? liveTags["IO 域_24"] ?? liveTags["Production_Buffer_Count"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '177px', top: '233px', width: '84px', height: '44px' }}>
        <span className="truncate">{String((liveTags["IO 域_24"] ?? liveTags["IO 域_24"] ?? liveTags["Production_Buffer_Count"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_38 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '93px', top: '188px', width: '84px', height: '44px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 38</span>
      </div>
      {/* Process Value IOField: IO 域_6 */}
      <div title={String((liveTags["IO 域_6"] ?? liveTags["IO 域_6"] ?? liveTags["Production_Buffer_Count_Next"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '93px', top: '233px', width: '84px', height: '44px' }}>
        <span className="truncate">{String((liveTags["IO 域_6"] ?? liveTags["IO 域_6"] ?? liveTags["Production_Buffer_Count_Next"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_39 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '261px', top: '188px', width: '84px', height: '44px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 39</span>
      </div>
      {/* Process Value IOField: IO 域_7 */}
      <div title={String((liveTags["IO 域_7"] ?? liveTags["IO 域_7"] ?? liveTags["Production_Buffer_Count_Previous"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '261px', top: '233px', width: '84px', height: '44px' }}>
        <span className="truncate">{String((liveTags["IO 域_7"] ?? liveTags["IO 域_7"] ?? liveTags["Production_Buffer_Count_Previous"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_24 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '853px', top: '97px', width: '84px', height: '44px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 24</span>
      </div>
      {/* Process Value IOField: IO 域_47 */}
      <div title={String((liveTags["IO 域_47"] ?? liveTags["IO 域_47"] ?? liveTags["Production_Station{0}.Target.Total_Shift_C"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '853px', top: '142px', width: '84px', height: '44px' }}>
        <span className="truncate">{String((liveTags["IO 域_47"] ?? liveTags["IO 域_47"] ?? liveTags["Production_Station{0}.Target.Total_Shift_C"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_26 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '937px', top: '97px', width: '84px', height: '44px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 26</span>
      </div>
      {/* Process Value IOField: IO 域_49 */}
      <div title={String((liveTags["IO 域_49"] ?? liveTags["IO 域_49"] ?? liveTags["Production_Station{0}.Actual.Total_Shift_C"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '937px', top: '142px', width: '84px', height: '44px' }}>
        <span className="truncate">{String((liveTags["IO 域_49"] ?? liveTags["IO 域_49"] ?? liveTags["Production_Station{0}.Actual.Total_Shift_C"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_27 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1021px', top: '97px', width: '84px', height: '44px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 27</span>
      </div>
      {/* Process Value IOField: IO 域_50 */}
      <div title={String((liveTags["IO 域_50"] ?? liveTags["IO 域_50"] ?? liveTags["Production_Station{0}.Actual.Shift_C_Plan_Production_Count"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1021px', top: '142px', width: '84px', height: '44px' }}>
        <span className="truncate">{String((liveTags["IO 域_50"] ?? liveTags["IO 域_50"] ?? liveTags["Production_Station{0}.Actual.Shift_C_Plan_Production_Count"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_9 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '937px', top: '188px', width: '84px', height: '44px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 9</span>
      </div>
      {/* Process Value IOField: IO 域_8 */}
      <div title={String((liveTags["IO 域_8"] ?? liveTags["IO 域_8"] ?? liveTags["Production_Station{0}.Target.Total"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '937px', top: '233px', width: '84px', height: '44px' }}>
        <span className="truncate">{String((liveTags["IO 域_8"] ?? liveTags["IO 域_8"] ?? liveTags["Production_Station{0}.Target.Total"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_10 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1021px', top: '188px', width: '84px', height: '44px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 10</span>
      </div>
      {/* Process Value IOField: IO 域_9 */}
      <div title={String((liveTags["IO 域_9"] ?? liveTags["IO 域_9"] ?? liveTags["Production_Station{0}.Actual.Total"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1021px', top: '233px', width: '84px', height: '44px' }}>
        <span className="truncate">{String((liveTags["IO 域_9"] ?? liveTags["IO 域_9"] ?? liveTags["Production_Station{0}.Actual.Total"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_14 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1105px', top: '188px', width: '84px', height: '44px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 14</span>
      </div>
      {/* Process Value IOField: IO 域_10 */}
      <div title={String((liveTags["IO 域_10"] ?? liveTags["IO 域_10"] ?? liveTags["Production_Station{0}.Actual.Day_Plan_Production_Count"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1105px', top: '233px', width: '84px', height: '44px' }}>
        <span className="truncate">{String((liveTags["IO 域_10"] ?? liveTags["IO 域_10"] ?? liveTags["Production_Station{0}.Actual.Day_Plan_Production_Count"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Title_ScreenOverview_X390_Y2_17 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1189px', top: '188px', width: '84px', height: '44px' }}>
        <span className="truncate font-sans">Title ScreenOverview X390 Y2 17</span>
      </div>
      {/* Process Value IOField: IO 域_11 */}
      <div title={String((liveTags["IO 域_11"] ?? liveTags["IO 域_11"] ?? liveTags["Production_Station{0}.Actual.Day_Delta_of_production"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1189px', top: '233px', width: '84px', height: '44px' }}>
        <span className="truncate">{String((liveTags["IO 域_11"] ?? liveTags["IO 域_11"] ?? liveTags["Production_Station{0}.Actual.Day_Delta_of_production"] ?? '0.00'))}</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_13 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '262px', top: '52px', width: '84px', height: '44px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Process Value IOField: IO 域_12 */}
      <div title={String((liveTags["IO 域_12"] ?? liveTags["IO 域_12"] ?? liveTags["Production_Station{0}.Actual.Shift_A_OEE"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '346px', top: '52px', width: '84px', height: '44px' }}>
        <span className="truncate">{String((liveTags["IO 域_12"] ?? liveTags["IO 域_12"] ?? liveTags["Production_Station{0}.Actual.Shift_A_OEE"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IO 域_13 */}
      <div title={String((liveTags["IO 域_13"] ?? liveTags["IO 域_13"] ?? liveTags["Production_Station{0}.Actual.Shift_B_OEE"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '767px', top: '52px', width: '84px', height: '44px' }}>
        <span className="truncate">{String((liveTags["IO 域_13"] ?? liveTags["IO 域_13"] ?? liveTags["Production_Station{0}.Actual.Shift_B_OEE"] ?? '0.00'))}</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_15 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '683px', top: '52px', width: '84px', height: '44px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Process Value IOField: IO 域_14 */}
      <div title={String((liveTags["IO 域_14"] ?? liveTags["IO 域_14"] ?? liveTags["Production_Station{0}.Actual.Shift_C_OEE"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '1188px', top: '53px', width: '84px', height: '44px' }}>
        <span className="truncate">{String((liveTags["IO 域_14"] ?? liveTags["IO 域_14"] ?? liveTags["Production_Station{0}.Actual.Shift_C_OEE"] ?? '0.00'))}</span>
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_16 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '1104px', top: '53px', width: '84px', height: '44px' }}>
        <span className="truncate">Andon</span>
      </div>
      {/* Header Label: Text_40 */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-xs flex items-center justify-center px-1.5 z-20" style={{ left: '8px', top: '10px', width: '133px', height: '27px' }}>
        <span className="truncate">Text 40</span>
      </div>
      {/* Header Label: Text_35 */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-xs flex items-center justify-center px-1.5 z-20" style={{ left: '8px', top: '10px', width: '133px', height: '27px' }}>
        <span className="truncate">Text 35</span>
      </div>
      {/* Header Label: Text_42 */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[11px] flex items-center justify-center px-1.5 z-20" style={{ left: '183px', top: '9px', width: '76px', height: '32px' }}>
        <span className="truncate">Text 42</span>
      </div>
      {/* Header Label: Text_37 */}
      <div className="absolute bg-transparent text-[#262221] font-medium text-[11px] flex items-center justify-center px-1.5 z-20" style={{ left: '183px', top: '9px', width: '76px', height: '32px' }}>
        <span className="truncate">Text 37</span>
      </div>
      {/* Diagnostic Row: Text_41 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '189px', top: '97px', width: '64px', height: '28px' }}>
        <span className="truncate font-sans">Text 41</span>
      </div>
      {/* Diagnostic Row: Text_36 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[11px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '189px', top: '97px', width: '64px', height: '28px' }}>
        <span className="truncate font-sans">Text 36</span>
      </div>
      {/* Live OPC UA Status Badge */}
      <div className="absolute bottom-1 right-2 z-30 px-2 py-0.5 rounded bg-slate-900/80 text-emerald-300 text-[10px] font-mono border border-emerald-500/40 flex items-center gap-2">
        <span>OPC UA Live: {opcUaCount} tags</span>
      </div>
    </div>
  );
}

export default AndonComponent;
