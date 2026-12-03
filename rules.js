// How individual answers become a group result, and group results an overall result.
// The same rule is used in google_apps_script/Code.gs and Build/fill_dema_workbook.py.
//
//   votes: phases 1-5 (0 = not rated, -1 = prefer not to rate are not counted as votes)
//   result = the most frequent phase
//   tie (for example two people who disagree, or 2,2,4,4) = the LOWEST of the tied phases
//   no votes but someone chose "prefer not to rate" = -1; nobody rated = 0
function consensus(values) {
  const v = values.map(Number).filter(x => x >= 1 && x <= 5);
  if (!v.length) return { phase: values.some(x => +x === -1) ? -1 : 0, n: 0, rule: values.some(x => +x === -1) ? 'prefer not to rate' : 'no votes' };
  const c = {}; v.forEach(x => c[x] = (c[x] || 0) + 1);
  const max = Math.max(...Object.values(c)), top = Object.keys(c).filter(k => c[k] === max).map(Number);
  const phase = Math.min(...top);
  const rule = v.length === 1 ? 'single vote' : Object.keys(c).length === 1 ? 'unanimous' : top.length > 1 ? 'tie, lowest taken' : 'most frequent';
  return { phase, n: v.length, rule, spread: Math.max(...v) - Math.min(...v) };
}
