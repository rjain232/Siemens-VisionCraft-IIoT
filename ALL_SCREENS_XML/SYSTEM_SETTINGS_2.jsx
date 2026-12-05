import React, { useState, useEffect, useRef } from 'react';

function SYSTEMSETTINGS2Component({ apiBaseUrl = '', wsBaseUrl = '', onNavigate = null } = {}) {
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
      ws.send(JSON.stringify({ type: 'SUBSCRIBE_OPCUA_TAGS', screen: "SYSTEM_SETTINGS_2", tags: ["GlobalInterfacediagPlc.im0Data.Manufacturer_ID","GlobalInterfacediagPlc.im0Data.Order_ID","GlobalInterfacediagPlc.im0Data.Serial_Number","GlobalInterfacediagPlc.im0Data.Hardware_Revision","GlobalInterfacediagPlc.im0SwRev","GlobalInterfacediagPlc.im0Data.Software_Revision.Functional","GlobalInterfacediagPlc.im0Data.Software_Revision.Bugfix","GlobalInterfacediagPlc.im0Data.Software_Revision.Internal","GlobalInterfacediagPlc.addressMac[0]","GlobalInterfacediagPlc.addressMac[1]","GlobalInterfacediagPlc.addressMac[2]","GlobalInterfacediagPlc.addressMac[3]","GlobalInterfacediagPlc.addressMac[4]","GlobalInterfacediagPlc.addressMac[5]","GlobalInterfacediagPlc.im0Data.Revision_Counter","GlobalInterfacediagPlc.im0Data.Profile_ID","GlobalInterfacediagPlc.im0Data.Profile_Specific_Type","GlobalInterfacediagPlc.im0Data.IM_Version","GlobalInterfacediagPlc.im0Data.IM_Supported","GlobalInterfacediagPlc.addressIpV4[0]","GlobalInterfacediagPlc.addressIpV4[1]","GlobalInterfacediagPlc.addressIpV4[2]","GlobalInterfacediagPlc.addressIpV4[3]","GlobalInterfacediagPlc.im1PlantDesignation","GlobalInterfacediagPlc.im2InstallationDate","GlobalInterfacediagPlc.im3AdditionalInfo","GlobalInterfacediagPlc.addressSubnet[0]","GlobalInterfacediagPlc.addressSubnet[1]","GlobalInterfacediagPlc.addressSubnet[2]","GlobalInterfacediagPlc.addressSubnet[3]","GlobalInterfacediagPlc.im1LocIdent","GlobalInterfacediagPlc.blockBusyAfterRestart"] }));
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
    <div className="relative bg-[#CED3D7] text-[#262221] font-sans border border-[#9CAFB7] shadow-2xl overflow-hidden select-none" style={{ width: '1316px', height: '673px', minHeight: '673px' }}>
      {/* Siemens TIA Portal Engineering Background */}
      <div className="absolute inset-0 bg-[#CED3D7]" />
      <div className="absolute inset-0 bg-[radial-gradient(#9CAFB7_1.2px,transparent_1.2px)] bg-[size:16px_16px] opacity-70 pointer-events-none" />

      {/* Group Container Rectangle: Frame_PLC_Diag */}
      <div className="absolute bg-[#DEDFE1]/60 border border-[#C3C3C3] rounded-sm pointer-events-none z-0" style={{ left: '105px', top: '70px', width: '1070px', height: '225px' }} />
      {/* Header Label: Title_ScreenOverview_X390_Y2 */}
      <div className="absolute bg-transparent text-[#027AAC] font-bold text-sm tracking-wide flex items-center justify-center px-1.5 z-20" style={{ left: '390px', top: '2px', width: '510px', height: '57px' }}>
        <span className="truncate">SYSTEM SETTINGS 2</span>
      </div>
      {/* Diagnostic Row: Title_PLC-Diag */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '107px', top: '72px', width: '442px', height: '25px' }}>
        <span className="truncate font-sans">Title PLC-Diag</span>
      </div>
      {/* Process Value IOField: AddInfo */}
      <div title={String((liveTags["AddInfo"] ?? liveTags["AddInfo"] ?? liveTags["GlobalInterfacediagPlc.im3AdditionalInfo"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '827px', top: '262px', width: '342px', height: '27px' }}>
        <span className="truncate">{String((liveTags["AddInfo"] ?? liveTags["AddInfo"] ?? liveTags["GlobalInterfacediagPlc.im3AdditionalInfo"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: PlantDesignation */}
      <div title={String((liveTags["PlantDesignation"] ?? liveTags["PlantDesignation"] ?? liveTags["GlobalInterfacediagPlc.im1PlantDesignation"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '827px', top: '129px', width: '342px', height: '25px' }}>
        <span className="truncate">{String((liveTags["PlantDesignation"] ?? liveTags["PlantDesignation"] ?? liveTags["GlobalInterfacediagPlc.im1PlantDesignation"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: LocationIdentifier */}
      <div title={String((liveTags["LocationIdentifier"] ?? liveTags["LocationIdentifier"] ?? liveTags["GlobalInterfacediagPlc.im1LocIdent"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '827px', top: '181px', width: '342px', height: '25px' }}>
        <span className="truncate">{String((liveTags["LocationIdentifier"] ?? liveTags["LocationIdentifier"] ?? liveTags["GlobalInterfacediagPlc.im1LocIdent"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: MLFB */}
      <div title={String((liveTags["MLFB"] ?? liveTags["MLFB"] ?? liveTags["GlobalInterfacediagPlc.im0Data.Order_ID"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '243px', top: '129px', width: '220px', height: '25px' }}>
        <span className="truncate">{String((liveTags["MLFB"] ?? liveTags["MLFB"] ?? liveTags["GlobalInterfacediagPlc.im0Data.Order_ID"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: MLFB_1 */}
      <div title={String((liveTags["MLFB_1"] ?? liveTags["MLFB_1"] ?? liveTags["GlobalInterfacediagPlc.im0Data.Serial_Number"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '243px', top: '156px', width: '220px', height: '25px' }}>
        <span className="truncate">{String((liveTags["MLFB_1"] ?? liveTags["MLFB_1"] ?? liveTags["GlobalInterfacediagPlc.im0Data.Serial_Number"] ?? '0.00'))}</span>
      </div>
      {/* Action Button: Button_UpdateIuM */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_UpdateIuM')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '1px', top: '70px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">UpdateIuM</span>
      </button>
      {/* Action Button: Button_SystemSettings */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_SystemSettings')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '95px', top: '2px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">SystemSettings</span>
      </button>
      {/* Action Button: Button_SICARHelp */}
      <button onClick={() => window.triggerSiemensAction && window.triggerSiemensAction('Button_SICARHelp')} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '1183px', top: '2px', width: '90px', height: '60px' }}>
        <span className="truncate w-full text-center">SICARHelp</span>
      </button>
      {/* Action Button: Button_Back */}
      <button onClick={() => window.historyBackOrStation && window.historyBackOrStation()} className="absolute bg-[#027AAC] hover:bg-[#00829E] border border-[#5AB0D3] text-white font-bold text-xs rounded-sm flex items-center justify-center transition shadow-sm active:scale-95 px-1 z-20 text-center leading-tight cursor-pointer" style={{ left: '2px', top: '2px', width: '90px', height: '60px' }}>
        <span className="flex items-center gap-1.5 truncate"><img src="/tia_graphics/SICAR_Back01_Black_24x12.png" alt="" className="w-3.5 h-2.5 brightness-200 invert" onError={(e)=>{e.target.style.display='none';}} /><span className="truncate">Back</span></span>
      </button>
      {/* Process Value IOField: InstallationDate */}
      <div title={String((liveTags["InstallationDate"] ?? liveTags["InstallationDate"] ?? liveTags["GlobalInterfacediagPlc.im2InstallationDate"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '963px', top: '209px', width: '206px', height: '25px' }}>
        <span className="truncate">{String((liveTags["InstallationDate"] ?? liveTags["InstallationDate"] ?? liveTags["GlobalInterfacediagPlc.im2InstallationDate"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Text_PlantDesignation */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '827px', top: '102px', width: '160px', height: '25px' }}>
        <span className="truncate font-sans">Text PlantDesignation</span>
      </div>
      {/* Diagnostic Row: Text_LocationIdentifier */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '827px', top: '154px', width: '160px', height: '25px' }}>
        <span className="truncate font-sans">Text LocationIdentifier</span>
      </div>
      {/* Diagnostic Row: Text_MAC */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '107px', top: '237px', width: '135px', height: '25px' }}>
        <span className="truncate font-sans">Text MAC</span>
      </div>
      {/* Diagnostic Row: Text_IP */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '467px', top: '237px', width: '135px', height: '25px' }}>
        <span className="truncate font-sans">Text IP</span>
      </div>
      {/* Diagnostic Row: Text_Subnet */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '467px', top: '264px', width: '135px', height: '25px' }}>
        <span className="truncate font-sans">Text Subnet</span>
      </div>
      {/* Diagnostic Row: Text_MLFB */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '107px', top: '129px', width: '135px', height: '25px' }}>
        <span className="truncate font-sans">Text MLFB</span>
      </div>
      {/* Diagnostic Row: Text_Firmware */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '107px', top: '210px', width: '135px', height: '25px' }}>
        <span className="truncate font-sans">Text Firmware</span>
      </div>
      {/* Diagnostic Row: Text_Hardware */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '107px', top: '183px', width: '135px', height: '25px' }}>
        <span className="truncate font-sans">Text Hardware</span>
      </div>
      {/* Diagnostic Row: Text_SerialNo */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '107px', top: '156px', width: '135px', height: '25px' }}>
        <span className="truncate font-sans">Text SerialNo</span>
      </div>
      {/* Diagnostic Row: Text_InstallationDate */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '827px', top: '209px', width: '135px', height: '25px' }}>
        <span className="truncate font-sans">Text InstallationDate</span>
      </div>
      {/* Diagnostic Row: Text_AddInfo */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '827px', top: '236px', width: '135px', height: '25px' }}>
        <span className="truncate font-sans">Text AddInfo</span>
      </div>
      {/* Diagnostic Row: Text_ManufacturerID */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '107px', top: '102px', width: '135px', height: '25px' }}>
        <span className="truncate font-sans">Text ManufacturerID</span>
      </div>
      {/* Diagnostic Row: Text_RevisionCount */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '467px', top: '102px', width: '135px', height: '25px' }}>
        <span className="truncate font-sans">Text RevisionCount</span>
      </div>
      {/* Diagnostic Row: Text_ProfileID */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '467px', top: '129px', width: '135px', height: '25px' }}>
        <span className="truncate font-sans">Text ProfileID</span>
      </div>
      {/* Diagnostic Row: Text_ProfileSpec */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '467px', top: '156px', width: '135px', height: '25px' }}>
        <span className="truncate font-sans">Text ProfileSpec</span>
      </div>
      {/* Diagnostic Row: Text_IMVersion */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '467px', top: '183px', width: '135px', height: '25px' }}>
        <span className="truncate font-sans">Text IMVersion</span>
      </div>
      {/* Diagnostic Row: Text_IMSupported */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '467px', top: '210px', width: '135px', height: '25px' }}>
        <span className="truncate font-sans">Text IMSupported</span>
      </div>
      {/* Process Value IOField: ManufacturerID */}
      <div title={String((liveTags["ManufacturerID"] ?? liveTags["ManufacturerID"] ?? liveTags["GlobalInterfacediagPlc.im0Data.Manufacturer_ID"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '243px', top: '102px', width: '65px', height: '25px' }}>
        <span className="truncate">{String((liveTags["ManufacturerID"] ?? liveTags["ManufacturerID"] ?? liveTags["GlobalInterfacediagPlc.im0Data.Manufacturer_ID"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: Hardware */}
      <div title={String((liveTags["Hardware"] ?? liveTags["Hardware"] ?? liveTags["GlobalInterfacediagPlc.im0Data.Hardware_Revision"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '243px', top: '183px', width: '65px', height: '25px' }}>
        <span className="truncate">{String((liveTags["Hardware"] ?? liveTags["Hardware"] ?? liveTags["GlobalInterfacediagPlc.im0Data.Hardware_Revision"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: RevisionCount */}
      <div title={String((liveTags["RevisionCount"] ?? liveTags["RevisionCount"] ?? liveTags["GlobalInterfacediagPlc.im0Data.Revision_Counter"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '603px', top: '102px', width: '60px', height: '25px' }}>
        <span className="truncate">{String((liveTags["RevisionCount"] ?? liveTags["RevisionCount"] ?? liveTags["GlobalInterfacediagPlc.im0Data.Revision_Counter"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: ProfileID */}
      <div title={String((liveTags["ProfileID"] ?? liveTags["ProfileID"] ?? liveTags["GlobalInterfacediagPlc.im0Data.Profile_ID"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '603px', top: '129px', width: '60px', height: '25px' }}>
        <span className="truncate">{String((liveTags["ProfileID"] ?? liveTags["ProfileID"] ?? liveTags["GlobalInterfacediagPlc.im0Data.Profile_ID"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: ProfileSpec */}
      <div title={String((liveTags["ProfileSpec"] ?? liveTags["ProfileSpec"] ?? liveTags["GlobalInterfacediagPlc.im0Data.Profile_Specific_Type"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '603px', top: '156px', width: '60px', height: '25px' }}>
        <span className="truncate">{String((liveTags["ProfileSpec"] ?? liveTags["ProfileSpec"] ?? liveTags["GlobalInterfacediagPlc.im0Data.Profile_Specific_Type"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IMVersion */}
      <div title={String((liveTags["IMVersion"] ?? liveTags["IMVersion"] ?? liveTags["GlobalInterfacediagPlc.im0Data.IM_Version"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '603px', top: '183px', width: '60px', height: '25px' }}>
        <span className="truncate">{String((liveTags["IMVersion"] ?? liveTags["IMVersion"] ?? liveTags["GlobalInterfacediagPlc.im0Data.IM_Version"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IMSupported */}
      <div title={String((liveTags["IMSupported"] ?? liveTags["IMSupported"] ?? liveTags["GlobalInterfacediagPlc.im0Data.IM_Supported"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '603px', top: '210px', width: '60px', height: '25px' }}>
        <span className="truncate">{String((liveTags["IMSupported"] ?? liveTags["IMSupported"] ?? liveTags["GlobalInterfacediagPlc.im0Data.IM_Supported"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IP1 */}
      <div title={String((liveTags["IP1"] ?? liveTags["IP1"] ?? liveTags["GlobalInterfacediagPlc.addressIpV4[0]"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '603px', top: '237px', width: '35px', height: '25px' }}>
        <span className="truncate">{String((liveTags["IP1"] ?? liveTags["IP1"] ?? liveTags["GlobalInterfacediagPlc.addressIpV4[0]"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IP2 */}
      <div title={String((liveTags["IP2"] ?? liveTags["IP2"] ?? liveTags["GlobalInterfacediagPlc.addressIpV4[1]"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '645px', top: '237px', width: '35px', height: '25px' }}>
        <span className="truncate">{String((liveTags["IP2"] ?? liveTags["IP2"] ?? liveTags["GlobalInterfacediagPlc.addressIpV4[1]"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IP3 */}
      <div title={String((liveTags["IP3"] ?? liveTags["IP3"] ?? liveTags["GlobalInterfacediagPlc.addressIpV4[2]"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '687px', top: '237px', width: '35px', height: '25px' }}>
        <span className="truncate">{String((liveTags["IP3"] ?? liveTags["IP3"] ?? liveTags["GlobalInterfacediagPlc.addressIpV4[2]"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: IP4 */}
      <div title={String((liveTags["IP4"] ?? liveTags["IP4"] ?? liveTags["GlobalInterfacediagPlc.addressIpV4[3]"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '729px', top: '237px', width: '35px', height: '25px' }}>
        <span className="truncate">{String((liveTags["IP4"] ?? liveTags["IP4"] ?? liveTags["GlobalInterfacediagPlc.addressIpV4[3]"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: Subnet1 */}
      <div title={String((liveTags["Subnet1"] ?? liveTags["Subnet1"] ?? liveTags["GlobalInterfacediagPlc.addressSubnet[0]"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '603px', top: '264px', width: '35px', height: '25px' }}>
        <span className="truncate">{String((liveTags["Subnet1"] ?? liveTags["Subnet1"] ?? liveTags["GlobalInterfacediagPlc.addressSubnet[0]"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: Subnet2 */}
      <div title={String((liveTags["Subnet2"] ?? liveTags["Subnet2"] ?? liveTags["GlobalInterfacediagPlc.addressSubnet[1]"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '645px', top: '264px', width: '35px', height: '25px' }}>
        <span className="truncate">{String((liveTags["Subnet2"] ?? liveTags["Subnet2"] ?? liveTags["GlobalInterfacediagPlc.addressSubnet[1]"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: Subnet3 */}
      <div title={String((liveTags["Subnet3"] ?? liveTags["Subnet3"] ?? liveTags["GlobalInterfacediagPlc.addressSubnet[2]"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '687px', top: '264px', width: '35px', height: '25px' }}>
        <span className="truncate">{String((liveTags["Subnet3"] ?? liveTags["Subnet3"] ?? liveTags["GlobalInterfacediagPlc.addressSubnet[2]"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: Subnet4 */}
      <div title={String((liveTags["Subnet4"] ?? liveTags["Subnet4"] ?? liveTags["GlobalInterfacediagPlc.addressSubnet[3]"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '729px', top: '264px', width: '35px', height: '25px' }}>
        <span className="truncate">{String((liveTags["Subnet4"] ?? liveTags["Subnet4"] ?? liveTags["GlobalInterfacediagPlc.addressSubnet[3]"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: FirmwareType */}
      <div title={String((liveTags["FirmwareType"] ?? liveTags["FirmwareType"] ?? liveTags["GlobalInterfacediagPlc.im0SwRev"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '243px', top: '210px', width: '24px', height: '25px' }}>
        <span className="truncate">{String((liveTags["FirmwareType"] ?? liveTags["FirmwareType"] ?? liveTags["GlobalInterfacediagPlc.im0SwRev"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: FirmwareFunctional */}
      <div title={String((liveTags["FirmwareFunctional"] ?? liveTags["FirmwareFunctional"] ?? liveTags["GlobalInterfacediagPlc.im0Data.Software_Revision.Functional"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '274px', top: '210px', width: '24px', height: '25px' }}>
        <span className="truncate">{String((liveTags["FirmwareFunctional"] ?? liveTags["FirmwareFunctional"] ?? liveTags["GlobalInterfacediagPlc.im0Data.Software_Revision.Functional"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: FirmwareBugfix */}
      <div title={String((liveTags["FirmwareBugfix"] ?? liveTags["FirmwareBugfix"] ?? liveTags["GlobalInterfacediagPlc.im0Data.Software_Revision.Bugfix"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '305px', top: '210px', width: '24px', height: '25px' }}>
        <span className="truncate">{String((liveTags["FirmwareBugfix"] ?? liveTags["FirmwareBugfix"] ?? liveTags["GlobalInterfacediagPlc.im0Data.Software_Revision.Bugfix"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: FirmwareInternal */}
      <div title={String((liveTags["FirmwareInternal"] ?? liveTags["FirmwareInternal"] ?? liveTags["GlobalInterfacediagPlc.im0Data.Software_Revision.Internal"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '336px', top: '210px', width: '24px', height: '25px' }}>
        <span className="truncate">{String((liveTags["FirmwareInternal"] ?? liveTags["FirmwareInternal"] ?? liveTags["GlobalInterfacediagPlc.im0Data.Software_Revision.Internal"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: Mac1 */}
      <div title={String((liveTags["Mac1"] ?? liveTags["Mac1"] ?? liveTags["GlobalInterfacediagPlc.addressMac[0]"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '243px', top: '237px', width: '24px', height: '25px' }}>
        <span className="truncate">{String((liveTags["Mac1"] ?? liveTags["Mac1"] ?? liveTags["GlobalInterfacediagPlc.addressMac[0]"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: Mac2 */}
      <div title={String((liveTags["Mac2"] ?? liveTags["Mac2"] ?? liveTags["GlobalInterfacediagPlc.addressMac[1]"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '274px', top: '237px', width: '24px', height: '25px' }}>
        <span className="truncate">{String((liveTags["Mac2"] ?? liveTags["Mac2"] ?? liveTags["GlobalInterfacediagPlc.addressMac[1]"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: Mac3 */}
      <div title={String((liveTags["Mac3"] ?? liveTags["Mac3"] ?? liveTags["GlobalInterfacediagPlc.addressMac[2]"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '305px', top: '237px', width: '24px', height: '25px' }}>
        <span className="truncate">{String((liveTags["Mac3"] ?? liveTags["Mac3"] ?? liveTags["GlobalInterfacediagPlc.addressMac[2]"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: Mac4 */}
      <div title={String((liveTags["Mac4"] ?? liveTags["Mac4"] ?? liveTags["GlobalInterfacediagPlc.addressMac[3]"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '336px', top: '237px', width: '24px', height: '25px' }}>
        <span className="truncate">{String((liveTags["Mac4"] ?? liveTags["Mac4"] ?? liveTags["GlobalInterfacediagPlc.addressMac[3]"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: Mac5 */}
      <div title={String((liveTags["Mac5"] ?? liveTags["Mac5"] ?? liveTags["GlobalInterfacediagPlc.addressMac[4]"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '367px', top: '237px', width: '24px', height: '25px' }}>
        <span className="truncate">{String((liveTags["Mac5"] ?? liveTags["Mac5"] ?? liveTags["GlobalInterfacediagPlc.addressMac[4]"] ?? '0.00'))}</span>
      </div>
      {/* Process Value IOField: Mac6 */}
      <div title={String((liveTags["Mac6"] ?? liveTags["Mac6"] ?? liveTags["GlobalInterfacediagPlc.addressMac[5]"] ?? '0.00'))} className="absolute bg-[#F8FAFC] border border-[#94A3B8] text-[#0F172A] font-mono font-bold text-[11px] rounded-sm flex items-center justify-end px-1.5 shadow-inner z-20 overflow-hidden" style={{ left: '398px', top: '237px', width: '24px', height: '25px' }}>
        <span className="truncate">{String((liveTags["Mac6"] ?? liveTags["Mac6"] ?? liveTags["GlobalInterfacediagPlc.addressMac[5]"] ?? '0.00'))}</span>
      </div>
      {/* Diagnostic Row: Text_Point */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '639px', top: '237px', width: '5px', height: '25px' }}>
        <span className="truncate font-sans">Text Point</span>
      </div>
      {/* Diagnostic Row: Text_Point_1 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '681px', top: '237px', width: '5px', height: '25px' }}>
        <span className="truncate font-sans">Text Point 1</span>
      </div>
      {/* Diagnostic Row: Text_Point_2 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '723px', top: '237px', width: '5px', height: '25px' }}>
        <span className="truncate font-sans">Text Point 2</span>
      </div>
      {/* Diagnostic Row: Text_Minus */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '268px', top: '237px', width: '5px', height: '25px' }}>
        <span className="truncate font-sans">Text Minus</span>
      </div>
      {/* Diagnostic Row: Text_Minus_1 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '299px', top: '237px', width: '5px', height: '25px' }}>
        <span className="truncate font-sans">Text Minus 1</span>
      </div>
      {/* Diagnostic Row: Text_Minus_2 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '330px', top: '237px', width: '5px', height: '25px' }}>
        <span className="truncate font-sans">Text Minus 2</span>
      </div>
      {/* Diagnostic Row: Text_Minus_3 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '361px', top: '237px', width: '5px', height: '25px' }}>
        <span className="truncate font-sans">Text Minus 3</span>
      </div>
      {/* Diagnostic Row: Text_Minus_4 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '392px', top: '237px', width: '5px', height: '25px' }}>
        <span className="truncate font-sans">Text Minus 4</span>
      </div>
      {/* Diagnostic Row: Text_Point_3 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '299px', top: '210px', width: '5px', height: '25px' }}>
        <span className="truncate font-sans">Text Point 3</span>
      </div>
      {/* Diagnostic Row: Text_Point_7 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '330px', top: '210px', width: '5px', height: '25px' }}>
        <span className="truncate font-sans">Text Point 7</span>
      </div>
      {/* Diagnostic Row: Text_Point_4 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '639px', top: '264px', width: '5px', height: '25px' }}>
        <span className="truncate font-sans">Text Point 4</span>
      </div>
      {/* Diagnostic Row: Text_Point_5 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '681px', top: '264px', width: '5px', height: '25px' }}>
        <span className="truncate font-sans">Text Point 5</span>
      </div>
      {/* Diagnostic Row: Text_Point_6 */}
      <div className="absolute bg-[#DEDFE1] text-[#262221] border border-[#C3C3C3] hover:bg-[#EAEAEA] font-medium text-[10px] flex items-center px-2 shadow-none rounded-[1px] transition overflow-hidden z-20" style={{ left: '723px', top: '264px', width: '5px', height: '25px' }}>
        <span className="truncate font-sans">Text Point 6</span>
      </div>
      {/* Top Header Divider Line */}
      <div className="absolute border-t-2 border-[#9CAFB7] z-10" style={{ left: '0px', top: '64px', width: '100%' }} />
      {/* Live OPC UA Status Badge */}
      <div className="absolute bottom-1 right-2 z-30 px-2 py-0.5 rounded bg-slate-900/80 text-emerald-300 text-[10px] font-mono border border-emerald-500/40 flex items-center gap-2">
        <span>OPC UA Live: {opcUaCount} tags</span>
      </div>
    </div>
  );
}

export default SYSTEMSETTINGS2Component;
