// Counts come from the shipped catalog. Do not count variants as independent items.
const readingTargets = [
  [
    '职场词汇',
    3000,
    '词',
    () => new Set(lexicon.flat().map((entry) => entry[0])).size,
  ],
  [
    'Part 5 句子填空',
    1000,
    '题',
    () => new Set(lessons.slice(0, readingStart).map((item) => item[0])).size,
  ],
  [
    'Part 6 篇章填空',
    100,
    '篇',
    () => chapters.filter((c) => c.part === 6).length,
  ],
  [
    'Part 7 阅读理解',
    200,
    '组',
    () => chapters.filter((c) => c.part === 7).length,
  ],
  ['完整阅读模拟卷', 10, '套', () => 1],
]
function libraryProgress() {
  pop(
    '阅读 300 分 · 题库建设',
    '<p>已收录 / 建设目标 · 包含待审校题目</p>' +
      readingTargets
        .map(([name, target, unit, count]) => {
          const n = count()
          return (
            '<div class="passport"><b>' +
            name +
            '</b>　' +
            n +
            ' / ' +
            target +
            ' ' +
            unit +
            '<progress style="width:100%" value="' +
            n +
            '" max="' +
            target +
            '"></progress></div>'
          )
        })
        .join('') +
      '<p>题库规模与个人掌握度分别统计。当前为原创练习，不能换算考试分数。神兽加练、重复作答均不增加收录数。</p>' +
      btn('查看考点报告', 'reportStudy()', 'cta'),
  )
}
const guardianText = [
  '在题干中标出判断依据，提醒你看时态、搭配或场景。',
  '按到期顺序整理错题和提示题。未到期时可以提前练，不影响复习日。',
  '排除一个干扰项，解释词义或用法，留下三个选项让你判断。',
  '答后换一句再练同一考点。场景词改为看中文回忆英文，不发重复奖励。',
]
function guideActions() {
  const level = legendPower()
  if (!level) return ''
  return (
    '<div class="aids">' +
    btn('鹿蜀 · 标线索', 'markCue()') +
    (level >= 3 ? btn('九尾狐 · 辨一项', 'foxClue()') : '') +
    '</div><p id="guideNote" aria-live="polite"></p>'
  )
}
function learnWithHelp() {
  assisted = true
  if (manual) return
  const key = lessons[lessonIndex][0]
  if (!s.hints.includes(key)) {
    s.hints.push(key)
    save()
  }
}
function cueFor(i) {
  const [key, , q] = lessons[i]
  if (i < firstField) return transferPrompts[key][0]
  const term = lexicon[fieldPet(i)][(i - firstField) % fieldSize][3]
  if (term === 'draw') return 'drew'
  const match = q.toLowerCase().indexOf(term)
  if (match !== -1) return q.slice(match, match + term.length)
  // Some cues are lemmas. Highlight the inflected form in the sentence.
  const words = q.match(/[A-Za-z]+/g)
  return (
    words.find((w) => w.toLowerCase().startsWith(term.slice(0, 4))) ||
    words[words.length - 1]
  )
}
function markCue() {
  if (lessonIndex == null || legendPower() < 1) return
  learnWithHelp()
  if (isReading(lessonIndex)) return showEvidence(lessonIndex)
  const cue = cueFor(lessonIndex),
    h = d.querySelector('h2'),
    q = lessons[lessonIndex][2]
  const at = q.indexOf(cue)
  const mark = document.createElement('mark')
  mark.textContent = cue
  h.replaceChildren(q.slice(0, at), mark, q.slice(at + cue.length))
  $('clue').textContent = lessons[lessonIndex][3]
}
function foxClue() {
  if (lessonIndex == null || legendPower() < 3) return
  learnWithHelp()
  const [, , , , correct, options, reasons] = lessons[lessonIndex]
  const wrong = (correct + 1 + (lessonIndex % 3)) % 4
  const option = d.querySelectorAll('.grid button')[wrong]
  option.disabled = true
  // Field item rationales include the target meaning. Only show the rejected term here.
  const reason =
    lessonIndex >= firstField && !isReading(lessonIndex)
      ? reasons[wrong].split('。')[0] + '。它不符合本句场景。'
      : reasons[wrong]
  $('guideNote').textContent = '排除 ' + options[wrong] + ' · ' + reason
}
function turtleList() {
  if (legendPower() < 2) return
  const today = day()
  const items = lessons
    .map(([key, topic, , , answer], i) => ({
      i,
      topic,
      date: reviewDate(s.study[key], answer),
      row: s.study[key],
    }))
    .filter((t) => unlocked(t.i) && Number.isFinite(t.date))
    .sort((a, b) => a.date - b.date)
  const due = items.filter((t) => t.date <= today).length
  pop(
    '旋龟 · 静水护航',
    '<p>今日到期 ' +
      due +
      ' 题 · 后续 ' +
      (items.length - due) +
      ' 题</p>' +
      (items.length
        ? items
            .map(({ i, topic, date, row }) => {
              const wait = date - today
              return (
                '<div class="passport"><b>' +
                topic +
                ' #' +
                (i + 1) +
                '</b> · ' +
                (row.help ? '首答求助' : '首答错误') +
                '<p>' +
                (wait <= 0 ? '到期复习' : wait + ' 天后到期') +
                ' · 已通过 ' +
                (row.step ?? 0) +
                ' / 5 轮</p>' +
                btn(
                  wait <= 0 ? '正式复习' : '提前练习',
                  'showLesson(' + i + ',' + (wait > 0) + ')',
                ) +
                '</div>'
              )
            })
            .join('')
        : '<p>目前没有待复习题。短练中答错或使用提示的题目会出现在这里。</p>') +
      btn('返回图鉴', 'mountain()'),
  )
}
function invokeGuardian(n) {
  if (legendPower() <= n) return
  if (n === 1) return turtleList()
  if (n === 3) {
    const completed = lessons.findIndex(
      ([key], i) => s.study[key] && unlocked(i) && !clearItem(lessons[i]),
    )
    const i =
      completed >= 0 ? completed : lessons.findIndex(([key]) => s.study[key])
    if (i >= 0) return phoenix(i)
  }
  const p = plan()
  const i = p.due[0] ?? p.fresh[0] ?? 0
  showLesson(i, !p.due.length && !p.fresh.length)
  if (n === 0) markCue()
  if (n === 2) foxClue()
}
function phoenix(i) {
  if (legendPower() < 4 || !unlocked(i)) return
  const [key, topic, , , correct, options] = lessons[i]
  if (isReading(i)) return recallEvidence(i)
  const field = i >= firstField
  const question = field
    ? '哪一个英文词表示「' +
      lexicon[fieldPet(i)][(i - firstField) % fieldSize][1] +
      '」？'
    : transferPrompts[key][1]
  const order = [0, 1, 2, 3]
  for (let j = 3; j > 0; j--) {
    const k = Math.floor(Math.random() * (j + 1))
    ;[order[j], order[k]] = [order[k], order[j]]
  }
  pop(
    '凤凰 · 丹穴和鸣',
    '<small>' +
      topic +
      ' · 迁移练习，不计首答、不发奖</small><h2>' +
      question +
      '</h2><div class="grid">' +
      order
        .map((j) => btn(options[j], 'finishPhoenix(' + i + ',' + j + ')'))
        .join('') +
      '</div>',
  )
}
function finishPhoenix(i, j) {
  const [key, topic, q, hint, correct, options] = lessons[i]
  const sentence = i >= firstField ? q : transferPrompts[key][1]
  pop(
    '凤凰 · ' + (j === correct ? '独立迁移成功' : '再看一次搭配'),
    '<p>你的选择 · ' +
      options[j] +
      '</p><h2>' +
      sentence.replace('____', '<mark>' + options[correct] + '</mark>') +
      '</h2><p>' +
      (i >= firstField ? lessons[i][7] : topic + ' · ' + options[correct]) +
      '</p>' +
      btn('继续短练', 'studyStart()', 'cta') +
      btn('山海图鉴', 'mountain()'),
  )
}
