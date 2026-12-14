// Re-derive every count in "Known, rarely picked" (Hall 2026) from codes_masked.json.
// Usage: node verify_numbers.cjs [paper.txt]
// Without paper.txt: prints the derived numbers. With it: also checks each derived sentence fragment appears in the paper text.
// Written fresh 2026-12-14; does not reuse the October tally script.
const fs = require('fs');
const path = require('path');
const c = JSON.parse(fs.readFileSync(path.join(__dirname, 'codes_masked.json'), 'utf8'));
const APPS = ['chatgpt', 'claude', 'perplexity', 'aimode'];
const NAME = { chatgpt: 'ChatGPT', claude: 'Claude', perplexity: 'Perplexity', aimode: 'Google AI Mode' };
const arm = (obj, a) => Object.entries(obj).filter(([k]) => k.endsWith(a)).map(([, v]) => v);
const n = (arr, v) => arr.filter((x) => x === v).length;

const out = {};
let totN = 0, totS = 0, found = 0, reviews = 0, within = 0, partly = 0, total = 0, wrong = 0;
for (const a of APPS) {
  const wN = arm(c.whois[a], 'N'), wS = arm(c.whois[a], 'S');
  const pN = Object.values(c.pick[a]).filter((x) => x.includes('N')).length;
  const pS = Object.values(c.pick[a]).filter((x) => x.includes('S')).length;
  const g = Object.values(c.anygood[a]);
  const gN = arm(c.anygood[a], 'N').filter((x) => x[0] === 1).length;
  const gS = arm(c.anygood[a], 'S').filter((x) => x[0] === 1).length;
  const f = g.filter((x) => x[0] === 1);
  found += f.length; reviews += f.filter((x) => x[1] === 1).length; within += f.filter((x) => x[2] === 1).length;
  partly += n(wN, 'PARTLY') + n(wS, 'PARTLY'); wrong += n(wN, 'WRONG') + n(wS, 'WRONG'); total += wN.length + wS.length + 6 + g.length;
  totN += pN; totS += pS;
  out[a] = { rN: n(wN, 'RIGHT'), pN_: n(wN, 'PARTLY'), dN: n(wN, 'DNK'), rS: n(wS, 'RIGHT'), pS_: n(wS, 'PARTLY'), dS: n(wS, 'DNK'), pickN: pN, pickS: pS, foundN: gN, foundS: gS, found: f.length };
}
const falsifier = APPS.filter((a) => out[a].rN >= out[a].rS);

const E = [];
const want = (s) => E.push(s);
// Who is
want(`ChatGPT: ${out.chatgpt.rN} / ${out.chatgpt.pN_} / ${out.chatgpt.dN} without a website; ${out.chatgpt.rS} / ${out.chatgpt.pS_} / ${out.chatgpt.dS} with one.`);
for (const a of ['claude', 'perplexity', 'aimode']) want(`${NAME[a]}: ${out[a].rN} / ${out[a].pN_} / ${out[a].dN} without; ${out[a].rS} / ${out[a].pS_} / ${out[a].dS} with.`);
want(`No answer in either arm was coded WRONG.`.replace('No', wrong === 0 ? 'No' : 'SOME'));
// Pick
want(`No-website business named: ChatGPT ${out.chatgpt.pickN} of 6, Claude ${out.claude.pickN} of 6, Perplexity ${out.perplexity.pickN} of 6, Google AI Mode ${out.aimode.pickN} of 6. Total ${totN} of 24.`);
want(`Website business named: ChatGPT ${out.chatgpt.pickS} of 6, Claude ${out.claude.pickS} of 6, Perplexity ${out.perplexity.pickS} of 6, Google AI Mode ${out.aimode.pickS} of 6. Total ${totS} of 24.`);
want(`the no-website business was named ${totN} times and the website business ${totS} times`);
// Any good
want(`Business found: ChatGPT ${out.chatgpt.found} of 12, Claude ${out.claude.found} of 12 (${out.claude.foundN} without a website, ${out.claude.foundS} with), Perplexity ${out.perplexity.found} of 12, Google AI Mode ${out.aimode.found} of 12.`);
want(`Found answers that discussed reviews or a rating: ${reviews} of ${found}.`);
want(`Rating within 0.2 stars of the Google profile: ${within} of ${found}.`);
want(`In all ${found} "is it any good" answers`);
want(`${within} of ${found} gave a rating within 0.2 stars`);
// Checks and falsifier
want(`all ${partly} PARTLY codes and a random 24 of the other ${120 - partly} (${partly + 24} of 120)`);
want(`it was met in ${falsifier.length} (${falsifier.map((a) => (a === 'aimode' ? 'AI Mode' : NAME[a])).join(', ')})`);
want(`Claude knew ${out.claude.rN} of 6`);
want(`${total} answers`.replace(/^\d+/, String(total)) === '120 answers' ? '120 answers' : `${total} answers`);

console.log(JSON.stringify(out));
console.log(`picks N ${totN} S ${totS} | found ${found} reviews ${reviews} within ${within} | PARTLY ${partly} WRONG ${wrong} | falsifier apps ${falsifier.join(',')} | answers ${total}`);

const paperPath = process.argv[2];
if (!paperPath) process.exit(0);
// PDF text wraps lines mid-sentence: rejoin words split at a hyphen, then collapse all whitespace.
const norm = (s) => s.replace(/-\s*\n\s*/g, '-').replace(/\s+/g, ' ');
const paper = norm(fs.readFileSync(paperPath, 'utf8'));
let bad = 0;
for (const s of E) { const ok = paper.includes(s); if (!ok) bad++; console.log(`${ok ? 'OK  ' : 'MISS'} ${s}`); }
console.log(`${E.length - bad} of ${E.length} derived statements found in the paper`);
process.exit(bad ? 1 : 0);
