const fs=require('fs'),path=require('path'),crypto=require('crypto'),assert=require('assert/strict');
const root=path.resolve(__dirname,'..'),read=n=>JSON.parse(fs.readFileSync(path.join(root,n),'utf8'));
const base=read('data/hsk.json'),manifest=read('scripts/upgrade-import.json');
for(const [file,hash] of Object.entries(manifest.imported)){assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,'data/upgrade',file))).digest('hex'),hash,file)}
const d=Object.fromEntries(Object.keys(manifest.imported).map(f=>[f.replace('.json',''),read('data/upgrade/'+f)]));
const {create,normalize,tone}=require('../upgrade-model.js'),m=create(base,d);
assert.equal(m.words.size,11000);assert.equal(m.chars.size,3088);assert.equal(d.classroom_pilot_questions.length,71);
assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,'assets/lxgw-wenkai-upgrade.woff2'))).digest('hex'),manifest.supplement_sha256);
assert(!fs.existsSync(path.join(root,'data/upgrade/practice_questions.json')));
assert.equal(normalize('lü4'),'lü');assert.equal(normalize('lu:4'),'lü');assert.equal(normalize('lv4'),'lü');assert.notEqual(normalize('lu4'),normalize('lü4'));assert.equal(tone('qīng'),1);assert.equal(tone('qing2'),2);
for(const r of m.readings.values()){assert(m.chars.has(r.character));for(const id of r.word_ids)assert(m.chars.get(r.character).word_ids.includes(id));for(const o of r.occurrences){assert(r.word_ids.includes(o.word_id));assert.equal([...m.words.get(o.word_id).word.replace(/[^\p{Script=Han}]/gu,'')][o.position],r.character)}}
for(const g of [...d.similar_hanzi,...d.component_index,...d.radical_index,...d.sound_shape_pairs])for(const c of g.characters)assert(m.chars.has(c));
assert.equal(new Set(d.radical_index.flatMap(g=>g.characters)).size,3088);
assert(d.writing_index.every(w=>w.structure===null&&w.stroke_order===null));
const result={ranges:[],sourceWordDifferences:manifest.wordDifferences,characterSnapshotIdentical:manifest.characterSnapshotIdentical};
for(let lo=1;lo<=7;lo++)for(let hi=lo;hi<=7;hi++){const rs=m.sounds('',lo,hi);for(const r of rs){assert(r.tone!==null);assert(r.ids.length);for(const id of r.ids){assert(r.word_ids.includes(id));assert(parseInt(m.words.get(id).level)>=lo&&parseInt(m.words.get(id).level)<=hi)}}const qs=m.practice(d.classroom_pilot_questions,lo,hi);for(const q of qs){assert(q.options.includes(q.answer));if(q.type!=='context_reading')assert(q.options.every(c=>parseInt(m.chars.get(c).level)<=hi))}result.ranges.push({lo,hi,readings:rs.length,pilotQuestions:qs.length})}
for(const [c,readings] of [['行',['xíng','háng']],['乐',['lè','yuè']],['觉',['jué','jiào']]])for(const py of readings)assert(m.sounds(py,1,7).some(r=>r.character===c));
assert(!m.poly.has('不'));assert(!m.poly.has('一'));
for(const q of d.classroom_pilot_questions){assert.equal(q.level,m.words.get(q.word_id).level);assert(m.readings.has(q.answer_reading_id));assert(q.feedback_en);assert(q.options.includes(q.answer))}
console.log(JSON.stringify({status:'passed',...result},null,2));
