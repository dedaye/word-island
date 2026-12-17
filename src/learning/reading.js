// Reuse the existing per-question history, review scheduler and backup format.
// G90/G91 are separate namespaces. Leave the 300 legacy question keys unchanged.
const readingStart = lessons.length
const byReadingIndex = new Map()
const chapters = readingUnits.map(
  ([part, code, title, docs, questions], id) => {
    const chapter = { id, part, title, docs, indices: [] }
    questions.forEach(
      ([skill, prompt, evidence, hint, answer, options, why], pos) => {
        const key = 'G' + (part + 84) + '-' + (code * 100 + pos + 1)
        const i = lessons.length
        const label =
          part === 6 ? 'Choose the best completion for ' + prompt + '.' : prompt
        lessons.push([
          key,
          'P' + part + ' · ' + skill,
          label,
          hint,
          answer,
          options.split('|'),
          why.split('|'),
          evidence,
        ])
        chapter.indices.push(i)
        byReadingIndex.set(i, { chapter, pos, evidence })
      },
    )
    return chapter
  },
)
const isReading = (i) => byReadingIndex.has(i)
const historyOf = (i) => s.study[lessons[i][0]]
const readingDue = (i) => reviewDate(historyOf(i), lessons[i][4]) <= day()
function nextInChapter(ch) {
  return ch.indices.find(readingDue) ?? ch.indices.find((i) => !historyOf(i))
}
function chapterStars(ch) {
  return ch.indices.filter((i) => clearItem(lessons[i])).length
}
function readingMap(part = 6) {
  const list = chapters.filter((c) => c.part === part)
  const finished = list.filter((ch) => ch.indices.every(historyOf)).length
  pop(
    '阅读群岛 · ' + finished + ' / ' + list.length + ' 已通关',
    '<div class="bookTabs">' +
      [6, 7]
        .map((n) =>
          btn(
            'Part ' + n + (n === 6 ? ' 篇章填空' : ' 阅读理解'),
            'readingMap(' + n + ')',
            part === n ? 'cta' : '',
          ),
        )
        .join('') +
      '</div>' +
      '<p>首次答完一关得 1 张召唤券。每题自动保存，错题和提示题进入复习。★ 表示已掌握。</p>' +
      list
        .map((ch) => {
          const done = ch.indices.filter(historyOf).length,
            due = ch.indices.filter(readingDue).length
          const kind =
            part === 6 ? '四空' : ['', '单篇', '双篇', '三篇'][ch.docs.length]
          return (
            '<section class="passport chapterCard"><img alt="" src="'+assetUrl('assert/pets/buddy'+(ch.id%8)+'.png')+'"><small>' +
            kind +
            ' · 已答 ' +
            done +
            '/' +
            ch.indices.length +
            '　★ ' +
            chapterStars(ch) +
            (due ? '　到期 ' + due : '') +
            '</small><h3>' +
            (done===ch.indices.length?'✓ ':'')+ch.title +
            '</h3>' +
            (part===7 ? btn(groupLabel(ch),'openSet('+ch.id+')','cta') : '') +
            btn(
              part===7 ? (due ? "逐题复习" : "逐题精讲") : due
                ? '回顾到期题'
                : done === ch.indices.length
                  ? '通关小结'
                  : done
                    ? '继续副本'
                    : '进入副本',
              'enterReading(' + ch.id + ')',
            ) +
            '</section>'
          )
        })
        .join('') +
      btn('题库进度', 'libraryProgress()'),
  )
}
function enterReading(id) {
  const ch = chapters[id],
    next = nextInChapter(ch)
  if (next === undefined) return readingSummary(id)
  showLesson(next)
}
const crossEvidence = {
  'G91-501': ['Maple — 20 people'],
  'G91-503': ['both the morning and afternoon'],
  'G91-504': [
    'Maple — 20 people — $140',
    'additional $25',
    '10% off',
    'one projector',
  ],
  'G91-602': ['March 10', 'Delivery requested: March 11'],
  'G91-604': [
    '12 adjustable desk lamps at $30 each',
    '6 blue chairs at $80 each',
    'Two of the blue chairs',
    'wait for the other two',
  ],
}
function jumpReading(id) {
  const target = d.querySelector('#' + id)
  const header = d.querySelector('.panel > .line')
  d.scrollTop +=
    target.getBoundingClientRect().top -
    d.getBoundingClientRect().top -
    header.offsetHeight -
    d.querySelector('.docnav').offsetHeight -
    20
}
function docNav(ch) {
  return (
    '<div class="docnav">' +
    ch.docs
      .map((_, n) => btn('材料 ' + (n + 1), "jumpReading('doc" + n + "')"))
      .join('') +
    btn('看问题', "jumpReading('readingQuestion')") +
    '</div>'
  )
}
function renderDocs(i, mode = 'question') {
  const { chapter: ch, pos, evidence } = byReadingIndex.get(i)
  return (
    '<div class="readingDocs">' +
    ch.docs
      .map(([label, body], n) => {
        let text = body
        if (mode === 'evidence') {
          for (const phrase of [
            evidence,
            ...(crossEvidence[lessons[i][0]] || []),
          ])
            text = text.replace(
              phrase,
              '<mark class="evidence">' + phrase + '</mark>',
            )
        }
        if (ch.part === 6)
          text = text.replace(/\[(\d)\]/g, (token, k) => {
            const idx = ch.indices[Number(k) - 1]
            if (idx === i)
              return (
                '<mark class="blank">' +
                token +
                (mode === 'evidence'
                  ? ' ' + lessons[i][5][lessons[i][4]]
                  : ' ____') +
                '</mark>'
              )
            if (historyOf(idx) && !manual)
              return '<b>' + lessons[idx][5][lessons[idx][4]] + '</b>'
            return token
          })
        return (
          '<article lang="en" id="doc' +
          n +
          '"><b>' +
          label +
          '</b><p>' +
          text +
          '</p></article>'
        )
      })
      .join('') +
    '</div>'
  )
}
function readingTitle(i) {
  const { chapter: ch, pos } = byReadingIndex.get(i)
  return (
    'Part ' +
    ch.part +
    ' · ' +
    ch.title +
    ' · ' +
    (pos + 1) +
    '/' +
    ch.indices.length
  )
}
function showReading(i) {
  const [key, topic, q, hint, , options] = lessons[i]
  const ch = byReadingIndex.get(i).chapter
  pop(
    readingTitle(i),
    '<small>' +
      (manual
        ? '自由复练 · 不改变进度'
        : historyOf(i)
          ? '到期复习'
          : '原创训练 · 求助后不计独立正确') +
      '</small>' +
      docNav(ch) +
      renderDocs(i) +
      '<h2 id="readingQuestion" lang="en">' +
      q +
      '</h2><div class="grid readingChoices">' +
      options
        .map((x, j) => btn('ABCD'[j] + '. ' + x, 'gradeLesson(' + j + ')'))
        .join('') +
      '</div><p id="clue">' +
      (assisted ? hint : btn('向精灵求助', 'giveHint()')) +
      '</p>' +
      guideActions() +
      btn('返回副本', 'readingMap(' + ch.part + ')'),
  )
  d.querySelector('.panel > .line').after(d.querySelector('.docnav'))
}
function showEvidence(i) {
  const { evidence } = byReadingIndex.get(i)
  for (const el of d.querySelectorAll('.readingDocs article p')) {
    if (!el.textContent.includes(evidence)) continue
    if (!el.querySelector('.evidence'))
      el.innerHTML = el.innerHTML.replace(
        evidence,
        '<mark class="evidence">' + evidence + '</mark>',
      )
    el.querySelector('.evidence')?.scrollIntoView({ block: 'center' })
    break
  }
  $('clue').textContent = lessons[i][3]
}
function readingResult(i, n, msg) {
  const { chapter: ch } = byReadingIndex.get(i)
  const [, topic, q, , right, options, why] = lessons[i]
  const next = nextInChapter(ch)
  const advance = !manual && next !== undefined
  pop(
    (n === right ? '答对了' : '再看原文') + ' · ' + topic,
    '<p>' +
      msg +
      '</p><h3 lang="en">' +
      q +
      '</h3><p><b>正确选项 ' +
      'ABCD'[right] +
      ' · ' +
      options[right] +
      '</b></p>' +
      renderDocs(i, 'evidence') +
      options
        .map(
          (x, j) =>
            '<div class="row readingWhy"><b>' +
            (j === n ? '你选了 ' : '') +
            (j === right ? '✓ ' : '') +
            'ABCD'[j] +
            '. ' +
            x +
            '</b><br>' +
            why[j] +
            '</div>',
        )
        .join('') +
      btn(
        advance ? '下一题' : '副本小结',
        advance
          ? 'enterReading(' + ch.id + ')'
          : 'readingSummary(' + ch.id + ')',
        'cta',
      ) +
      (legendPower() >= 4 ? btn('凤凰 · 证据回想', 'phoenix(' + i + ')') : '') +
      btn('返回副本', 'readingMap(' + ch.part + ')'),
  )
}
function readingSummary(id) {
  const ch = chapters[id]
  const done = ch.indices.filter(historyOf)
  const independent = done.filter(
    (i) => !historyOf(i).help && historyOf(i).first === lessons[i][4],
  ).length
  pop(
    ch.title + ' · 小结',
    '<h2>首答独立正确 ' +
      independent +
      ' / ' +
      done.length +
      '</h2><p>已答 ' +
      done.length +
      '/' +
      ch.indices.length +
      ' · 已掌握 ' +
      chapterStars(ch) +
      ' 题</p>' +
      ch.indices
        .map((i, j) => {
          const row = historyOf(i)
          const due = readingDue(i)
          const status = !row
            ? '未作答'
            : clearItem(lessons[i])
              ? '★ 已掌握'
              : due
                ? '今日到期'
                : row.due - day() + ' 天后复习'
          return (
            '<section class="passport">' +
            (j + 1) +
            ' · ' +
            lessons[i][1] +
            ' · ' +
            status +
            (row && row.help ? ' · 首答求助' : '') +
            btn(
              !row ? '开始' : due ? '正式复习' : '自由复练',
              'showLesson(' + i + ',' + Boolean(row && !due) + ')',
            ) +
            '</section>'
          )
        })
        .join('') +
      btn('返回副本', 'readingMap(' + ch.part + ')', 'cta'),
  )
}
function recallEvidence(i) {
  const { chapter: ch, evidence } = byReadingIndex.get(i)
  pop(
    '凤凰 · 证据回想',
    '<p>不看选项，试着从材料中找出依据。此次回想不计分。</p><h3>' +
      lessons[i][2] +
      '</h3>' +
      renderDocs(i) +
      '<details class="passport"><summary>核对依据</summary><p>' +
      evidence +
      '</p>' +
      lessons[i][6][lessons[i][4]] +
      '</details>' +
      btn('回到本关', 'enterReading(' + ch.id + ')', 'cta') +
      btn('副本小结', 'readingSummary(' + ch.id + ')'),
  )
}
