// node check.js  — validates days/*.json
const fs=require('fs');let bad=0;const seen=new Map();
for(const f of fs.readdirSync('days')){const d=JSON.parse(fs.readFileSync('days/'+f));const E=m=>{bad++;console.log(f+': '+m)};
 if(d.day!==parseInt(f))E('day does not match file name');if(d.questions?.length!==7)E('needs 7 questions');
 d.questions.forEach((q,i)=>{if(!q.t||!q.q)E(i+' missing t/q');if(q.a?.length!==5)return E(i+' needs 5 tiers');const s=new Set();let n=0;
  q.a.forEach((t,k)=>t.split(';').forEach(x=>{const m=x.split('|')[0].trim();if(!m||/\bx$/.test(x)&&/\?/.test(x))E(i+' empty answer in tier '+k);if(s.has(m.toLowerCase()))E(i+' duplicate '+m);s.add(m.toLowerCase());n++}));
  if(n<15)E(i+' only '+n+' answers');if(seen.has(q.q))E(i+' question repeated from '+seen.get(q.q));seen.set(q.q,f)})}
console.log(bad?bad+' problems':'ok');
