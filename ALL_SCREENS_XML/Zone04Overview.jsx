function Zone04OverviewComponent() {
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
    <div className="relative bg-[#CED3D7] text-[#262221] font-sans border border-[#9CAFB7] shadow-2xl overflow-hidden select-none" style={{ width: '1513px', height: '694px', minHeight: '694px' }}>
      {/* Siemens TIA Portal Engineering Background */}
      <div className="absolute inset-0 bg-[#CED3D7]" />
      <div className="absolute inset-0 bg-[radial-gradient(#9CAFB7_1.2px,transparent_1.2px)] bg-[size:16px_16px] opacity-70 pointer-events-none" />

      {/* Action Button: Button_Overview_LegendᆉY2 */}
      <button onClick={() => window.openSiemensLegendPopup && window.openSiemensLegendPopup()} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '1185px', top: '2px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Legend</span>
      </button>
      {/* Action Button: Button_Back */}
      <button onClick={() => window.historyBackOrStation && window.historyBackOrStation()} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '2px', top: '4px', width: '90px', height: '60px' }}>
        <span className="flex items-center gap-1.5 truncate"><img src="/tia_graphics/SICAR_Back01_Black_24x12.png" alt="" className="w-3.5 h-2.5 brightness-200 invert" onError={(e)=>{e.target.style.display='none';}} /><span className="truncate">Back</span></span>
      </button>
      {/* Siemens Graphic View: Graphic view_15 */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '314px', top: '334px', width: '42px', height: '35px' }}>
        <img src="/tia_graphics/SICAR_Rollerblade_Horizontal_77x34.png" alt="Graphic view_15" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Group Container Rectangle: Rectangle_11 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '1027px', top: '357px', width: '446px', height: '10px' }} />
      {/* Group Container Rectangle: Rectangle_13 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '27px', top: '576px', width: '500px', height: '8px' }} />
      {/* Optical Safety Light Barrier: 图形 IO 域_26 */}
      <div className="absolute flex items-center justify-center z-15 pointer-events-none" style={{ left: '547px', top: '521px', width: '15px', height: '122px' }}>
        <img src="/tia_graphics/barr_V_yellow.png" alt="Light Barrier" className="w-full h-full object-fill opacity-90 drop-shadow-sm" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Action Button: Button_Overview_LegendᆉY2_1 */}
      <button onClick={() => window.openSiemensLegendPopup && window.openSiemensLegendPopup()} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '1092px', top: '2px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">Legend</span>
      </button>
      {/* Action Button: Button_Overview_LegendᆉY2_2 */}
      <button onClick={() => window.openSiemensLegendPopup && window.openSiemensLegendPopup()} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-sm rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '986px', top: '2px', width: '103px', height: '60px' }}>
        <span className="truncate w-full text-center">Legend</span>
      </button>
      {/* Emergency Stop Safety Icon: Emerg_3 */}
      <div className="absolute flex items-center justify-center z-20 pointer-events-auto cursor-pointer" style={{ left: '731px', top: '83px', width: '52px', height: '56px' }}>
        <img src="/tia_graphics/Emerg_red.png" alt="E-Stop" className="w-full h-full object-contain filter drop-shadow hover:scale-105 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Header Label: Title_ScreenOverview_X390_Y2_1 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '384px', top: '4px', width: '510px', height: '57px' }}>
        <span className="truncate">Zone04Overview</span>
      </div>
      {/* Siemens Graphic View: Graphic view_1 */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '946px', top: '330px', width: '42px', height: '35px' }}>
        <img src="/tia_graphics/SICAR_Rollerblade_Horizontal_77x34.png" alt="Graphic view_1" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Emergency Stop Safety Icon: Emerg_1 */}
      <div className="absolute flex items-center justify-center z-20 pointer-events-auto cursor-pointer" style={{ left: '334px', top: '588px', width: '52px', height: '56px' }}>
        <img src="/tia_graphics/Emerg_red.png" alt="E-Stop" className="w-full h-full object-contain filter drop-shadow hover:scale-105 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Action Button: Button_Overview_LegendᆉY2_3 */}
      <button onClick={() => window.openSiemensLegendPopup && window.openSiemensLegendPopup()} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-sm rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '106px', top: '2px', width: '103px', height: '60px' }}>
        <span className="truncate w-full text-center">Legend</span>
      </button>
      {/* Siemens Faceplate Modular Container: Faceplate container_16 */}
      <div className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '527px', top: '192px', width: '152px', height: '87px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #16</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 ml-0.5"></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">[FP: Station Actuator #16]</span>
        </div>
      </div>
      {/* Siemens Enclosing Station Cell Container: Faceplate container_10 */}
      <div className="absolute bg-[#ECEFF1]/50 border border-[#B0BEC5] rounded-md shadow-sm flex flex-col p-2 pointer-events-none z-10" style={{ left: '359px', top: '284px', width: '362px', height: '136px' }}>
        <div className="flex items-center justify-between border-b border-[#CFD8DC] pb-1 mb-1 pointer-events-auto">
          <span className="text-[11px] font-bold text-[#37474F] tracking-wide uppercase">Station Actuator #10</span>
          <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-sm" title="Online"></span>
        </div>
      </div>
      {/* Siemens Graphic View: Graphic view_2 */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '520px', top: '76px', width: '79px', height: '51px' }}>
        <img src="/tia_graphics/SICAR_Rollerblade_Horizontal_77x34.png" alt="Graphic view_2" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Siemens Graphic View: Graphic view_3 */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '521px', top: '603px', width: '79px', height: '51px' }}>
        <img src="/tia_graphics/SICAR_Rollerblade_Horizontal_77x34.png" alt="Graphic view_3" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Group Container Rectangle: Rectangle_1 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '619px', top: '575px', width: '625px', height: '9px' }} />
      {/* Optical Safety Light Barrier: 图形 IO 域_1 */}
      <div className="absolute flex items-center justify-center z-15 pointer-events-none" style={{ left: '553px', top: '78px', width: '15px', height: '122px' }}>
        <img src="/tia_graphics/barr_V_yellow.png" alt="Light Barrier" className="w-full h-full object-fill opacity-90 drop-shadow-sm" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Group Container Rectangle: Rectangle_2 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '633px', top: '137px', width: '620px', height: '9px' }} />
      {/* Group Container Rectangle: Rectangle_3 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '32px', top: '135px', width: '466px', height: '9px' }} />
      {/* Header Interactive Selector Dropdown: 符号 IO 域_4 */}
      <select onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('SelectJGValve', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-[11px] rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '355px', top: '86px', width: '43px', height: '40px' }}>
        <option value="SelectJGValve">SelectJGValve</option>
        <option value="Gripper_Valves">JG Gripper Valves</option>
        <option value="Lifter_Valves">JG Lifter Valves</option>
        <option value="Clamp_Valves">JG Clamping Valves</option>
      </select>
      {/* Diagnostic Row: Text_15 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '238px', top: '83px', width: '160px', height: '40px' }}>
        <span className="truncate font-sans">Text 15</span>
      </div>
      {/* Header Interactive Selector Dropdown: 符号 IO 域_1 */}
      <select onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('Valve1To8Pos', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-[11px] rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '991px', top: '600px', width: '43px', height: '40px' }}>
        <option value="Valve1To8Pos">Valve1To8Pos</option>
        <option value="Valve9To16Pos">Valve9To16Pos</option>
        <option value="Valve17To24Pos">Valve17To24Pos</option>
      </select>
      {/* Diagnostic Row: Text_1 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '874px', top: '597px', width: '160px', height: '40px' }}>
        <span className="truncate font-sans">Text 1</span>
      </div>
      {/* Siemens Faceplate Modular Container: 面板容器_1 */}
      <div className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '473px', top: '315px', width: '126px', height: '91px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Primary Drive Unit (M1)</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 ml-0.5"></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">[FP: Primary Drive Unit (M1)]</span>
        </div>
      </div>
      {/* Siemens Faceplate Modular Container: Faceplate container_11 */}
      <div className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '149px', top: '315px', width: '125px', height: '90px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #11</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 ml-0.5"></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">[FP: Station Actuator #11]</span>
        </div>
      </div>
      {/* Siemens Faceplate Modular Container: Faceplate container_12 */}
      <div className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '785px', top: '315px', width: '125px', height: '90px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Station Actuator #12</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 ml-0.5"></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">[FP: Station Actuator #12]</span>
        </div>
      </div>
      {/* Schematic Trace: 线_4 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '595px', top: '374px', width: '191px' }} />
      {/* Schematic Trace: 线_3 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '264px', top: '372px', width: '213px' }} />
      {/* Schematic Trace: 线_10 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '44px', top: '374px', width: '107px' }} />
      {/* Live OPC UA Status Badge */}
      <div className="absolute bottom-1 right-2 z-30 px-2 py-0.5 rounded bg-slate-900/80 text-emerald-300 text-[10px] font-mono border border-emerald-500/40 flex items-center gap-2">
        <span>OPC UA Live: {opcUaCount} tags</span>
      </div>
    </div>
  );
}
