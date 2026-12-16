// Original pilot items. Choice explanations are shown only after submission.
const lessons=[
 ['G01-1','名词','The director gave final ____ for the purchase.','final 是形容词，找出 gave 的宾语。',1,
 ['approve','approval','approved','approving'],['动词原形，不能直接放在 final 后。','名词，give approval for 表示批准。','过去式或分词，缺少被修饰的名词。','这个结构中不使用 give final approving。'],'主管最终批准了这笔采购。'],
 ['G02-1','形容词','The meeting room will remain ____ until noon.','remain 在这里表示保持某种状态。',2,
 ['availability','availably','available','avail'],['名词，可用性，不能表达房间所处状态。','副词，不能在这里作表语。','形容词作表语，表示可供使用。','动词或名词，不表达房间可用。'],'会议室到中午之前都可以使用。'],
 ['G03-1','副词','The buyer reviewed the quotation ____ before signing.','判断空格修饰的是动作还是物品。',0,
 ['carefully','careful','care','carefulness'],['副词修饰 reviewed，表示仔细地审核。','形容词，不能在这里修饰动作。','名词或动词，句子已有谓语和宾语。','名词，不能在宾语后说明审核方式。'],'买方在签字前仔细审核了报价单。'],
 ['G09-1','被动语态','All invoices must ____ by a supervisor before payment.','判断发票和审核人各自的角色。',3,
 ['check','checking','checked','be checked'],['主动语态会让发票执行审核。','情态动词后不能直接接现在分词。','缺少被动语态所需的 be。','must 后接 be 加过去分词，由主管审核。'],'所有发票在付款前都必须由主管审核。'],
 ['G13-1','时间介词','Please submit the report ____ 5 p.m. at the latest.','at the latest 表示最迟期限。',1,
 ['during','by','until','since'],['during 通常接一段时期。','by 指不晚于某个时间点。','until 表示持续到某时，这里是一次性提交。','since 表示起点，不能限定截止时间。'],'请最晚在下午五点提交报告。'],
 ['G15-1','介词搭配','Mina is responsible ____ updating the inventory records.','这里要表达负责一项工作。',2,
 ['to','with','for','at'],['responsible to 通常接汇报对象。','with 不用于这里的职责搭配。','responsible for 后接职责或任务。','at 常见于 good at 等搭配。'],'米娜负责更新库存记录。']
]
let lessonIndex,assisted
function studyStart(){
 const fresh=lessons.findIndex(x=>!s.study[x[0]])
 if(fresh<0)return reportStudy()
 showLesson(fresh)
}
function showLesson(i){
 lessonIndex=i
 const [key,topic,q,hint,,options]=lessons[i]
 assisted=Boolean(s.hints?.includes(key))
 pop('采购小站 · '+(i+1)+' / '+lessons.length,
 '<h2 lang="en">'+q+'</h2><div class=grid>'+options.map((v,n)=>btn(v,'gradeLesson('+n+')')).join('')+'</div><p id="clue">'+(assisted?topic+' · '+hint:btn('向精灵求助','giveHint()'))+'</p><small>原创试练 · 记录首答，求助后不计独立正确</small>')
}
function giveHint(){
 const [key,topic,,hint]=lessons[lessonIndex]
 assisted=true
 if(!s.hints.includes(key))s.hints.push(key)
 $('clue').textContent=topic+' · '+hint
 save()
}
async function gradeLesson(n){
 const i=lessonIndex
 if(i==null)return
 lessonIndex=null
 const [key,topic,q,,right,options,why,zh]=lessons[i]
 const fresh=!s.study[key]
 if(fresh){
   s.study[key]={first:n,help:assisted}
   if(n===right&&!assisted)earn()
   save()
   await queue
   if(blocked||!d.open)return
 }
 pop((right===n?'答对了':'再想一想')+' · '+topic,
 '<p>'+q.replace('____','<b>'+options[right]+'</b>')+'</p>'+zh+
 options.map((v,j)=>'<div class=row><b>'+(j===right?'✓ ':'')+(j===n?'你选了 ':'')+v+'</b><br>'+why[j]+'</div>').join('')+
 '<p>'+(fresh?(assisted?'已记录为提示后作答':n===right?'独立答对，已获得草莓和木材':'已记录待复习'):'复练保留首次结果')+'</p>'+
 btn(i===lessons.length-1?'查看小结':'下一题',i===lessons.length-1?'reportStudy()':'showLesson('+(i+1)+')','cta'))
}
function reportStudy(){
 const correct=lessons.filter(([key,,,,right])=>s.study[key]?.first===right&&!s.study[key].help)
 pop('采购小站 · 首答小结','<h2>独立正确 '+correct.length+' / '+lessons.length+'</h2>'+lessons.map(([key,topic,,,right],i)=>{
 const row=s.study[key]
 return '<div class="line row">'+topic+' · '+(!row?'未练':row.help?'使用提示':row.first===right?'独立正确':'待练')+btn('复练','showLesson('+i+')')+'</div>'
 }).join('')+'<p>本组仅作体验，不能推算托业分数。</p>'+btn('去农场','farm()','cta'))
}
