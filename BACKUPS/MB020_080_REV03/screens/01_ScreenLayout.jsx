function Screen_01ScreenLayoutComponent() {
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
    <div className="relative bg-[#CED3D7] text-[#262221] font-sans border border-[#9CAFB7] shadow-2xl overflow-hidden select-none" style={{ width: '1406px', height: '808px', minHeight: '808px' }}>
      {/* Siemens TIA Portal Engineering Background */}
      <div className="absolute inset-0 bg-[#CED3D7]" />
      <div className="absolute inset-0 bg-[radial-gradient(#9CAFB7_1.2px,transparent_1.2px)] bg-[size:16px_16px] opacity-70 pointer-events-none" />

      {/* Siemens Sub-Screen Window: swHeader */}
      <div className="absolute border border-dashed border-[#027AAC]/60 bg-[#DEDFE1]/40 rounded-sm flex items-center justify-center p-2 text-slate-600 font-mono text-xs z-10" style={{ left: '0px', top: '1px', width: '1366px', height: '65px' }}>
        <span>[ScreenWindow: swHeader]</span>
      </div>
      {/* Siemens Sub-Screen Window: swAlarm */}
      <div className="absolute border border-dashed border-[#027AAC]/60 bg-[#DEDFE1]/40 rounded-sm flex items-center justify-center p-2 text-slate-600 font-mono text-xs z-10" style={{ left: '0px', top: '65px', width: '1276px', height: '30px' }}>
        <span>[ScreenWindow: swAlarm]</span>
      </div>
      {/* Siemens Sub-Screen Window: swMainSmall */}
      <div className="absolute border border-dashed border-[#027AAC]/60 bg-[#DEDFE1]/40 rounded-sm flex items-center justify-center p-2 text-slate-600 font-mono text-xs z-10" style={{ left: '1276px', top: '65px', width: '90px', height: '703px' }}>
        <span>[ScreenWindow: swMainSmall]</span>
      </div>
      {/* Siemens Sub-Screen Window: swContent */}
      <div className="absolute border border-dashed border-[#027AAC]/60 bg-[#DEDFE1]/40 rounded-sm flex items-center justify-center p-2 text-slate-600 font-mono text-xs z-10" style={{ left: '0px', top: '95px', width: '1276px', height: '673px' }}>
        <span>[ScreenWindow: swContent]</span>
      </div>
      {/* Live OPC UA Status Badge */}
      <div className="absolute bottom-1 right-2 z-30 px-2 py-0.5 rounded bg-slate-900/80 text-emerald-300 text-[10px] font-mono border border-emerald-500/40 flex items-center gap-2">
        <span>OPC UA Live: {opcUaCount} tags</span>
      </div>
    </div>
  );
}
