/* Read-only derived indexes; V27 remains the source of displayed vocabulary. */
(function(root){
  const normalize=s=>String(s).trim().toLowerCase().replace(/u:|v/g,'ü').normalize('NFD').replace(/[\u0300\u0301\u0304\u030c]/g,'').normalize('NFC').replace(/[1-5]$/,'');
  function tone(s){const n=String(s).match(/[1-5]$/);if(n)return +n[0];const marks={'\u0304':1,'\u0301':2,'\u030c':3,'\u0300':4};for(const c of String(s).normalize('NFD'))if(marks[c])return marks[c];return null}
  function create(base,derived){
    const words=new Map(base.words.map(w=>[w.id,w])),chars=new Map(base.characters.map(c=>[c.character,c]));
    const readings=new Map(derived.hanzi_readings.map(r=>[r.reading_id,r]));
    const byChar=new Map();for(const r of readings.values()){if(!byChar.has(r.character))byChar.set(r.character,[]);byChar.get(r.character).push(r)}
    const poly=new Set(derived.polyphonic_index.map(x=>x.character));
    const ids=(list,lo,hi)=>list.filter(id=>{const w=words.get(id);return w&&parseInt(w.level)>=lo&&parseInt(w.level)<=hi});
    const visible=(c,lo,hi)=>ids(chars.get(c)?.word_ids||[],lo,hi).length>0;
    const ordered=cs=>[...cs].sort((a,b)=>chars.get(a).frequency_rank-chars.get(b).frequency_rank);
    function sounds(query,lo,hi,onlyPoly=false){const q=query.trim(),b=normalize(q),t=tone(q);return [...readings.values()].filter(r=>r.tone!==null&&(!onlyPoly||poly.has(r.character))&&(!q||r.character===q||(r.base===b&&(t===null||t===r.tone)))).map(r=>({...r,ids:ids(r.word_ids,lo,hi)})).filter(r=>r.ids.length).sort((a,b)=>a.base.localeCompare(b.base,'en')||a.tone-b.tone||a.frequency_rank-b.frequency_rank)}
    function practice(questions,lo,hi,type='all'){return questions.filter(q=>parseInt(words.get(q.word_id)?.level)>=lo&&parseInt(words.get(q.word_id)?.level)<=hi&&(type==='all'||q.type===type)).map(q=>({...q,options:q.type==='context_reading'?[...q.options]:q.options.filter(c=>parseInt(chars.get(c)?.level)<=hi)})).filter(q=>q.options.length>=2&&q.options.includes(q.answer))}
    return {words,chars,readings,byChar,poly,ids,visible,ordered,sounds,practice};
  }
  const api={normalize,tone,create};if(typeof module!=='undefined')module.exports=api;else root.HanziModel=api;
})(globalThis);
