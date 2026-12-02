function MainComponent() {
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
    <div className="relative bg-[#CED3D7] text-[#262221] font-sans border border-[#9CAFB7] shadow-2xl overflow-hidden select-none" style={{ width: '1276px', height: '673px', minHeight: '673px' }}>
      {/* Siemens TIA Portal Engineering Background */}
      <div className="absolute inset-0 bg-[#CED3D7]" />
      <div className="absolute inset-0 bg-[radial-gradient(#9CAFB7_1.2px,transparent_1.2px)] bg-[size:16px_16px] opacity-70 pointer-events-none" />

      {/* Group Container Rectangle: Overview_01_Shadow_3 */}
      <div className="absolute bg-[#E2E8F0] border-2 border-[#CBD5E1] shadow-md rounded-md pointer-events-none z-0" style={{ left: '645px', top: '146px', width: '217px', height: '208px' }} />
      {/* Siemens Graphic View: PosDev_Lifter_3 */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '645px', top: '213px', width: '207px', height: '125px' }}>
        <img src="/tia_graphics/Lifter.png" alt="PosDev_Lifter_3" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Card Header Text: Overview_01_Text_3 */}
      <div className="absolute text-sm font-bold text-[#027AAC] tracking-wide flex items-center px-2 z-20" style={{ left: '642px', top: '144px', width: '212px', height: '31px' }}>
        <span className="truncate">Station 130 APC Lifter</span>
      </div>
      {/* Card Header Text: Overview_01_TextTyp_3 */}
      <div className="absolute text-xs text-slate-500 font-mono flex items-center px-2 z-20" style={{ left: '642px', top: '178px', width: '180px', height: '26px' }}>
        <span className="truncate">Type: Model-3</span>
      </div>
      {/* Card Hit-Target Overlay: Overview_01_Button_1 */}
      <button className="absolute bg-transparent hover:bg-cyan-500/10 border-2 border-transparent hover:border-cyan-400/60 rounded-sm transition cursor-pointer z-30" title="Click Station to view" style={{ left: '642px', top: '144px', width: '217px', height: '208px' }} />
      {/* Card Hit-Target Overlay: Overview_01_Button_6 */}
      <button className="absolute bg-transparent hover:bg-cyan-500/10 border-2 border-transparent hover:border-cyan-400/60 rounded-sm transition cursor-pointer z-30" title="Click Station to view" style={{ left: '642px', top: '144px', width: '217px', height: '208px' }} />
      {/* Group Container Rectangle: Overview_01_Shadow_1 */}
      <div className="absolute bg-[#E2E8F0] border-2 border-[#CBD5E1] shadow-md rounded-md pointer-events-none z-0" style={{ left: '65px', top: '146px', width: '217px', height: '208px' }} />
      {/* Siemens Graphic View: PosDev_Lifter_1 */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '65px', top: '213px', width: '207px', height: '125px' }}>
        <img src="/tia_graphics/Lifter.png" alt="PosDev_Lifter_1" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Card Header Text: Overview_01_Text_1 */}
      <div className="absolute text-sm font-bold text-[#027AAC] tracking-wide flex items-center px-2 z-20" style={{ left: '62px', top: '144px', width: '212px', height: '31px' }}>
        <span className="truncate">Station 110 APC Lifter</span>
      </div>
      {/* Card Header Text: Overview_01_TextTyp_1 */}
      <div className="absolute text-xs text-slate-500 font-mono flex items-center px-2 z-20" style={{ left: '62px', top: '178px', width: '180px', height: '26px' }}>
        <span className="truncate">Type: Model-1</span>
      </div>
      {/* Card Hit-Target Overlay: Overview_01_Button_3 */}
      <button className="absolute bg-transparent hover:bg-cyan-500/10 border-2 border-transparent hover:border-cyan-400/60 rounded-sm transition cursor-pointer z-30" title="Click Station to view" style={{ left: '61px', top: '143px', width: '217px', height: '208px' }} />
      {/* Group Container Rectangle: Overview_01_Shadow_4 */}
      <div className="absolute bg-[#E2E8F0] border-2 border-[#CBD5E1] shadow-md rounded-md pointer-events-none z-0" style={{ left: '935px', top: '146px', width: '217px', height: '208px' }} />
      {/* Siemens Graphic View: PosDev_Lifter_4 */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '935px', top: '213px', width: '207px', height: '125px' }}>
        <img src="/tia_graphics/Lifter.png" alt="PosDev_Lifter_4" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Card Header Text: Overview_01_Text_4 */}
      <div className="absolute text-sm font-bold text-[#027AAC] tracking-wide flex items-center px-2 z-20" style={{ left: '932px', top: '144px', width: '212px', height: '31px' }}>
        <span className="truncate">Station 140 APC Lifter</span>
      </div>
      {/* Card Header Text: Overview_01_TextTyp_4 */}
      <div className="absolute text-xs text-slate-500 font-mono flex items-center px-2 z-20" style={{ left: '932px', top: '178px', width: '180px', height: '26px' }}>
        <span className="truncate">Type: Model-4</span>
      </div>
      {/* Card Hit-Target Overlay: Overview_01_Button_7 */}
      <button className="absolute bg-transparent hover:bg-cyan-500/10 border-2 border-transparent hover:border-cyan-400/60 rounded-sm transition cursor-pointer z-30" title="Click Station to view" style={{ left: '931px', top: '143px', width: '217px', height: '208px' }} />
      {/* Group Container Rectangle: Overview_01_Shadow_2 */}
      <div className="absolute bg-[#E2E8F0] border-2 border-[#CBD5E1] shadow-md rounded-md pointer-events-none z-0" style={{ left: '355px', top: '146px', width: '217px', height: '208px' }} />
      {/* Siemens Graphic View: PosDev_Lifter_2 */}
      <div className="absolute flex flex-col items-center justify-center pointer-events-auto cursor-pointer group z-10" style={{ left: '355px', top: '213px', width: '207px', height: '125px' }}>
        <img src="/tia_graphics/Lifter.png" alt="PosDev_Lifter_2" className="w-full h-full object-contain filter drop-shadow group-hover:brightness-110 transition" onError={(e)=>{e.target.style.display='none';}} />
      </div>
      {/* Card Header Text: Overview_01_Text_2 */}
      <div className="absolute text-sm font-bold text-[#027AAC] tracking-wide flex items-center px-2 z-20" style={{ left: '352px', top: '144px', width: '212px', height: '31px' }}>
        <span className="truncate">Station 120 APC Lifter</span>
      </div>
      {/* Card Header Text: Overview_01_TextTyp_2 */}
      <div className="absolute text-xs text-slate-500 font-mono flex items-center px-2 z-20" style={{ left: '352px', top: '178px', width: '180px', height: '26px' }}>
        <span className="truncate">Type: Model-2</span>
      </div>
      {/* Card Hit-Target Overlay: Overview_01_Button_4 */}
      <button className="absolute bg-transparent hover:bg-cyan-500/10 border-2 border-transparent hover:border-cyan-400/60 rounded-sm transition cursor-pointer z-30" title="Click Station to view" style={{ left: '352px', top: '143px', width: '217px', height: '208px' }} />
      {/* Card Hit-Target Overlay: Overview_01_Button_5 */}
      <button className="absolute bg-transparent hover:bg-cyan-500/10 border-2 border-transparent hover:border-cyan-400/60 rounded-sm transition cursor-pointer z-30" title="Click Station to view" style={{ left: '352px', top: '143px', width: '217px', height: '208px' }} />
      {/* Live OPC UA Status Badge */}
      <div className="absolute bottom-1 right-2 z-30 px-2 py-0.5 rounded bg-slate-900/80 text-emerald-300 text-[10px] font-mono border border-emerald-500/40 flex items-center gap-2">
        <span>OPC UA Live: {opcUaCount} tags</span>
        <span className="text-cyan-300">| RDF Tags: interfaceHmi.selectedOpmode={String(liveTags['interfaceHmi.selectedOpmode'] ?? '-')}</span>
      </div>
    </div>
  );
}
