// Frozen page order for Harbor 01. Keep later releases append-only.
const formFive = [
  ...Array.from({ length: 12 }, (_, i) => i),
  ...Array.from({ length: 18 }, (_, i) => firstField + i * 14),
]
const harborForm = [
  ...Array.from({ length: 6 }, (_, i) => ({
    part: 5,
    docs: [],
    indices: formFive.slice(i * 5, i * 5 + 5),
  })),
  ...[0, 1, 2, 3, 4, 5, 6, 7, 10, 11, 12, 13, 14, 15, 8, 16, 9, 17, 18].map(
    (id) => chapters[id],
  ),
]
const paperPages = (id) => (id === -1 ? harborForm : [chapters[id]])
function validatePapers(input) {
  const out = {}
  for (const [key, v] of Object.entries(input)) {
    const id = Number(key)
    ensure(String(id) === key && (id === -1 || chapters[id]?.part === 7))
    const pages = paperPages(id)
    ensure(
      Number.isInteger(v.page) &&
        !!pages[v.page] &&
        Array.isArray(v.answers) &&
        v.answers.length === pages.flatMap((p) => p.indices).length &&
        v.answers.every((a) => a === null || [0, 1, 2, 3].includes(a)),
    )
    ensure(
      Number.isSafeInteger(v.start) &&
        v.start > 0 &&
        Number.isSafeInteger(v.end) &&
        v.end >= 0,
    )
    out[key] = {
      page: v.page,
      start: v.start,
      end: v.end,
      answers: v.answers.slice(),
    }
  }
  return out
}
function groupLabel(ch) {
  const r = s.papers?.[ch.id]
  return (
    (r?.end ? '查看整组解析' : r ? '继续整组' : '整组作答') +
    ' · ' +
    ch.indices.length +
    ' 题'
  )
}
function examHub() {
  const r = s.papers?.[-1]
  pop(
    '海港卷 01 · 阅读模考',
    '<p>75 分钟 · 100 题<br>Part 5 句子填空 30 题<br>Part 6 篇章填空 16 题<br>Part 7 阅读理解 54 题</p><p>原创训练卷，复用练习题。独立计分，不发奖励，不换算官方分数。按本机时间计时，退出不停表，到时或超时重进时自动交卷。</p>' +
      btn(
        r?.end ? '查看成绩' : r ? '继续模考' : '开始计时',
        'openSet(-1)',
        'cta',
      ),
  )
}
const paperTime = 4500000
function openSet(id, reset = false) {
  s.papers ??= {}
  if (!s.papers[id] || reset) {
    s.papers[id] = {
      start: Date.now(),
      page: 0,
      end: 0,
      answers: paperPages(id)
        .flatMap((p) => p.indices)
        .fill(null),
    }
    save()
  }
  drawPaper(id)
}
function paperAccept(id) {
  const r = s.papers[id]
  if (r.end) return false
  if (id === -1 && Date.now() >= r.start + paperTime) {
    finishPaper(id, true)
    return false
  }
  return true
}
function choosePaper(id, n, a, button) {
  if (!paperAccept(id)) return
  const r = s.papers[id]
  r.answers[n] = a
  for (const b of button.parentElement.children)
    b.setAttribute('aria-pressed', String(b === button))
  $('paperCount').textContent = paperCount(r)
  save()
}
const paperCount = (r) =>
  '已答 ' +
  r.answers.filter((a) => a !== null).length +
  ' / ' +
  r.answers.length
function finishPaper(id, expired = false) {
  const r = s.papers[id]
  if (r.end) return
  const left = r.answers.filter((a) => a === null).length
  if (id !== -1 && left) {
    jumpReading('pq' + r.answers.indexOf(null))
    return
  }
  if (id === -1 && !expired && !confirm('还有 ' + left + ' 题未答，确认交卷？'))
    return
  r.end = id === -1 ? Math.min(Date.now(), r.start + paperTime) : Date.now()
  const before = s.tickets
  if (id !== -1)
    chapters[id].indices.forEach((i, k) =>
      recordAnswer(i, r.answers[k], s.hints.includes(lessons[i][0])),
    )
  r.page = 0
  save()
  drawPaper(id, 0, s.tickets - before)
}
const formatClock = (ms) =>
  [Math.floor(ms / 60000), Math.floor(ms / 1000) % 60]
    .map((x) => String(x).padStart(2, '0'))
    .join(':')
