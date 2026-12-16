// Original pilot items. Choice explanations are shown only after submission.
const lessons = [
  [
    'G01-1',
    '名词',
    'The director gave final ____ for the purchase.',
    'final 是形容词，找出 gave 的宾语。',
    1,
    ['approve', 'approval', 'approved', 'approving'],
    [
      '动词原形，不能直接放在 final 后。',
      '名词，give approval for 表示批准。',
      '过去式或分词，缺少被修饰的名词。',
      '这个结构中不使用 give final approving。',
    ],
    '主管最终批准了这笔采购。',
  ],
  [
    'G02-1',
    '形容词',
    'The meeting room will remain ____ until noon.',
    'remain 在这里表示保持某种状态。',
    2,
    ['availability', 'availably', 'available', 'avail'],
    [
      '名词，可用性，不能表达房间所处状态。',
      '副词，不能在这里作表语。',
      '形容词作表语，表示可供使用。',
      '动词或名词，不表达房间可用。',
    ],
    '会议室到中午之前都可以使用。',
  ],
  [
    'G03-1',
    '副词',
    'The buyer reviewed the quotation ____ before signing.',
    '判断空格修饰的是动作还是物品。',
    0,
    ['carefully', 'careful', 'care', 'carefulness'],
    [
      '副词修饰 reviewed，表示仔细地审核。',
      '形容词，不能在这里修饰动作。',
      '名词或动词，句子已有谓语和宾语。',
      '名词，不能在宾语后说明审核方式。',
    ],
    '买方在签字前仔细审核了报价单。',
  ],
  [
    'G09-1',
    '被动语态',
    'All invoices must ____ by a supervisor before payment.',
    '判断发票和审核人各自的角色。',
    3,
    ['check', 'checking', 'checked', 'be checked'],
    [
      '主动语态会让发票执行审核。',
      '情态动词后不能直接接现在分词。',
      '缺少被动语态所需的 be。',
      'must 后接 be 加过去分词，由主管审核。',
    ],
    '所有发票在付款前都必须由主管审核。',
  ],
  [
    'G13-1',
    '时间介词',
    'Please submit the report ____ 5 p.m. at the latest.',
    'at the latest 表示最迟期限。',
    1,
    ['during', 'by', 'until', 'since'],
    [
      'during 通常接一段时期。',
      'by 指不晚于某个时间点。',
      'until 表示持续到某时，这里是一次性提交。',
      'since 表示起点，不能限定截止时间。',
    ],
    '请最晚在下午五点提交报告。',
  ],
  [
    'G15-1',
    '介词搭配',
    'Mina is responsible ____ updating the inventory records.',
    '这里要表达负责一项工作。',
    2,
    ['to', 'with', 'for', 'at'],
    [
      'responsible to 通常接汇报对象。',
      'with 不用于这里的职责搭配。',
      'responsible for 后接职责或任务。',
      'at 常见于 good at 等搭配。',
    ],
    '米娜负责更新库存记录。',
  ],
]
lessons.push(
  [
    'G01-2',
    '名词',
    'Please send written ____ of your reservation.',
    'written 修饰需要发送的东西。',
    3,
    ['confirm', 'confirmed', 'confirming', 'confirmation'],
    [
      '动词原形，不能作这里的宾语。',
      '分词，缺少中心名词。',
      '动名词形式与 written 不搭配。',
      '名词，written confirmation 指书面确认。',
    ],
    '请发送预订的书面确认。',
  ],
  [
    'G02-2',
    '形容词',
    'The new ordering system is very ____.',
    'is 后说明系统的特点。',
    0,
    ['reliable', 'rely', 'reliability', 'reliably'],
    [
      '形容词，可靠的，作表语。',
      '动词，依赖，常接 on。',
      '名词，可靠性，不能直接受 very 修饰。',
      '副词，可修饰 works，不能在此作表语。',
    ],
    '新订购系统非常可靠。',
  ],
  [
    'G03-2',
    '副词',
    'The warehouse team responded ____ to our request.',
    '描述回应的速度。',
    2,
    ['prompt', 'promptness', 'promptly', 'prompting'],
    [
      '形容词，迅速的，常修饰 response。',
      '名词，迅速，不能直接修饰动作。',
      '副词，迅速地，修饰 responded。',
      '分词，提示或促使，与语境不符。',
    ],
    '仓库团队迅速回应了我们的请求。',
  ],
  [
    'G09-2',
    '被动语态',
    'The damaged units will ____ by the supplier tomorrow.',
    '看 by 后面是谁在执行动作。',
    1,
    ['replace', 'be replaced', 'replacing', 'replaced'],
    [
      '原形表示主动，损坏的设备不会自行更换其他物品。',
      '将来时被动，供应商负责更换。',
      '分词不能直接跟在 will 后。',
      '过去分词前缺少 be。',
    ],
    '供应商明天会更换损坏的设备。',
  ],
  [
    'G13-2',
    '时间介词',
    'The store has been closed ____ Monday.',
    '现在完成时，找出状态开始的时间。',
    0,
    ['since', 'for', 'during', 'within'],
    [
      '自从，接起点 Monday。',
      '持续多久，后接时长。',
      '在某期间，无法体现从周一持续到现在。',
      '在限定时间内，不表达持续的起点。',
    ],
    '商店从周一起一直关门。',
  ],
  [
    'G15-2',
    '介词搭配',
    'We look forward ____ receiving your samples.',
    '注意固定搭配中的介词。',
    3,
    ['at', 'on', 'with', 'to'],
    [
      'look at 指看某物。',
      'on 不能与 look forward 构成期待的含义。',
      'with 表伴随，搭配不成立。',
      'look forward to 表期待，to 是介词，后接动名词。',
    ],
    '我们期待收到您的样品。',
  ],
)
const gaps = [1, 2, 4, 7, 15]
function day(now = new Date()) {
  return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000
}
function reviewDate(row, right) {
  if (!row || row.step === gaps.length) return Infinity
  return row.due ?? (row.help || row.first !== right ? 0 : Infinity)
}
function plan(today = day()) {
  const due = [],
    fresh = [],
    later = []
  let done = 0
  lessons.forEach(([key, , , , right], i) => {
    const row = s.study[key]
    if (!unlocked(i)) return
    if (!row) {
      fresh.push(i)
      return
    }
    if (row.last === today) done++
    const date = reviewDate(row, right)
    if (date <= today) due.push(i)
    else if (Number.isFinite(date)) later.push(date)
  })
  due.sort(
    (a, b) =>
      reviewDate(s.study[lessons[a][0]], lessons[a][4]) -
      reviewDate(s.study[lessons[b][0]], lessons[b][4]),
  )
  return { done, due, fresh, next: Math.min(...later) - today }
}
function dailyLabel() {
  const p = plan()
  return '今日任务 · ' + p.done + ' / 6 题 · 到期 ' + p.due.length
}
function dailyPanel() {
  const { done, due, fresh, next } = plan()
  const reading = s.goal !== 'combined'
  pop(
    '词灵邮局 · 今日委托',
    '<h2>' +
      dailyLabel() +
      '</h2><p>目标 · ' +
      (reading ? '阅读 ≥300' : '听读 ≥650 且口语 ≥130') +
      '</p>' +
      btn(reading ? '切换到综合目标' : '切换到阅读目标', 'toggleGoal()') +
      '<p>阅读 Part 5–7 共享进度。优先复习，再学新题。当天完成 6 道不同的新题或到期题，奖励 1 张召唤券。</p>' +
      '<p>剩余新题 ' +
      fresh.length +
      ' · ' +
      (done >= 6
        ? '今日奖励已领取'
        : due.length + fresh.length + done < 6
          ? '今天题量不足 6 道，完成可用任务即可'
          : '还差 ' + (6 - done) + ' 题') +
      '</p>' +
      (due.length + fresh.length
        ? btn('开始今日任务', 'studyStart()', 'cta')
        : '<p>' +
          (isFinite(next)
            ? next + ' 天后有复习任务'
            : '已解锁的练习已完成，可召唤新伙伴') +
          '</p>') +
      btn('阅读副本', 'readingMap()') +
      btn('考点报告', 'reportStudy()') +
      (legendPower() >= 2 ? btn('旋龟 · 复习清单', 'turtleList()') : ''),
  )
}
function toggleGoal() {
  s.goal = s.goal === 'combined' ? 'reading' : 'combined'
  save()
  dailyPanel()
}
let lessonIndex, assisted, manual
function studyStart(part5 = false) {
  const p = plan()
  const open = chapters.find(
    (c) => c.indices.some(historyOf) && c.indices.some((i) => !historyOf(i)),
  )
  const i = part5
    ? [...p.due, ...p.fresh].find((j) => !isReading(j))
    : (p.due[0] ?? (open ? nextInChapter(open) : p.fresh[0]))
  if (i === undefined) return reportStudy()
  showLesson(i)
}
function showLesson(i, practice = false) {
  if (!unlocked(i)) return course(mentorFor(i))
  manual = practice
  lessonIndex = i
  const [key, topic, q, hint, , options] = lessons[i]
  assisted = Boolean(s.hints?.includes(key))
  if (isReading(i)) return showReading(i)
  pop(
    (manual ? '自由复练 · ' : s.study[key] ? '到期复习 · ' : '短练 · ') +
      (i >= firstField
        ? topic + ' · ' + (((i - firstField) % 33) + 1) + '/33'
        : mentorFor(i) < 0
          ? '基础 ' + (i + 1) + ' / ' + baseCount
          : nameOf(mentorFor(i)) + ' · ' + topic),
    '<h2 lang="en">' +
      q +
      '</h2><div class=grid>' +
      options.map((v, n) => btn(v, 'gradeLesson(' + n + ')')).join('') +
      '</div><p id="clue">' +
      (assisted ? topic + ' · ' + hint : btn('向精灵求助', 'giveHint()')) +
      '</p>' +
      guideActions() +
      '<small>' +
      (practice
        ? '自由复练 · 不改变进度'
        : '原创试练 · 记录首答，求助后不计独立正确') +
      '</small>',
  )
}
function giveHint() {
  if (manual) {
    $('clue').textContent = lessons[lessonIndex][3]
    return
  }
  const [key, topic, , hint] = lessons[lessonIndex]
  assisted = true
  if (!s.hints.includes(key)) s.hints.push(key)
  $('clue').textContent = topic + ' · ' + hint
  save()
}
function recordAnswer(i, n, help, today = day()) {
  const [key, , , , right] = lessons[i],
    prev = s.study[key]
  if (prev && reviewDate(prev, right) > today) return '自由复练，保留原进度'
  const before = legendPower()
  const ok = n === right && !help
  const row = prev ?? { first: n, help }
  row.last = today
  row.step = ok ? (prev ? (prev.step ?? 0) + 1 : gaps.length) : 0
  row.due = row.step < gaps.length ? today + gaps[row.step] : undefined
  s.study[key] = row
  s.hints = s.hints.filter((x) => x !== key)
  const cleared =
    !prev &&
    isReading(i) &&
    byReadingIndex.get(i).chapter.indices.every(historyOf)
  if (cleared) s.tickets++
  const extra = courseReward(i) + (cleared ? ' · 首次通关，召唤券 +1' : '')
  if (ok) earn()
  const bonus = plan(today).done === 6
  if (bonus) s.tickets++
  return (
    (help ? '提示后作答' : ok ? '独立答对，获得草莓和木材' : '已记录错题') +
    (row.due
      ? ' · ' + gaps[row.step] + ' 天后复习'
      : prev
        ? ' · 完成复习'
        : '') +
    (bonus ? ' · 每日召唤券 +1' : '') +
    extra +
    (legendPower() > before
      ? ' · 新结缘 ' + legends[before][0] + '，去农场看看吧'
      : '')
  )
}
async function gradeLesson(n) {
  const i = lessonIndex
  if (i == null) return
  lessonIndex = null
  const [key, topic, q, , right, options, why, zh] = lessons[i]
  const msg = manual ? '自由复练，保留原进度' : recordAnswer(i, n, assisted)
  if (!manual) {
    save()
    await queue
    if (blocked || !d.open || lessonIndex !== null) return
  }
  if (isReading(i)) return readingResult(i, n, msg)
  const p = plan()
  const nextField =
    i >= firstField
      ? [...p.due, ...p.fresh].find(
          (j) => j >= firstField && fieldPet(i) === fieldPet(j),
        )
      : undefined
  const end =
    manual ||
    (i >= firstField && nextField === undefined) ||
    p.done % 6 === 0 ||
    !(p.due.length + p.fresh.length)
  pop(
    (right === n ? '答对了' : '再想一想') + ' · ' + topic,
    '<p>' +
      q.replace('____', '<b>' + options[right] + '</b>') +
      '</p>' +
      zh +
      options
        .map(
          (v, j) =>
            '<div class=row><b>' +
            (j === right ? '✓ ' : '') +
            (j === n ? '你选了 ' : '') +
            v +
            '</b><br>' +
            why[j] +
            '</div>',
        )
        .join('') +
      '<p>' +
      msg +
      '</p>' +
      (legendPower() >= 4 ? btn('凤凰 · 迁移练习', 'phoenix(' + i + ')') : '') +
      (i >= firstField
        ? btn('场景技能树', 'chapter(' + fieldPet(i) + ')') + ' '
        : mentorFor(i) >= 0
          ? courseLink(mentorFor(i)) + ' '
          : '') +
      btn(
        end ? '查看小结' : '下一题',
        end
          ? 'reportStudy()'
          : nextField === undefined
            ? 'studyStart(true)'
            : 'showLesson(' + nextField + ')',
        'cta',
      ),
  )
}
function reportStudy() {
  const topics = new Map()
  let correct = 0,
    total = 0
  const rows = lessons
    .map(([key, topic, , , right], i) => {
      const row = s.study[key]
      if (!row) return ''
      const ok = row.first === right && !row.help
      total++
      if (ok) correct++
      const t = topics.get(topic) ?? { topic, hits: 0, count: 0 }
      t.count++
      if (ok) t.hits++
      topics.set(topic, t)
      const wait = reviewDate(row, right) - day()
      return (
        '<div class="line row">' +
        topic +
        ' #' +
        (i + 1) +
        ' · ' +
        (row.help ? '用过提示' : ok ? '首答正确' : '首答错误') +
        ' · ' +
        (wait <= 0
          ? '今日到期'
          : isFinite(wait)
            ? wait + ' 天后复习'
            : ok
              ? '已完成'
              : '已通过复习') +
        btn('复练', 'showLesson(' + i + ',true)') +
        '</div>'
      )
    })
    .join('')
  const stats = [...topics.values()].sort(
    (a, b) => a.hits / a.count - b.hits / b.count,
  )
  pop(
    '词灵邮局 · 考点报告',
    '<h2>独立正确 ' +
      correct +
      ' / ' +
      total +
      '</h2>' +
      '<p>按首次独立正确率从低到高排列。样本较少，仅供参考，不换算托业分数。</p>' +
      stats
        .map(
          (t) =>
            '<p>' +
            t.topic +
            '　' +
            t.hits +
            '/' +
            t.count +
            ' · ' +
            Math.round((100 * t.hits) / t.count) +
            '%</p>',
        )
        .join('') +
      btn('今日任务', 'dailyPanel()', 'cta') +
      btn('去农场', 'farm()') +
      '<p>错题和提示题按 1、2、4、7、15 天间隔复习。答错或求助后从 1 天重新开始。自由复练不推进复习。</p>' +
      rows,
  )
}
