function SYSTEMSETTINGS1Component() {
  const [activeTab, setActiveTab] = useState('main');
  const [activeActuator, setActiveActuator] = useState(1);
  const [liveTags, setLiveTags] = useState({});
  const [opcUaCount, setOpcUaCount] = useState(0);

  useEffect(() => {
    let alive = true;
    const poll = async () => {
      try {
        const res = await fetch('/api/opcua/hmitags');
        const data = await res.json();
        if (!alive || !data.ok) return;
        const map = {};
        let good = 0;
        (data.tags || []).forEach(t => {
          if (t.status && t.status.startsWith('Good')) {
            good++;
            map[t.name] = t.value;
            map[t.plcTag] = t.value;
          }
        });
        setLiveTags(map);
        setOpcUaCount(good);
      } catch (_) {}
    };
    poll();
    const id = setInterval(poll, 1000);
    return () => { alive = false; clearInterval(id); };
  }, []);

  return (
    <div className="relative bg-[#CED3D7] text-[#262221] font-sans border border-[#9CAFB7] shadow-2xl overflow-hidden select-none" style={{ width: '1320px', height: '673px', minHeight: '673px' }}>
      {/* Siemens TIA Portal Engineering Background */}
      <div className="absolute inset-0 bg-[#CED3D7]" />
      <div className="absolute inset-0 bg-[radial-gradient(#9CAFB7_1.2px,transparent_1.2px)] bg-[size:16px_16px] opacity-70 pointer-events-none" />

      {/* Header Label: Title_ScreenOverview_X390_Y2 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '390px', top: '2px', width: '510px', height: '57px' }}>
        <span className="truncate">SYSTEM SETTINGS 1</span>
      </div>
      {/* Top Header Divider Line */}
      <div className="absolute border-t-2 border-[#9CAFB7] z-10" style={{ left: '0px', top: '64px', width: '100%' }} />
      {/* Group Container Rectangle: Frame_StandardProperties_1 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '825px', top: '327px', width: '350px', height: '121px' }} />
      {/* Group Container Rectangle: Frame_HMIData */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '825px', top: '70px', width: '350px', height: '121px' }} />
      {/* Group Container Rectangle: Frame_StandardProperties */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '465px', top: '70px', width: '350px', height: '121px' }} />
      {/* Group Container Rectangle: Frame_SafetyData */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '465px', top: '201px', width: '350px', height: '121px' }} />
      {/* Group Container Rectangle: Frame_PLC_Checksum */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '105px', top: '332px', width: '710px', height: '121px' }} />
      {/* Process Value IOField: Checksum_Textlists_DateTime */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '222px', top: '422px', width: '215px', height: '25px' }}>
        <span>0.00</span>
      </div>
      {/* Diagnostic Row: Text_Before */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '635px', top: '334px', width: '170px', height: '25px' }}>
        <span className="truncate font-sans">Text Before</span>
      </div>
      {/* Diagnostic Row: Text_Safety_Checksum_1 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '107px', top: '395px', width: '110px', height: '25px' }}>
        <span className="truncate font-sans">Text Safety Checksum 1</span>
      </div>
      {/* Process Value IOField: Checksum_Safety_Current */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '438px', top: '395px', width: '185px', height: '25px' }}>
        <span>0.00</span>
      </div>
      {/* Process Value IOField: Checksum_Safety_Before */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '625px', top: '395px', width: '185px', height: '25px' }}>
        <span>0.00</span>
      </div>
      {/* Diagnostic Row: Text_Textlists_Checksum */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '107px', top: '422px', width: '110px', height: '25px' }}>
        <span className="truncate font-sans">Text Textlists Checksum</span>
      </div>
      {/* Process Value IOField: Checksum_Textlists_Current */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '438px', top: '422px', width: '185px', height: '25px' }}>
        <span>0.00</span>
      </div>
      {/* Process Value IOField: Checksum_Textlists_Before */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '625px', top: '422px', width: '185px', height: '25px' }}>
        <span>0.00</span>
      </div>
      {/* Diagnostic Row: Text_DateTime */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '311px', top: '335px', width: '120px', height: '25px' }}>
        <span className="truncate font-sans">Text DateTime</span>
      </div>
      {/* Process Value IOField: Checksum_Standard_DateTime */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '222px', top: '368px', width: '215px', height: '25px' }}>
        <span>0.00</span>
      </div>
      {/* Process Value IOField: Checksum_Safety_DateTime */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '222px', top: '395px', width: '215px', height: '25px' }}>
        <span>0.00</span>
      </div>
      {/* Process Value IOField: Checksum_Standard_Before */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '625px', top: '368px', width: '185px', height: '25px' }}>
        <span>0.00</span>
      </div>
      {/* Group Container Rectangle: Frame_Checksum_Standard_DateTime */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '221px', top: '367px', width: '217px', height: '27px' }} />
      {/* Group Container Rectangle: Frame_Checksum_Textlists_Current */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '437px', top: '421px', width: '187px', height: '27px' }} />
      {/* Group Container Rectangle: Frame_Checksum_Safety_DateTime */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '221px', top: '394px', width: '217px', height: '27px' }} />
      {/* Group Container Rectangle: Frame_Checksum_Standard_Current */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '437px', top: '367px', width: '187px', height: '27px' }} />
      {/* Diagnostic Row: Title_PLC-Checksum */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '106px', top: '333px', width: '170px', height: '25px' }}>
        <span className="truncate font-sans">Title PLC-Checksum</span>
      </div>
      {/* Diagnostic Row: Text_Current */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '453px', top: '334px', width: '170px', height: '25px' }}>
        <span className="truncate font-sans">Text Current</span>
      </div>
      {/* Diagnostic Row: Text_Standard_Checksum */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '107px', top: '368px', width: '110px', height: '25px' }}>
        <span className="truncate font-sans">Text Standard Checksum</span>
      </div>
      {/* Process Value IOField: Checksum_Standard_Current */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '438px', top: '368px', width: '185px', height: '25px' }}>
        <span>0.00</span>
      </div>
      {/* Group Container Rectangle: Frame_Checksum_Textlists_DateTime */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '221px', top: '421px', width: '217px', height: '27px' }} />
      {/* Diagnostic Row: Title_SMC-Diag */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '826px', top: '328px', width: '145px', height: '25px' }}>
        <span className="truncate font-sans">Title SMC-Diag</span>
      </div>
      {/* Siemens Bar Widget: Bar_SMCAssignedIn */}
      <div className="absolute bg-[#CBD5E1] border border-[#94A3B8] rounded-sm overflow-hidden p-0.5 z-10" style={{ left: '1006px', top: '344px', width: '148px', height: '10px' }}>
        <div className="h-full bg-gradient-to-r from-cyan-600 to-emerald-500 rounded-sm" style={{ width: '68%' }} />
      </div>
      {/* Diagnostic Row: Text_ */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-semibold text-[8px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1154px', top: '344px', width: '14px', height: '10px' }}>
        <span className="truncate font-sans">Text</span>
      </div>
      {/* Process Value IOField: IOField_WarningFromMemorySpace */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '954px', top: '390px', width: '50px', height: '25px' }}>
        <span>0.00</span>
      </div>
      {/* Process Value IOField: IOField_AlarmFromMemorySpace */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '1118px', top: '390px', width: '50px', height: '25px' }}>
        <span>0.00</span>
      </div>
      {/* Group Container Rectangle: Frame_Checksum_Safety_Current */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '437px', top: '394px', width: '187px', height: '27px' }} />
      {/* Group Container Rectangle: Rectangle_UsedLifetimeRed */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '953px', top: '416px', width: '52px', height: '27px' }} />
      {/* Process Value IOField: IOField_SMCAssigned */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '1083px', top: '362px', width: '85px', height: '25px' }}>
        <span>0.00</span>
      </div>
      {/* Process Value IOField: IOField_SMCMemorySize */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '919px', top: '362px', width: '85px', height: '25px' }}>
        <span>0.00</span>
      </div>
      {/* Process Value IOField: IOField_UsedLifetime */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '954px', top: '417px', width: '50px', height: '25px' }}>
        <span>0.00</span>
      </div>
      {/* Process Value IOField: IOField_ParaLifetime */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '1118px', top: '417px', width: '50px', height: '25px' }}>
        <span>0.00</span>
      </div>
      {/* Group Container Rectangle: Rectangle_SMCAssignedOrange */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '1082px', top: '362px', width: '87px', height: '27px' }} />
      {/* Group Container Rectangle: Rectangle_SMCAssignedRed */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '1082px', top: '362px', width: '87px', height: '27px' }} />
      {/* Diagnostic Row: Text_ParaLifetime */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1005px', top: '417px', width: '110px', height: '25px' }}>
        <span className="truncate font-sans">Text ParaLifetime</span>
      </div>
      {/* Process Value IOField: PLCPropertiesMaxCycleTime */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '677px', top: '106px', width: '90px', height: '25px' }}>
        <span>0.00</span>
      </div>
      {/* Diagnostic Row: Text_PLCMinPropertiesCycleTime */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '467px', top: '133px', width: '250px', height: '25px' }}>
        <span className="truncate font-sans">Text PLCMinPropertiesCycleTime</span>
      </div>
      {/* Process Value IOField: PLCPropertiesMinCycleTime */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '677px', top: '133px', width: '90px', height: '25px' }}>
        <span>0.00</span>
      </div>
      {/* Diagnostic Row: Text_PLCPropertiesComm */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '467px', top: '160px', width: '250px', height: '25px' }}>
        <span className="truncate font-sans">Text PLCPropertiesComm</span>
      </div>
      {/* Process Value IOField: PLCPropertiesComm */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '677px', top: '160px', width: '90px', height: '25px' }}>
        <span>0.00</span>
      </div>
      {/* Diagnostic Row: Title_PLC-Settings */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '466px', top: '71px', width: '300px', height: '25px' }}>
        <span className="truncate font-sans">Title PLC-Settings</span>
      </div>
      {/* Diagnostic Row: Title_HMIData */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '826px', top: '71px', width: '170px', height: '25px' }}>
        <span className="truncate font-sans">Title HMIData</span>
      </div>
      {/* Diagnostic Row: Text_HMINumber */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '827px', top: '106px', width: '180px', height: '25px' }}>
        <span className="truncate font-sans">Text HMINumber</span>
      </div>
      {/* Process Value IOField: HMINumber */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '1069px', top: '106px', width: '100px', height: '25px' }}>
        <span>0.00</span>
      </div>
      {/* Diagnostic Row: Text_SMCMemorySize */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '827px', top: '362px', width: '105px', height: '25px' }}>
        <span className="truncate font-sans">Text SMCMemorySize</span>
      </div>
      {/* Diagnostic Row: Text_UsedLifetime */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '827px', top: '417px', width: '125px', height: '25px' }}>
        <span className="truncate font-sans">Text UsedLifetime</span>
      </div>
      {/* Diagnostic Row: Text_WarningFromMemorySpace */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '827px', top: '390px', width: '125px', height: '25px' }}>
        <span className="truncate font-sans">Text WarningFromMemorySpace</span>
      </div>
      {/* Diagnostic Row: Text_SMCAssigned */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1005px', top: '362px', width: '90px', height: '25px' }}>
        <span className="truncate font-sans">Text SMCAssigned</span>
      </div>
      {/* Diagnostic Row: Text_AlarmFromMemorySpace */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1005px', top: '390px', width: '110px', height: '25px' }}>
        <span className="truncate font-sans">Text AlarmFromMemorySpace</span>
      </div>
      {/* Diagnostic Row: Text_PLCMaxPropertiesCycleTime */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '467px', top: '106px', width: '250px', height: '25px' }}>
        <span className="truncate font-sans">Text PLCMaxPropertiesCycleTime</span>
      </div>
      {/* Diagnostic Row: Title_PLC-SafetyData_1 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '106px', top: '202px', width: '225px', height: '25px' }}>
        <span className="truncate font-sans">Title PLC-SafetyData 1</span>
      </div>
      {/* Diagnostic Row: Text_PLCSafetyMinCycleTime */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '107px', top: '264px', width: '240px', height: '25px' }}>
        <span className="truncate font-sans">Text PLCSafetyMinCycleTime</span>
      </div>
      {/* Diagnostic Row: Text_PLCSafetyMaxCycleTime */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '107px', top: '291px', width: '240px', height: '25px' }}>
        <span className="truncate font-sans">Text PLCSafetyMaxCycleTime</span>
      </div>
      {/* Process Value IOField: PLCSafatyMinCycleTime */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '350px', top: '264px', width: '90px', height: '25px' }}>
        <span>0.00</span>
      </div>
      {/* Process Value IOField: PLCSafetyMaxCycleTime */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '350px', top: '291px', width: '90px', height: '25px' }}>
        <span>0.00</span>
      </div>
      {/* Diagnostic Row: Title_SafetyModeDeaktiv */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '636px', top: '204px', width: '225px', height: '25px' }}>
        <span className="truncate font-sans">Title SafetyModeDeaktiv</span>
      </div>
      {/* Diagnostic Row: Text_FSignatur */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '467px', top: '237px', width: '150px', height: '25px' }}>
        <span className="truncate font-sans">Text FSignatur</span>
      </div>
      {/* Diagnostic Row: Title_PLC-SafetyData */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '466px', top: '203px', width: '160px', height: '25px' }}>
        <span className="truncate font-sans">Title PLC-SafetyData</span>
      </div>
      {/* Diagnostic Row: Text_FTimeStamp */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '467px', top: '264px', width: '150px', height: '25px' }}>
        <span className="truncate font-sans">Text FTimeStamp</span>
      </div>
      {/* Process Value IOField: FTimeStamp */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '636px', top: '264px', width: '225px', height: '25px' }}>
        <span>0.00</span>
      </div>
      {/* Diagnostic Row: Title_SafetyModeAktiv */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '636px', top: '204px', width: '225px', height: '25px' }}>
        <span className="truncate font-sans">Title SafetyModeAktiv</span>
      </div>
      {/* Process Value IOField: FSignatur */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '636px', top: '237px', width: '225px', height: '25px' }}>
        <span>0.00</span>
      </div>
      {/* Process Value IOField: PLCSafetyCycleTime */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '350px', top: '237px', width: '90px', height: '25px' }}>
        <span>0.00</span>
      </div>
      {/* Diagnostic Row: Text_PLCCycleTime */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '107px', top: '106px', width: '248px', height: '25px' }}>
        <span className="truncate font-sans">Text PLCCycleTime</span>
      </div>
      {/* Process Value IOField: PLCCycleTime */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '350px', top: '106px', width: '90px', height: '25px' }}>
        <span>0.00</span>
      </div>
      {/* Diagnostic Row: Title_PLC-StandardData */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '106px', top: '71px', width: '250px', height: '25px' }}>
        <span className="truncate font-sans">Title PLC-StandardData</span>
      </div>
      {/* Diagnostic Row: Text_PLCMinCycleTime */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '107px', top: '133px', width: '248px', height: '25px' }}>
        <span className="truncate font-sans">Text PLCMinCycleTime</span>
      </div>
      {/* Diagnostic Row: Text_PLCMaxCycleTime */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '107px', top: '160px', width: '248px', height: '25px' }}>
        <span className="truncate font-sans">Text PLCMaxCycleTime</span>
      </div>
      {/* Process Value IOField: PLCMinCycleTime */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '350px', top: '133px', width: '90px', height: '25px' }}>
        <span>0.00</span>
      </div>
      {/* Process Value IOField: PLCMaxCycleTime */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '350px', top: '160px', width: '90px', height: '25px' }}>
        <span>0.00</span>
      </div>
      {/* Diagnostic Row: Text_PLCSafetyCycleTime */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '107px', top: '237px', width: '240px', height: '25px' }}>
        <span className="truncate font-sans">Text PLCSafetyCycleTime</span>
      </div>
      {/* Diagnostic Row: Title_PMLogon */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '827px', top: '133px', width: '100px', height: '25px' }}>
        <span className="truncate font-sans">Title PMLogon</span>
      </div>
      {/* Diagnostic Row: Text_CardUID */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '827px', top: '160px', width: '120px', height: '25px' }}>
        <span className="truncate font-sans">Text CardUID</span>
      </div>
      {/* Diagnostic Row: Text_NoCard */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1015px', top: '133px', width: '150px', height: '25px' }}>
        <span className="truncate font-sans">Text NoCard</span>
      </div>
      {/* Diagnostic Row: Text_CardAvailable */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1015px', top: '133px', width: '150px', height: '25px' }}>
        <span className="truncate font-sans">Text CardAvailable</span>
      </div>
      {/* Process Value IOField: IOField_CardUID */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '951px', top: '160px', width: '220px', height: '25px' }}>
        <span>0.00</span>
      </div>
      {/* Action Button: Button_CurveFCycleTimes */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_CurveFCycleTimes')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-sm rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '105px', top: '201px', width: '345px', height: '121px' }}>
        <span className="truncate w-full text-center">CurveFCycleTimes</span>
      </button>
      {/* Action Button: Button_CurveStdCycleTimes */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_CurveStdCycleTimes')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-sm rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '105px', top: '70px', width: '345px', height: '121px' }}>
        <span className="truncate w-full text-center">CurveStdCycleTimes</span>
      </button>
      {/* Action Button: Button_SICARHelp */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_SICARHelp')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '1182px', top: '2px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">SICARHelp</span>
      </button>
      {/* Action Button: Button_Language */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_Language')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '1183px', top: '137px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Language</span>
      </button>
      {/* Action Button: Button_UpdateSMC */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_UpdateSMC')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '1183px', top: '204px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">UpdateSMC</span>
      </button>
      {/* Action Button: Button_DeleteBuffer */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_DeleteBuffer')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '1090px', top: '2px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">DeleteBuffer</span>
      </button>
      {/* Action Button: Button_Stop RT */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_Stop RT')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '1184px', top: '271px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Stop RT</span>
      </button>
      {/* Action Button: Button_ResetFMinMaxTimes */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_ResetFMinMaxTimes')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '1px', top: '201px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">ResetFMinMaxTimes</span>
      </button>
      {/* Action Button: Button_ResetStdMinMaxTimes */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_ResetStdMinMaxTimes')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '1px', top: '70px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">ResetStdMinMaxTimes</span>
      </button>
      {/* Action Button: Button_SaveSettings */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_SaveSettings')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '1183px', top: '70px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">SaveSettings</span>
      </button>
      {/* Action Button: Button_SystemSettings */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_SystemSettings')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '94px', top: '2px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">SystemSettings</span>
      </button>
      {/* Action Button: Button_UpdateSMC_1 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_UpdateSMC_1')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '1px', top: '332px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">UpdateSMC 1</span>
      </button>
      {/* Action Button: Button_Back */}
      <button onClick={() => window.historyBackOrStation && window.historyBackOrStation()} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '2px', top: '2px', width: '90px', height: '60px' }}>
        <span className="flex items-center gap-1.5 truncate"><img src="/tia_graphics/SICAR_Back01_Black_24x12.png" alt="" className="w-3.5 h-2.5 brightness-200 invert" onError={(e)=>{e.target.style.display='none';}} /><span className="truncate">Back</span></span>
      </button>
      {/* Live OPC UA Status Badge */}
      <div className="absolute bottom-1 right-2 z-30 px-2 py-0.5 rounded bg-slate-900/80 text-emerald-300 text-[10px] font-mono border border-emerald-500/40 flex items-center gap-2">
        <span>OPC UA Live: {opcUaCount} tags</span>
        <span className="text-cyan-300">| RDF Tags: runtimeStnd_minCycle={String(liveTags['runtimeStnd_minCycle'] ?? '-')}, GlobalInterfaceglobalHmi.runtimeStnd.minCycle={String(liveTags['GlobalInterfaceglobalHmi.runtimeStnd.minCycle'] ?? '-')}, runtimeStnd_maxCycle={String(liveTags['runtimeStnd_maxCycle'] ?? '-')}, GlobalInterfaceglobalHmi.runtimeStnd.maxCycle={String(liveTags['GlobalInterfaceglobalHmi.runtimeStnd.maxCycle'] ?? '-')}, runtimeSafety_prevCycle={String(liveTags['runtimeSafety_prevCycle'] ?? '-')}, GlobalInterfaceglobalHmi.runtimeSafety.prevCycle={String(liveTags['GlobalInterfaceglobalHmi.runtimeSafety.prevCycle'] ?? '-')}, runtimeStnd_prevCycle={String(liveTags['runtimeStnd_prevCycle'] ?? '-')}, GlobalInterfaceglobalHmi.runtimeStnd.prevCycle={String(liveTags['GlobalInterfaceglobalHmi.runtimeStnd.prevCycle'] ?? '-')}, WinccRT_Stop_Selected={String(liveTags['WinccRT_Stop_Selected'] ?? '-')}</span>
      </div>
    </div>
  );
}
