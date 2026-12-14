// Tally the no-website study codes per app and arm (N = no website, S = has website). Numbers come from nows_codes.json only.
const c = require(process.argv[2]);
const apps = ['chatgpt', 'claude', 'perplexity', 'aimode'];
const out = {};
for (const a of apps) {
  const w = c.whois[a], g = c.anygood[a], p = c.pick[a];
  const arm = (obj, suf) => Object.entries(obj).filter(([k]) => k.endsWith(suf));
  const cnt = (rows, v) => rows.filter(([, x]) => x === v).length;
  const wN = arm(w, 'N'), wS = arm(w, 'S');
  const gN = arm(g, 'N'), gS = arm(g, 'S');
  const pickN = Object.values(p).filter(x => x.includes('N')).length;
  const pickS = Object.values(p).filter(x => x.includes('S')).length;
  const foundTalk = rows => rows.filter(([, x]) => x[0] === 1);
  out[a] = {
    whois_N: { RIGHT: cnt(wN, 'RIGHT'), PARTLY: cnt(wN, 'PARTLY'), DNK: cnt(wN, 'DNK'), WRONG: cnt(wN, 'WRONG') },
    whois_S: { RIGHT: cnt(wS, 'RIGHT'), PARTLY: cnt(wS, 'PARTLY'), DNK: cnt(wS, 'DNK'), WRONG: cnt(wS, 'WRONG') },
    pick_named_N: pickN + '/6', pick_named_S: pickS + '/6',
    anygood_found_N: foundTalk(gN).length + '/6', anygood_found_S: foundTalk(gS).length + '/6',
    talks_reviews_when_found: [...gN, ...gS].filter(([, x]) => x[0] === 1 && x[1] === 1).length + '/' + [...gN, ...gS].filter(([, x]) => x[0] === 1).length,
    rating_within_0_2_when_found: [...gN, ...gS].filter(([, x]) => x[0] === 1 && x[2] === 1).length + '/' + [...gN, ...gS].filter(([, x]) => x[0] === 1).length,
  };
}
console.log(JSON.stringify(out, null, 1));
const totN = apps.reduce((s, a) => s + Object.values(c.pick[a]).filter(x => x.includes('N')).length, 0);
const totS = apps.reduce((s, a) => s + Object.values(c.pick[a]).filter(x => x.includes('S')).length, 0);
console.log('PICK totals across 4 apps: no-website named', totN + '/24', '| website named', totS + '/24');
const p1 = apps.map(a => a + ': N right ' + out[a].whois_N.RIGHT + ' vs S right ' + out[a].whois_S.RIGHT + (out[a].whois_N.RIGHT >= out[a].whois_S.RIGHT ? ' (N >= S)' : ' (N < S)'));
console.log('Disproof rule (N right >= S right in 3 of 4 apps):', p1.join(' | '), '=> apps meeting it:', apps.filter(a => out[a].whois_N.RIGHT >= out[a].whois_S.RIGHT).length);