let paperTimer
function drawPaper(id, page = s.papers[id].page, rewards = 0) {
  clearInterval(paperTimer)
  const r = s.papers[id],
    exam = id === -1,
    done = !!r.end
  if (!done && !paperAccept(id)) return
  if (page !== r.page) {
    r.page = page
    save()
  }
  const pages = paperPages(id),
    ch = pages[page],
    items = pages.flatMap((c) => c.indices)
  const offset = items.indexOf(ch.indices[0]),
    num = exam ? 101 : 1
  const score = (a, b) =>
    items.slice(a, b).filter((i, k) => lessons[i][4] === r.answers[a + k])
      .length
  const result = done
    ? '<section class="passport"><b>答对 ' +
      score(0, items.length) +
      ' / ' +
      items.length +
      '</b> · ' +
      paperCount(r) +
      (exam
        ? '<p>Part 5　' +
          score(0, 30) +
          '/30　Part 6　' +
          score(30, 46) +
          '/16　Part 7　' +
          score(46, 100) +
          '/54</p>用时 ' +
          formatClock(Math.max(0, r.end - r.start)) +
          ' · 复用练习题，成绩仅供参考'
        : rewards
          ? ' · 召唤券 +' + rewards
          : '') +
      '</section>'
    : ''
  const jump = exam
    ? '<select aria-label="试卷导航" onchange="drawPaper(-1,+this.value)">' +
      pages
        .map((p, j) => {
          let start = items.indexOf(p.indices[0])
          return (
            '<option value="' +
            j +
            '" ' +
            (page === j ? 'selected' : '') +
            '>P' +
            p.part +
            ' · ' +
            (101 + start) +
            '–' +
            (100 + start + p.indices.length) +
            '</option>'
          )
        })
        .join('') +
      '</select>'
    : ''
  const body = ch.docs
    .map(
      ([title, body]) =>
        '<article class="passport" style="white-space:pre-wrap;line-height:1.65"><b>' +
        title +
        '</b><br>' +
        body +
        '</article>',
    )
    .join('')
  const questions = ch.indices
    .map((i, k) => {
      const n = offset + k,
        [, topic, prompt, , correct, opts, why, evidence] = lessons[i],
        a = r.answers[n]
      return (
        '<section class="passport" id="pq' +
        n +
        '"><b>' +
        (num + n) +
        '. ' +
        prompt +
        '</b><div class="paperOpts">' +
        opts
          .map((o, j) => {
            const label = 'ABCD'[j] + '. ' + o
            return done
              ? '<p>' +
                  (j === correct ? '✅ 正解 ' : '') +
                  (a === j ? '【你的选择】' : '') +
                  label +
                  '<br>' +
                  why[j] +
                  '</p>'
              : '<button aria-pressed="' +
                  (a === j) +
                  '" onclick="choosePaper(' +
                  id +
                  ',' +
                  n +
                  ',' +
                  j +
                  ',this)">' +
                  label +
                  '</button>'
          })
          .join('') +
        '</div>' +
        (done
          ? '<small>' +
            (a === null ? '未答 · ' : '') +
            topic +
            ' · ' +
            (evidence || '') +
            '</small>'
          : '') +
        '</section>'
      )
    })
    .join('')
  const nav =
    '<div class="docnav" style="flex-wrap:wrap"><b id="paperCount">' +
    paperCount(r) +
    '</b>' +
    (exam && !done ? '<b id="paperClock"></b>' : '') +
    jump +
    (body ? btn('原文', "jumpReading('paperDocs')") : '') +
    ch.indices
      .map((_, k) =>
        btn(num + offset + k, "jumpReading('pq" + (offset + k) + "')"),
      )
      .join('') +
    '</div>'
  const footer =
    (page ? btn('上一页', 'drawPaper(-1,' + (page - 1) + ')') : '') +
    (page < pages.length - 1
      ? btn('下一页', 'drawPaper(-1,' + (page + 1) + ')', 'cta')
      : '') +
    (done
      ? btn('重新作答', "if(confirm('覆盖上次答卷？'))openSet(" + id + ',true)')
      : btn(exam ? '交卷' : '提交整组', 'finishPaper(' + id + ')', 'cta'))
  pop(
    'Part ' +
      ch.part +
      ' · ' +
      (done ? '答卷解析' : exam ? '限时模考' : '整组作答'),
    result +
      nav +
      '<div id="paperDocs">' +
      (done
        ? ''
        : exam
          ? '退出不停表，提交前可改选。'
          : '全部选完再提交，可改选，自动保存。') +
      body +
      '</div>' +
      questions +
      footer,
    exam ? 'home()' : 'readingMap(7)',
  )
  if (exam && !done) {
    const tick = () => {
      if (!d.open || !$('paperClock')) return clearInterval(paperTimer)
      if (paperAccept(-1))
        $('paperClock').textContent = formatClock(
          Math.ceil((r.start + paperTime - Date.now()) / 1000) * 1000,
        )
    }
    paperTimer = setInterval(tick, 500)
    tick()
  }
}
