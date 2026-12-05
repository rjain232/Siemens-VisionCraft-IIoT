import React, { Suspense, useEffect, useMemo, useState } from 'react';

const API_BASE = 'http://localhost:4080';
const WS_BASE = 'ws://localhost:4080';

const screenModules = import.meta.glob('./screens/*.jsx');
const screenNames = Object.keys(screenModules)
  .map((p) => p.split('/').pop().replace(/\.jsx$/, ''))
  .sort();

function resolveScreenFromUrl() {
  const parts = window.location.pathname.split('/').filter(Boolean);
  const seg = parts[parts.length - 1] || '';
  if (!seg) return screenNames.includes('ProductionCount') ? 'ProductionCount' : screenNames[0] || '';
  if (/^\d+$/.test(seg)) {
    const idx = Math.max(0, Math.min(screenNames.length - 1, parseInt(seg, 10) - 1));
    return screenNames[idx] || screenNames[0] || '';
  }
  const match = screenNames.find((n) => n.toLowerCase() === decodeURIComponent(seg).toLowerCase());
  return match || (screenNames.includes('ProductionCount') ? 'ProductionCount' : screenNames[0] || '');
}

export default function App() {
  const [screenName, setScreenName] = useState(resolveScreenFromUrl);

  const navigateTo = (target) => {
    const next = typeof target === 'number'
      ? screenNames[Math.max(0, Math.min(screenNames.length - 1, target - 1))]
      : screenNames.find((n) => n.toLowerCase() === String(target).toLowerCase()) || target;
    if (!next) return;
    window.history.pushState({}, '', `/plc1/${encodeURIComponent(next)}`);
    setScreenName(next);
  };

  useEffect(() => {
    const onPop = () => setScreenName(resolveScreenFromUrl());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const currentIdx = screenNames.indexOf(screenName) + 1;
  const ActiveScreen = useMemo(() => {
    const loader = screenModules[`./screens/${screenName}.jsx`];
    return loader ? React.lazy(loader) : null;
  }, [screenName]);

  return (
    <div className="min-h-screen p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between text-xs text-slate-300 bg-slate-900 px-3 py-2 rounded border border-slate-700">
        <span>
          <strong>PLC 1</strong> / Screen {currentIdx} of {screenNames.length}: <code>{screenName}</code>
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigateTo(Math.max(1, currentIdx - 1))}
            disabled={currentIdx <= 1}
            className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-40"
          >
            Prev
          </button>
          <button
            onClick={() => navigateTo(Math.min(screenNames.length, currentIdx + 1))}
            disabled={currentIdx >= screenNames.length}
            className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>

      <div className="w-full overflow-auto">
        {ActiveScreen ? (
          <Suspense fallback={<div className="text-slate-400">Loading {screenName}...</div>}>
            <ActiveScreen apiBaseUrl={API_BASE} wsBaseUrl={WS_BASE} onNavigate={navigateTo} />
          </Suspense>
        ) : (
          <div className="text-red-400">Screen not found: {screenName}</div>
        )}
      </div>
    </div>
  );
}
