const KEYS = {
  symbol: 'gp-tz-pref-symbol',
  timeframe: 'gp-tz-pref-timeframe',
  range: 'gp-tz-pref-range',
  workspaceTab: 'gp-tz-pref-workspace-tab',
  watchlistTab: 'gp-tz-pref-watchlist-tab',
};

export function loadPrefs(defaults = {}) {
  try {
    const raw = localStorage.getItem('gp-tz-prefs-v1');
    if (!raw) return { ...defaults };
    const parsed = JSON.parse(raw);
    return { ...defaults, ...parsed };
  } catch {
    return { ...defaults };
  }
}

export function savePrefs(prefs) {
  try {
    const current = loadPrefs({});
    localStorage.setItem('gp-tz-prefs-v1', JSON.stringify({ ...current, ...prefs }));
  } catch { /* ignore */ }
}

export function getPref(key, fallback) {
  const prefs = loadPrefs({});
  return prefs[key] ?? fallback;
}

export function setPref(key, value) {
  try {
    const prefs = loadPrefs({});
    prefs[key] = value;
    localStorage.setItem('gp-tz-prefs-v1', JSON.stringify(prefs));
  } catch { /* ignore */ }
}
