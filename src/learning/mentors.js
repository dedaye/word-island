// Course order follows the stable species IDs in storage.js.
// Each row carries the recall cue, short explanation, sentence and four rationales.
const courses = [
  [
    '销售增长',
    [
      'revenue',
      '营业收入',
      'Total ____ from ticket sales rose to $2 million.',
      '门票总收入增至两百万美元。',
      '看 from sales 和金额。',
      'revenue|receipt|discount|salary',
      '销售带来的总收入|收据是付款凭证|折扣是减免额|薪水是员工报酬',
    ],
    [
      'growth',
      'grow 的名词形式',
      'The chart shows steady ____ in online sales.',
      '图表显示线上销售额稳步增长。',
      'steady 后需要名词。',
      'grow|growth|grew|growing',
      '动词原形|名词，可受 steady 修饰|过去式不能作宾语|此处表示增长量，用名词 growth',
    ],
    [
      'account for',
      '占一定比例',
      'Online orders ____ for 60 percent of sales.',
      '线上订单占销售额的六成。',
      '注意百分比前的 for。',
      'depend|consist|account|belong',
      '依赖搭配 on|由……组成搭配 of|account for 表占比|属于搭配 to',
    ],
  ],
  [
    '招聘入职',
    [
      'applicant',
      '申请人',
      'Each job ____ must submit a résumé.',
      '每位求职者必须提交简历。',
      '谁提交简历？',
      'vacancy|benefit|contract|applicant',
      '空缺职位无法提交简历|福利是待遇|合同是文件|职位申请人负责提交简历',
    ],
    [
      'qualified',
      '符合资格的',
      'Only ____ candidates will be interviewed.',
      '只有符合资格的候选人才会参加面试。',
      '空格修饰 candidates。',
      'qualify|qualification|qualified|qualifies',
      '动词原形|名词资格，此处需要描述候选人|分词形容词，符合资格的|第三人称单数谓语',
    ],
    [
      'apply for',
      '申请职位',
      'To apply ____ the position, visit our website.',
      '申请该职位请访问我们的网站。',
      '区分申请对象与申请机构。',
      'for|on|at|of',
      'apply for 后接职位|on 不引出申请的职位|at 可引出地点|of 不能引出申请对象',
    ],
  ],
  [
    '差旅预订',
    [
      'itinerary',
      '行程单',
      'Your travel ____ lists all flights and hotel stays in order.',
      '你的行程单依次列出了航班和住宿。',
      '找记录行程安排的文件。',
      'allowance|itinerary|luggage|delay',
      '补贴是金额|行程单按顺序列出安排|行李是随身物品|延误是时间变化',
    ],
    [
      'departed',
      '一般过去时',
      'The shuttle ____ ten minutes ago.',
      '班车十分钟前出发了。',
      'ago 指过去的时间点。',
      'departs|has departed|departing|departed',
      '一般现在时|现在完成时不与此明确过去时间搭配|分词缺少谓语|一般过去时对应 ago',
    ],
    [
      'check in',
      '办理入住',
      'Guests may check ____ at the front desk to receive their room keys.',
      '客人可在前台办理入住并领取房卡。',
      '领取房卡发生在入住时。',
      'out|in|over|up',
      'check out 指退房|check in 指登记入住|check over 指仔细检查|check up on 指核查情况',
    ],
  ],
  [
    '会议安排',
    [
      'agenda',
      '议程',
      'The meeting ____ lists the topics in order of discussion.',
      '会议议程按讨论顺序列出议题。',
      '会议开始前的讨论清单。',
      'venue|attendee|agenda|budget',
      '场地是地点|参会人是人|议程列出讨论次序|预算列出费用',
    ],
    [
      'begins',
      '主谓一致',
      'Each of the morning sessions ____ at nine.',
      '每场上午的会议都在九点开始。',
      '主语中心词是 Each。',
      'begins|begin|beginning|to begin',
      '单数主语配单数谓语|复数形式与 Each 不符|现在分词不能独立作谓语|不定式不能独立作谓语',
    ],
    [
      'participate in',
      '参与活动',
      'All staff may participate ____ the workshop.',
      '所有员工都可以参加研讨会。',
      'participate 后接活动。',
      'at|on|from|in',
      'at 常搭配 be present|on 不引出参与的活动|from 表来源|participate in 后接活动',
    ],
  ],
  [
    '客户服务',
    [
      'refund',
      '退款',
      'The customer requested a full ____ to get all her money back.',
      '顾客要求全额退款。',
      '关注 money back。',
      'refund|warranty|receipt|survey',
      '退回已付的钱款|保修是维修承诺|收据是交易凭证|调查用于收集意见',
    ],
    [
      'politely',
      '副词修饰动作',
      'Our agents always speak ____ to callers.',
      '我们的客服人员总是礼貌地与来电者交谈。',
      '空格说明说话方式。',
      'polite|politeness|politely|politer',
      '形容词不能在此修饰 speak|名词礼貌|副词说明说话方式|比较级形容词',
    ],
    [
      'respond to',
      '回复请求',
      'We respond ____ every inquiry within a day.',
      '我们会在一天内回复每条咨询。',
      '注意 respond 与 answer 的区别。',
      'with|to|for|by',
      'with 可接回复的内容|to 接被回应的咨询|for 不引出回应对象|by 可接回应方式',
    ],
  ],
  [
    '物流交付',
    [
      'shipment',
      '一批货物',
      'The latest ____ of printers arrived in three crates.',
      '最新一批打印机分装在三个板条箱中送达。',
      '什么会装箱送达？',
      'invoice|deadline|route|shipment',
      '发票是账单|期限不能装箱|路线是运输路径|一批运输中的货物',
    ],
    [
      'was shipped',
      '过去时被动',
      'The package ____ by our team yesterday.',
      '包裹昨天由我们团队发出。',
      '看 yesterday 和动作执行者。',
      'ships|was shipped|was shipping|has shipped',
      '现在时与昨天冲突|过去时被动，包裹被寄出|过去进行时主动，角色错误|现在完成时与昨天冲突',
    ],
    [
      'on time',
      '准时',
      'The train arrived exactly ____ time, as scheduled.',
      '列车按时刻表准点到达。',
      '强调与时刻表完全一致。',
      'on|at|to|for',
      'on time 表准点|at 后通常接具体时刻|to time 在此美式表达中不自然|for time 不表示准点',
    ],
  ],
  [
    '库存管理',
    [
      'inventory',
      '库存',
      'The annual ____ count tells us how many units remain in stock.',
      '年度库存盘点告诉我们还剩多少件货。',
      '看 remain in stock。',
      'payroll|inventory|attendance|traffic',
      '工资表记录薪酬|inventory count 是库存盘点|出勤统计人员|流量与库存件数无关',
    ],
    [
      'fewer',
      '修饰可数名词',
      'We have ____ boxes than we had last week.',
      '我们的箱子比上周少。',
      'boxes 是可数复数，注意 than。',
      'few|fewest|little|fewer',
      '原级不能这样接 than|最高级不用于两者比较|修饰不可数名词|可数复数用 fewer 比较',
    ],
    [
      'out of stock',
      '暂时缺货',
      'This model is temporarily out ____ stock.',
      '该型号暂时缺货。',
      '表示已经售罄。',
      'at|on|of|by',
      'at 表地点或时刻|on 不构成此短语|out of stock 是缺货|by 表方式或期限',
    ],
  ],
  [
    '财务报销',
    [
      'receipt',
      '收据',
      'Please attach the original ____ as proof of payment.',
      '请附上收据原件作为付款凭证。',
      '区分报价和付款凭证。',
      'estimate|proposal|receipt|agenda',
      '估价发生在付款前|提案是建议文件|收据证明款项已付|议程列出会议事项',
    ],
    [
      'submitting',
      '介词后接动名词',
      'Before ____ your claim, check the total.',
      '提交报销申请前请核对总额。',
      '此处 before 后没有主语。',
      'submitting|submit|submitted|submits',
      '动名词接宾语 your claim|原形不能直接跟在介词后|过去分词不能在此主动带宾语|谓语动词缺主语',
    ],
    [
      'eligible for',
      '有资格获得',
      'New employees are eligible ____ travel reimbursement.',
      '新员工有资格获得差旅报销。',
      '后面是名词短语，表示待遇。',
      'by|from|with|for',
      'by 表方式|from 表来源|with 表伴随|eligible for 后接可享受的待遇',
    ],
  ],
]
const courseAnswers = [
  [0, 1, 2],
  [3, 2, 0],
  [1, 3, 1],
  [2, 0, 3],
  [0, 2, 1],
  [3, 1, 0],
  [1, 3, 2],
  [2, 0, 3],
]
const baseCount = lessons.length
const subjects = ['职场词汇', '语法', '固定搭配']
courses.forEach(([, ...cards], pet) =>
  cards.forEach(([term, meaning, q, zh, hint, options, why], slot) => {
    const choices = options.split('|')
    const answer = courseAnswers[pet][slot]
    lessons.push([
      'G' + (60 + pet) + '-' + (slot + 1),
      subjects[slot],
      q,
      hint,
      answer,
      choices,
      why.split('|'),
      zh,
    ])
  }),
)
function mentorFor(i) {
  return i < baseCount || i >= firstField ? -1 : Math.floor((i - baseCount) / 3)
}
function unlocked(i) {
  return i >= firstField || i < baseCount || s.pets.includes(mentorFor(i))
}
function courseStars(pet) {
  return subjects.filter((_, slot) => {
    const item = lessons[baseCount + pet * 3 + slot]
    const row = s.study[item[0]]
    return row && reviewDate(row, item[4]) === Infinity
  }).length
}
function courseLink(i) {
  return btn(courses[i][0] + ' · ' + courseStars(i) + '/3', 'course(' + i + ')', 'cta')
}
function course(i) {
  const own = s.pets.includes(i)
  const stars = courseStars(i)
  const body = subjects
    .map((label, j) => {
      const index = baseCount + 3 * i + j
      const [key, , , , right] = lessons[index]
      const [term, meaning, q, zh] = courses[i][j + 1]
      const row = s.study[key],
        wait = reviewDate(row, right) - day()
      const learned = row && wait === Infinity
      const practice = row && wait > 0
      const state = !row ? '未挑战' : learned ? '★ 已点亮' : wait <= 0 ? '到期复习' : wait + ' 天后复习'
      return (
        '<section class="passport"><small>' +
        label +
        ' · ' +
        state +
        '</small>' +
        (row || !own
          ? '<h3>' +
            term +
            ' · ' +
            meaning +
            '</h3><p lang="en">' +
            q.replace('____', '<b>' + lessons[index][5][right] + '</b>') +
            '</p>' +
            zh
          : '') +
        (own
          ? btn(
              practice ? '自由复练' : row ? '开始复习' : '挑战' + label,
              'showLesson(' + index + ',' + Boolean(practice) + ')',
            )
          : '') +
        '</section>'
      )
    })
    .join('')
  pop(
    nameOf(i) + ' · ' + courses[i][0],
    '<div class="tutor">' +
      img(i) +
      '<div><b>' +
      ('★'.repeat(stars) + '☆'.repeat(3 - stars)) +
      '</b><p>' +
      (!own
        ? '召唤后解锁练习'
        : stars === 3
          ? '专长徽章已获得'
          : '独立首答正确或完成复习可点亮星星。每星 +1 经验，集齐三颗再得 1 张召唤券。') +
      '</p></div></div>' +
      btn('场景技能树', 'chapter(' + i + ')') +
      body +
      (!own ? btn('去召唤', 'pool()', 'cta') : '') +
      ' ' +
      btn('精灵图鉴', 'pets()'),
  )
}
function courseReward(i) {
  const pet = mentorFor(i)
  if (pet < 0 || !s.pets.includes(pet) || s.study[lessons[i][0]].step !== gaps.length) return ''
  s.xp[pet]++
  const full = courseStars(pet) === 3
  if (full) s.tickets++
  return ' · ' + nameOf(pet) + ' ★ +1，经验 +1' + (full ? ' · 专长徽章，召唤券 +1' : '')
}
