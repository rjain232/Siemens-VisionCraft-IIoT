function MarriageMB200MB200R04Component() {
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
    <div className="relative bg-[#CED3D7] text-[#262221] font-sans border border-[#9CAFB7] shadow-2xl overflow-hidden select-none" style={{ width: '1293px', height: '710px', minHeight: '710px' }}>
      {/* Siemens TIA Portal Engineering Background */}
      <div className="absolute inset-0 bg-[#CED3D7]" />
      <div className="absolute inset-0 bg-[radial-gradient(#9CAFB7_1.2px,transparent_1.2px)] bg-[size:16px_16px] opacity-70 pointer-events-none" />

      {/* Group Container Rectangle: Rectangle_3 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '20px', top: '591px', width: '615px', height: '79px' }} />
      {/* Group Container Rectangle: Rectangle_5 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '648px', top: '67px', width: '605px', height: '40px' }} />
      {/* Header Label: Casella di testo_26 */}
      <div className="absolute bg-transparent text-[#262221] font-bold text-sm flex items-center justify-center px-1.5 z-20" style={{ left: '23px', top: '6px', width: '1230px', height: '53px' }}>
        <span className="truncate">Casella di testo 26</span>
      </div>
      {/* Action Button: Button_15 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_15')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-sm rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '237px', top: '598px', width: '180px', height: '66px' }}>
        <span className="truncate w-full text-center">15</span>
      </button>
      {/* Action Button: Button_14 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_14')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-sm rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '22px', top: '598px', width: '180px', height: '66px' }}>
        <span className="truncate w-full text-center">14</span>
      </button>
      {/* Action Button: Fusszeile_Button_ManualOPMode1_3 */}
      <button onClick={() => window.togglePlcManualMode && window.togglePlcManualMode('Fusszeile_Button_ManualOPMode1_3')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-sm rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '648px', top: '591px', width: '605px', height: '79px' }}>
        <span className="truncate w-full text-center">Manual OP 3</span>
      </button>
      {/* Diagnostic Row: Text_9 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '799px', top: '78px', width: '249px', height: '23px' }}>
        <span className="truncate font-sans">Text 9</span>
      </div>
      {/* Group Container Rectangle: Rectangle_2 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '357px', top: '109px', width: '278px', height: '479px' }} />
      {/* Schematic Trace: Line_23 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '357px', top: '317px', width: '278px' }} />
      {/* Schematic Trace: Line_45 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '357px', top: '421px', width: '278px' }} />
      {/* Schematic Trace: Line_46 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '357px', top: '474px', width: '278px' }} />
      {/* Schematic Trace: Line_47 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '357px', top: '530px', width: '278px' }} />
      {/* Group Container Rectangle: Rectangle_6 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '357px', top: '67px', width: '278px', height: '40px' }} />
      {/* Diagnostic Row: Text_10 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '398px', top: '76px', width: '195px', height: '28px' }}>
        <span className="truncate font-sans">Text 10</span>
      </div>
      {/* Schematic Trace: Line_55 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '357px', top: '211px', width: '278px' }} />
      {/* Diagnostic Row: Text_2 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '419px', top: '108px', width: '124px', height: '53px' }}>
        <span className="truncate font-sans">Text 2</span>
      </div>
      {/* Diagnostic Row: Text_15 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '419px', top: '158px', width: '158px', height: '53px' }}>
        <span className="truncate font-sans">Text 15</span>
      </div>
      {/* Diagnostic Row: Text_16 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '419px', top: '211px', width: '207px', height: '53px' }}>
        <span className="truncate font-sans">Text 16</span>
      </div>
      {/* Diagnostic Row: Text_1 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '419px', top: '264px', width: '124px', height: '53px' }}>
        <span className="truncate font-sans">Text 1</span>
      </div>
      {/* Diagnostic Row: Text_17 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '419px', top: '317px', width: '174px', height: '53px' }}>
        <span className="truncate font-sans">Text 17</span>
      </div>
      {/* Diagnostic Row: Text_3 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '419px', top: '369px', width: '124px', height: '53px' }}>
        <span className="truncate font-sans">Text 3</span>
      </div>
      {/* Diagnostic Row: Text_4 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '419px', top: '422px', width: '124px', height: '53px' }}>
        <span className="truncate font-sans">Text 4</span>
      </div>
      {/* Diagnostic Row: Text_5 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '419px', top: '474px', width: '124px', height: '53px' }}>
        <span className="truncate font-sans">Text 5</span>
      </div>
      {/* Diagnostic Row: Text_6 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-sm flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '419px', top: '531px', width: '124px', height: '53px' }}>
        <span className="truncate font-sans">Text 6</span>
      </div>
      {/* Schematic Trace: Line_1 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '358px', top: '369px', width: '278px' }} />
      {/* Schematic Trace: Line_2 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '352px', top: '264px', width: '278px' }} />
      {/* Schematic Trace: Line_3 */}
      <div className="absolute border-t border-[#838C5F]/80 z-10 pointer-events-none" style={{ left: '360px', top: '159px', width: '278px' }} />
      {/* Group Container Rectangle: Rectangle_4 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '22px', top: '67px', width: '327px', height: '40px' }} />
      {/* Diagnostic Row: Text_7 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '60px', top: '78px', width: '251px', height: '23px' }}>
        <span className="truncate font-sans">Text 7</span>
      </div>
      {/* Action Button: Button_26 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_26')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '22px', top: '110px', width: '108px', height: '23px' }}>
        <span className="truncate w-full text-center">26</span>
      </button>
      {/* Action Button: Button_7 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_7')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '22px', top: '134px', width: '108px', height: '21px' }}>
        <span className="truncate w-full text-center">7</span>
      </button>
      {/* Action Button: Button_2 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_2')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '22px', top: '154px', width: '108px', height: '21px' }}>
        <span className="truncate w-full text-center">2</span>
      </button>
      {/* Action Button: Button_1 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_1')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '22px', top: '175px', width: '108px', height: '21px' }}>
        <span className="truncate w-full text-center">1</span>
      </button>
      {/* Action Button: Button_4 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_4')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '22px', top: '194px', width: '108px', height: '21px' }}>
        <span className="truncate w-full text-center">4</span>
      </button>
      {/* Action Button: Button_6 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_6')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '22px', top: '234px', width: '108px', height: '21px' }}>
        <span className="truncate w-full text-center">6</span>
      </button>
      {/* Action Button: Button_8 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_8')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '22px', top: '256px', width: '108px', height: '21px' }}>
        <span className="truncate w-full text-center">8</span>
      </button>
      {/* Action Button: Button_9 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_9')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '22px', top: '277px', width: '108px', height: '21px' }}>
        <span className="truncate w-full text-center">9</span>
      </button>
      {/* Action Button: Button_24 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_24')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '22px', top: '215px', width: '108px', height: '21px' }}>
        <span className="truncate w-full text-center">24</span>
      </button>
      {/* Action Button: Button_31 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_31')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '22px', top: '299px', width: '108px', height: '21px' }}>
        <span className="truncate w-full text-center">31</span>
      </button>
      {/* Group Container Rectangle: Rectangle_1 */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '23px', top: '329px', width: '327px', height: '40px' }} />
      {/* Diagnostic Row: Text_8 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '61px', top: '337px', width: '251px', height: '23px' }}>
        <span className="truncate font-sans">Text 8</span>
      </div>
      {/* Action Button: Button_3 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_3')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '23px', top: '372px', width: '108px', height: '23px' }}>
        <span className="truncate w-full text-center">3</span>
      </button>
      {/* Action Button: Button_5 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_5')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '23px', top: '396px', width: '108px', height: '21px' }}>
        <span className="truncate w-full text-center">5</span>
      </button>
      {/* Action Button: Button_10 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_10')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '23px', top: '416px', width: '108px', height: '21px' }}>
        <span className="truncate w-full text-center">10</span>
      </button>
      {/* Action Button: Button_11 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_11')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '23px', top: '437px', width: '108px', height: '21px' }}>
        <span className="truncate w-full text-center">11</span>
      </button>
      {/* Action Button: Button_12 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_12')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '23px', top: '456px', width: '108px', height: '21px' }}>
        <span className="truncate w-full text-center">12</span>
      </button>
      {/* Action Button: Button_13 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_13')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '23px', top: '496px', width: '108px', height: '21px' }}>
        <span className="truncate w-full text-center">13</span>
      </button>
      {/* Action Button: Button_16 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_16')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '23px', top: '518px', width: '108px', height: '21px' }}>
        <span className="truncate w-full text-center">16</span>
      </button>
      {/* Action Button: Button_17 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_17')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '23px', top: '539px', width: '108px', height: '21px' }}>
        <span className="truncate w-full text-center">17</span>
      </button>
      {/* Action Button: Button_18 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_18')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '23px', top: '477px', width: '108px', height: '21px' }}>
        <span className="truncate w-full text-center">18</span>
      </button>
      {/* Action Button: Button_19 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_19')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-[10px] rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '23px', top: '561px', width: '108px', height: '21px' }}>
        <span className="truncate w-full text-center">19</span>
      </button>
      {/* Diagnostic Row: Title_OPOverview_ScreenOverview_X390_Y2_2 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '648px', top: '146px', width: '113px', height: '36px' }}>
        <span className="truncate font-sans">Title OPOverview ScreenOverview X390 Y2 2</span>
      </div>
      {/* Diagnostic Row: Title_OPOverview_ScreenOverview_X390_Y2_4 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '772px', top: '146px', width: '111px', height: '36px' }}>
        <span className="truncate font-sans">Title OPOverview ScreenOverview X390 Y2 4</span>
      </div>
      {/* Diagnostic Row: Title_OPOverview_ScreenOverview_X390_Y2_3 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '895px', top: '146px', width: '113px', height: '36px' }}>
        <span className="truncate font-sans">Title OPOverview ScreenOverview X390 Y2 3</span>
      </div>
      {/* Diagnostic Row: Title_OPOverview_ScreenOverview_X390_Y2_1 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1019px', top: '146px', width: '111px', height: '36px' }}>
        <span className="truncate font-sans">Title OPOverview ScreenOverview X390 Y2 1</span>
      </div>
      {/* Action Button: Fusszeile_Button_ManualOPMode1_1 */}
      <button onClick={() => window.togglePlcManualMode && window.togglePlcManualMode('Fusszeile_Button_ManualOPMode1_1')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '648px', top: '109px', width: '235px', height: '33px' }}>
        <span className="truncate w-full text-center">Manual OP 1</span>
      </button>
      {/* Action Button: Fusszeile_Button_ManualOPMode1_2 */}
      <button onClick={() => window.togglePlcManualMode && window.togglePlcManualMode('Fusszeile_Button_ManualOPMode1_2')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '895px', top: '109px', width: '235px', height: '33px' }}>
        <span className="truncate w-full text-center">Manual OP 2</span>
      </button>
      {/* Diagnostic Row: Title_OPOverview_ScreenOverview_X390_Y2_5 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-bold text-xs flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '1142px', top: '146px', width: '111px', height: '36px' }}>
        <span className="truncate font-sans">Title OPOverview ScreenOverview X390 Y2 5</span>
      </div>
      {/* Action Button: Fusszeile_Button_ManualOPMode1_4 */}
      <button onClick={() => window.togglePlcManualMode && window.togglePlcManualMode('Fusszeile_Button_ManualOPMode1_4')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '1142px', top: '109px', width: '111px', height: '33px' }}>
        <span className="truncate w-full text-center">Manual OP 4</span>
      </button>
      {/* Action Button: Button_20 */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_20')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-sm rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '453px', top: '598px', width: '180px', height: '66px' }}>
        <span className="truncate w-full text-center">20</span>
      </button>
      {/* Siemens Faceplate Modular Container: 面板容器_2 */}
      <div className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '129px', top: '372px', width: '220px', height: '219px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Work Clamping Cylinder (Y1)</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 ml-0.5"></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">[FP: Work Clamping Cylinder (Y1)]</span>
        </div>
      </div>
      {/* Siemens Faceplate Modular Container: 面板容器_1 */}
      <div className="absolute bg-[#DEDFE1] border border-[#9CAFB7] hover:border-[#027AAC] rounded-sm shadow-sm flex flex-col p-1 overflow-hidden transition z-20 pointer-events-auto" style={{ left: '132px', top: '110px', width: '220px', height: '219px' }}>
        <div className="flex items-center justify-between border-b border-[#C3C3C3] pb-0.5 mb-0.5">
          <span className="text-[10px] font-bold text-[#027AAC] truncate">Primary Drive Unit (M1)</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 ml-0.5"></span>
        </div>
        <div className="flex-1 flex items-center justify-center text-[9px] text-slate-600 font-mono bg-white/40 rounded-sm px-0.5 text-center leading-tight">
          <span className="truncate">[FP: Primary Drive Unit (M1)]</span>
        </div>
      </div>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_1 */}
      <select onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('SelectJGValve', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '124px', top: '0px', width: '111px', height: '36px' }}>
        <option value="SelectJGValve">SelectJGValve</option>
        <option value="Gripper_Valves">JG Gripper Valves</option>
        <option value="Lifter_Valves">JG Lifter Valves</option>
        <option value="Clamp_Valves">JG Clamping Valves</option>
      </select>
      {/* Process Value IOField: IO field_20 */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '247px', top: '0px', width: '113px', height: '36px' }}>
        <span>0.00</span>
      </div>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_18 */}
      <select onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('SelectJGValve', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '371px', top: '0px', width: '111px', height: '36px' }}>
        <option value="SelectJGValve">SelectJGValve</option>
        <option value="Gripper_Valves">JG Gripper Valves</option>
        <option value="Lifter_Valves">JG Lifter Valves</option>
        <option value="Clamp_Valves">JG Clamping Valves</option>
      </select>
      {/* Process Value IOField: IO field_2 */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '0px', top: '40px', width: '113px', height: '36px' }}>
        <span>0.00</span>
      </div>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_2 */}
      <select onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('SelectJGValve', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '124px', top: '40px', width: '111px', height: '36px' }}>
        <option value="SelectJGValve">SelectJGValve</option>
        <option value="Gripper_Valves">JG Gripper Valves</option>
        <option value="Lifter_Valves">JG Lifter Valves</option>
        <option value="Clamp_Valves">JG Clamping Valves</option>
      </select>
      {/* Process Value IOField: IO field_3 */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '247px', top: '40px', width: '113px', height: '36px' }}>
        <span>0.00</span>
      </div>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_3 */}
      <select onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('SelectJGValve', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '371px', top: '40px', width: '111px', height: '36px' }}>
        <option value="SelectJGValve">SelectJGValve</option>
        <option value="Gripper_Valves">JG Gripper Valves</option>
        <option value="Lifter_Valves">JG Lifter Valves</option>
        <option value="Clamp_Valves">JG Clamping Valves</option>
      </select>
      {/* Process Value IOField: IO field_4 */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '0px', top: '81px', width: '113px', height: '36px' }}>
        <span>0.00</span>
      </div>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_4 */}
      <select onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('SelectJGValve', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '124px', top: '81px', width: '111px', height: '36px' }}>
        <option value="SelectJGValve">SelectJGValve</option>
        <option value="Gripper_Valves">JG Gripper Valves</option>
        <option value="Lifter_Valves">JG Lifter Valves</option>
        <option value="Clamp_Valves">JG Clamping Valves</option>
      </select>
      {/* Process Value IOField: IO field_5 */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '247px', top: '81px', width: '113px', height: '36px' }}>
        <span>0.00</span>
      </div>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_5 */}
      <select onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('SelectJGValve', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '371px', top: '81px', width: '111px', height: '36px' }}>
        <option value="SelectJGValve">SelectJGValve</option>
        <option value="Gripper_Valves">JG Gripper Valves</option>
        <option value="Lifter_Valves">JG Lifter Valves</option>
        <option value="Clamp_Valves">JG Clamping Valves</option>
      </select>
      {/* Process Value IOField: IO field_6 */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '0px', top: '121px', width: '113px', height: '36px' }}>
        <span>0.00</span>
      </div>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_6 */}
      <select onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('SelectJGValve', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '124px', top: '121px', width: '111px', height: '36px' }}>
        <option value="SelectJGValve">SelectJGValve</option>
        <option value="Gripper_Valves">JG Gripper Valves</option>
        <option value="Lifter_Valves">JG Lifter Valves</option>
        <option value="Clamp_Valves">JG Clamping Valves</option>
      </select>
      {/* Process Value IOField: IO field_7 */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '247px', top: '121px', width: '113px', height: '36px' }}>
        <span>0.00</span>
      </div>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_7 */}
      <select onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('SelectJGValve', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '371px', top: '121px', width: '111px', height: '36px' }}>
        <option value="SelectJGValve">SelectJGValve</option>
        <option value="Gripper_Valves">JG Gripper Valves</option>
        <option value="Lifter_Valves">JG Lifter Valves</option>
        <option value="Clamp_Valves">JG Clamping Valves</option>
      </select>
      {/* Process Value IOField: IO field_8 */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '0px', top: '162px', width: '113px', height: '36px' }}>
        <span>0.00</span>
      </div>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_8 */}
      <select onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('SelectJGValve', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '124px', top: '162px', width: '111px', height: '36px' }}>
        <option value="SelectJGValve">SelectJGValve</option>
        <option value="Gripper_Valves">JG Gripper Valves</option>
        <option value="Lifter_Valves">JG Lifter Valves</option>
        <option value="Clamp_Valves">JG Clamping Valves</option>
      </select>
      {/* Process Value IOField: IO field_9 */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '247px', top: '162px', width: '113px', height: '36px' }}>
        <span>0.00</span>
      </div>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_9 */}
      <select onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('SelectJGValve', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '371px', top: '162px', width: '111px', height: '36px' }}>
        <option value="SelectJGValve">SelectJGValve</option>
        <option value="Gripper_Valves">JG Gripper Valves</option>
        <option value="Lifter_Valves">JG Lifter Valves</option>
        <option value="Clamp_Valves">JG Clamping Valves</option>
      </select>
      {/* Process Value IOField: IO field_10 */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '0px', top: '202px', width: '113px', height: '36px' }}>
        <span>0.00</span>
      </div>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_10 */}
      <select onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('SelectJGValve', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '124px', top: '202px', width: '111px', height: '36px' }}>
        <option value="SelectJGValve">SelectJGValve</option>
        <option value="Gripper_Valves">JG Gripper Valves</option>
        <option value="Lifter_Valves">JG Lifter Valves</option>
        <option value="Clamp_Valves">JG Clamping Valves</option>
      </select>
      {/* Process Value IOField: IO field_11 */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '247px', top: '202px', width: '113px', height: '36px' }}>
        <span>0.00</span>
      </div>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_11 */}
      <select onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('SelectJGValve', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '371px', top: '202px', width: '111px', height: '36px' }}>
        <option value="SelectJGValve">SelectJGValve</option>
        <option value="Gripper_Valves">JG Gripper Valves</option>
        <option value="Lifter_Valves">JG Lifter Valves</option>
        <option value="Clamp_Valves">JG Clamping Valves</option>
      </select>
      {/* Process Value IOField: IO field_12 */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '0px', top: '243px', width: '113px', height: '36px' }}>
        <span>0.00</span>
      </div>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_12 */}
      <select onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('SelectJGValve', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '124px', top: '243px', width: '111px', height: '36px' }}>
        <option value="SelectJGValve">SelectJGValve</option>
        <option value="Gripper_Valves">JG Gripper Valves</option>
        <option value="Lifter_Valves">JG Lifter Valves</option>
        <option value="Clamp_Valves">JG Clamping Valves</option>
      </select>
      {/* Process Value IOField: IO field_13 */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '247px', top: '243px', width: '113px', height: '36px' }}>
        <span>0.00</span>
      </div>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_13 */}
      <select onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('SelectJGValve', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '371px', top: '243px', width: '111px', height: '36px' }}>
        <option value="SelectJGValve">SelectJGValve</option>
        <option value="Gripper_Valves">JG Gripper Valves</option>
        <option value="Lifter_Valves">JG Lifter Valves</option>
        <option value="Clamp_Valves">JG Clamping Valves</option>
      </select>
      {/* Process Value IOField: IO field_14 */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '0px', top: '283px', width: '113px', height: '36px' }}>
        <span>0.00</span>
      </div>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_14 */}
      <select onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('SelectJGValve', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '124px', top: '283px', width: '111px', height: '36px' }}>
        <option value="SelectJGValve">SelectJGValve</option>
        <option value="Gripper_Valves">JG Gripper Valves</option>
        <option value="Lifter_Valves">JG Lifter Valves</option>
        <option value="Clamp_Valves">JG Clamping Valves</option>
      </select>
      {/* Process Value IOField: IO field_15 */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '247px', top: '283px', width: '113px', height: '36px' }}>
        <span>0.00</span>
      </div>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_15 */}
      <select onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('SelectJGValve', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '371px', top: '283px', width: '111px', height: '36px' }}>
        <option value="SelectJGValve">SelectJGValve</option>
        <option value="Gripper_Valves">JG Gripper Valves</option>
        <option value="Lifter_Valves">JG Lifter Valves</option>
        <option value="Clamp_Valves">JG Clamping Valves</option>
      </select>
      {/* Process Value IOField: IO field_16 */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '0px', top: '324px', width: '113px', height: '36px' }}>
        <span>0.00</span>
      </div>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_16 */}
      <select onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('SelectJGValve', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '124px', top: '324px', width: '111px', height: '36px' }}>
        <option value="SelectJGValve">SelectJGValve</option>
        <option value="Gripper_Valves">JG Gripper Valves</option>
        <option value="Lifter_Valves">JG Lifter Valves</option>
        <option value="Clamp_Valves">JG Clamping Valves</option>
      </select>
      {/* Process Value IOField: IO field_17 */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '247px', top: '324px', width: '113px', height: '36px' }}>
        <span>0.00</span>
      </div>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_17 */}
      <select onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('SelectJGValve', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '371px', top: '324px', width: '111px', height: '36px' }}>
        <option value="SelectJGValve">SelectJGValve</option>
        <option value="Gripper_Valves">JG Gripper Valves</option>
        <option value="Lifter_Valves">JG Lifter Valves</option>
        <option value="Clamp_Valves">JG Clamping Valves</option>
      </select>
      {/* Process Value IOField: IO field_18 */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '0px', top: '365px', width: '113px', height: '36px' }}>
        <span>0.00</span>
      </div>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_19 */}
      <select onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('SelectJGValve', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '124px', top: '365px', width: '111px', height: '36px' }}>
        <option value="SelectJGValve">SelectJGValve</option>
        <option value="Gripper_Valves">JG Gripper Valves</option>
        <option value="Lifter_Valves">JG Lifter Valves</option>
        <option value="Clamp_Valves">JG Clamping Valves</option>
      </select>
      {/* Process Value IOField: IO field_19 */}
      <div className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-xs rounded-sm flex items-center justify-end px-2 shadow-inner z-20" style={{ left: '247px', top: '365px', width: '113px', height: '36px' }}>
        <span>0.00</span>
      </div>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_20 */}
      <select onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('SelectJGValve', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '371px', top: '365px', width: '111px', height: '36px' }}>
        <option value="SelectJGValve">SelectJGValve</option>
        <option value="Gripper_Valves">JG Gripper Valves</option>
        <option value="Lifter_Valves">JG Lifter Valves</option>
        <option value="Clamp_Valves">JG Clamping Valves</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_21 */}
      <select onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('SelectJGValve', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '494px', top: '0px', width: '111px', height: '36px' }}>
        <option value="SelectJGValve">SelectJGValve</option>
        <option value="Gripper_Valves">JG Gripper Valves</option>
        <option value="Lifter_Valves">JG Lifter Valves</option>
        <option value="Clamp_Valves">JG Clamping Valves</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_22 */}
      <select onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('SelectJGValve', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '494px', top: '40px', width: '111px', height: '36px' }}>
        <option value="SelectJGValve">SelectJGValve</option>
        <option value="Gripper_Valves">JG Gripper Valves</option>
        <option value="Lifter_Valves">JG Lifter Valves</option>
        <option value="Clamp_Valves">JG Clamping Valves</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_23 */}
      <select onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('SelectJGValve', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '494px', top: '81px', width: '111px', height: '36px' }}>
        <option value="SelectJGValve">SelectJGValve</option>
        <option value="Gripper_Valves">JG Gripper Valves</option>
        <option value="Lifter_Valves">JG Lifter Valves</option>
        <option value="Clamp_Valves">JG Clamping Valves</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_24 */}
      <select onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('SelectJGValve', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '494px', top: '121px', width: '111px', height: '36px' }}>
        <option value="SelectJGValve">SelectJGValve</option>
        <option value="Gripper_Valves">JG Gripper Valves</option>
        <option value="Lifter_Valves">JG Lifter Valves</option>
        <option value="Clamp_Valves">JG Clamping Valves</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_25 */}
      <select onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('SelectJGValve', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '494px', top: '162px', width: '111px', height: '36px' }}>
        <option value="SelectJGValve">SelectJGValve</option>
        <option value="Gripper_Valves">JG Gripper Valves</option>
        <option value="Lifter_Valves">JG Lifter Valves</option>
        <option value="Clamp_Valves">JG Clamping Valves</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_26 */}
      <select onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('SelectJGValve', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '494px', top: '202px', width: '111px', height: '36px' }}>
        <option value="SelectJGValve">SelectJGValve</option>
        <option value="Gripper_Valves">JG Gripper Valves</option>
        <option value="Lifter_Valves">JG Lifter Valves</option>
        <option value="Clamp_Valves">JG Clamping Valves</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_27 */}
      <select onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('SelectJGValve', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '494px', top: '243px', width: '111px', height: '36px' }}>
        <option value="SelectJGValve">SelectJGValve</option>
        <option value="Gripper_Valves">JG Gripper Valves</option>
        <option value="Lifter_Valves">JG Lifter Valves</option>
        <option value="Clamp_Valves">JG Clamping Valves</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_28 */}
      <select onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('SelectJGValve', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '494px', top: '283px', width: '111px', height: '36px' }}>
        <option value="SelectJGValve">SelectJGValve</option>
        <option value="Gripper_Valves">JG Gripper Valves</option>
        <option value="Lifter_Valves">JG Lifter Valves</option>
        <option value="Clamp_Valves">JG Clamping Valves</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_29 */}
      <select onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('SelectJGValve', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '494px', top: '324px', width: '111px', height: '36px' }}>
        <option value="SelectJGValve">SelectJGValve</option>
        <option value="Gripper_Valves">JG Gripper Valves</option>
        <option value="Lifter_Valves">JG Lifter Valves</option>
        <option value="Clamp_Valves">JG Clamping Valves</option>
      </select>
      {/* Header Interactive Selector Dropdown: Symbolic IO field_30 */}
      <select onChange={(e) => window.onValveSelectorChange && window.onValveSelectorChange('SelectJGValve', e.target.value)} className="absolute bg-[#00829E] hover:bg-[#027AAC] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm px-2 shadow-sm cursor-pointer z-30 focus:outline-none focus:ring-1 focus:ring-cyan-300 font-bold" style={{ left: '494px', top: '365px', width: '111px', height: '36px' }}>
        <option value="SelectJGValve">SelectJGValve</option>
        <option value="Gripper_Valves">JG Gripper Valves</option>
        <option value="Lifter_Valves">JG Lifter Valves</option>
        <option value="Clamp_Valves">JG Clamping Valves</option>
      </select>
      {/* Live OPC UA Status Badge */}
      <div className="absolute bottom-1 right-2 z-30 px-2 py-0.5 rounded bg-slate-900/80 text-emerald-300 text-[10px] font-mono border border-emerald-500/40 flex items-center gap-2">
        <span>OPC UA Live: {opcUaCount} tags</span>
      </div>
    </div>
  );
}
