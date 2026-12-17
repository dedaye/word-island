const vm = require('node:vm')
const fs = require('node:fs')
const assert = require('node:assert/strict')
const ctx = {
  assert,
  nameOf: (i) => String(i),
  earn() {
    ctx.food++
  },
  food: 0,
}
vm.runInNewContext(
  [
    'src/platform/storage.js',
    'src/learning/study.js',
    'src/learning/mentors.js',
    'src/data/fieldbook.js',
    'src/learning/expedition.js',
    'src/data/transfer.js',
    'src/data/passages.js',
    'src/data/harbor.js',
    'src/learning/reading.js',
    'src/learning/guardians.js',
    'src/learning/paper.js',
  ]
    .map((x) => fs.readFileSync(x, 'utf8'))
    .join('\n') +
    `
assert.deepEqual(readingTargets.map(t=>t[1]).join(','),'3000,1000,100,200,10')
assert.equal(readingTargets.map(t=>t[3]()).join(','),'500,300,4,15,1')
lessons.forEach(([key,,q],i)=>{
 if(isReading(i)){
  const {chapter,evidence}=byReadingIndex.get(i)
  assert.ok(chapter.docs.some(doc=>doc[1].includes(evidence)),key)
  assert.equal(new Set(lessons[i][5]).size,4)
  return
 }
 assert.ok(q.includes(cueFor(i)),key)
 if(i<firstField)assert.ok(transferPrompts[key][1].includes('____')&&transferPrompts[key][1]!==q)
})
assert.equal(chapters.filter(c=>c.part===6).every(c=>c.indices.length===4),true)
assert.equal(chapters.filter(c=>c.part===7).map(c=>c.docs.length).join(','),'1,1,1,1,2,3,1,1,1,1,1,1,2,3,3')
let s=convertProfile({tickets:0,pets:[0],active:0,cards:[0],slots:[[0],[],[],[]],hit:[],wrong:[],evo:[],wins:0,xp:[0,0,0,0]},false)
assert.equal(new Set(lessons.map(q=>q[0])).size,370)
assert.equal(new Set(lexicon.flat().map(x=>x[0])).size,500)
assert.equal(new Set(lessons.slice(0,readingStart).map(x=>x[2])).size,300)
for(const item of lessons.slice(firstField,readingStart)){
 assert.equal(new Set(item[5]).size,4)
 assert.ok(item[2].includes('____'))
}
for(const q of lessons){
 assert.equal(q[5].length,4)
 assert.equal(q[6].length,4)
 assert.ok(q[5][q[4]])
}
s.goal='combined'
for(let i=0;i<6;i++)recordAnswer(i,lessons[i][4],i===0,100)
assert.equal(food,5)
assert.equal(s.tickets,1)
assert.equal(plan(100).due.length,0)
assert.equal(plan(101).due[0],0)
recordAnswer(0,1,false,100)
assert.equal(food,5)
s=convertProfile(JSON.parse(JSON.stringify(pack(s))),false)
assert.equal(s.goal,'combined')
for(const date of [101,103,107,114,129]){
 assert.equal(plan(date-1).due.length,0)
 assert.equal(plan(date).due[0],0)
 recordAnswer(0,1,false,date)
 s=convertProfile(JSON.parse(JSON.stringify(pack(s))),false)
}
assert.equal(plan(200).due.length,0)
assert.equal(s.study['G01-1'].help,true)
s.study['G02-1']={first:0,help:false}
assert.equal(plan(201).due[0],1)
recordAnswer(1,2,false,201)
recordAnswer(1,2,true,203)
assert.equal(s.study['G02-1'].due,204)
recordAnswer(1,0,false,204)
assert.equal(s.study['G02-1'].due,205)
assert.equal(plan(204).fresh.length,343)
s.pets=[0,1,2,3,4,5,6,7]
const initialTickets=s.tickets
for(let pet=0;pet<8;pet++){
 const today=300+pet*40
 for(let j=0;j<3;j++){
   const i=12+3*pet+j,q=lessons[i]
   assert.equal(mentorFor(i),pet)
   assert.equal(new Set(q[5]).size,4)
   assert.ok((' '+courses[pet][j+1][0]+' ').includes(' '+q[5][q[4]]+' '))
   recordAnswer(i,q[4],j===2,today)
 }
 assert.equal(courseStars(pet),2)
 const last=14+3*pet
 for(const delta of [1,3,7,14,29]){
   recordAnswer(last,lessons[last][4],false,today+delta)
   s=convertProfile(JSON.parse(JSON.stringify(pack(s))),false)
 }
 recordAnswer(last,lessons[last][4],false,today+30)
 assert.equal(courseStars(pet),3)
 assert.equal(s.xp[pet],3)
 assert.equal(s.tickets,initialTickets+pet+1)
}
const previous=s
s={study:{},pets:[0],hints:[],tickets:0}
for(let i=0;i<264;i++){
 const idx=firstField+i
 recordAnswer(idx,lessons[idx][4],false,500+i)
 assert.equal(legendPower(),[3,12,30,60].filter(n=>i+1>=n).length)
 assert.equal(skillPower(fieldPet(idx)),[3,12,24].filter(n=>i%33+1>=n).length*2)
}
s=previous
const baseline=s
s={study:{},pets:[0],tickets:0,hints:[]}
let completionCount=0
for(const ch of chapters){
 for(const idx of ch.indices){
   const [key,,,hint,right]=lessons[idx]
   const {evidence}=byReadingIndex.get(idx)
   for(const phrase of [evidence,...(crossEvidence[key]||[])])assert.ok(ch.docs.some(doc=>doc[1].includes(phrase)))
   assert.equal(nextInChapter(ch),idx)
   const feedback=recordAnswer(idx,right,false)
   if(feedback.includes('首次通关'))completionCount++
   assert.equal(recordAnswer(idx,right,false).includes('首次通关'),false)
 }
 assert.equal(nextInChapter(ch),undefined)
 assert.equal(chapterStars(ch),ch.indices.length)
}
assert.equal(completionCount,19)
assert.equal(s.tickets,20)
s=baseline
s.study['G02-1'].due=300
assert.throws(()=>pack(s))
`,
  ctx,
)
console.log('PASS: scheduling, persistence, legacy, retry, bonus and item structure')
