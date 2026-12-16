const vm=require('node:vm')
const fs=require('node:fs')
const assert=require('node:assert/strict')
const ctx={assert,earn(){ctx.food++},food:0}
vm.runInNewContext(['storage.js','study.js'].map(x=>fs.readFileSync(x,'utf8')).join('\n')+`
let s=convertProfile({tickets:0,pets:[0],active:0,cards:[0],slots:[[0],[],[],[]],hit:[],wrong:[],evo:[],wins:0,xp:[0,0,0,0]},false)
assert.equal(new Set(lessons.map(q=>q[0])).size,12)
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
s.study['G02-1'].due=300
assert.throws(()=>pack(s))
`,ctx)
console.log('PASS: scheduling, persistence, legacy, retry, bonus and item structure')
