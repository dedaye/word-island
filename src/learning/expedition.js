// Stable chapter keys preserve progress even when a new pet is summoned.
const firstField = lessons.length
const parseWord = (v) => v.match(/^([a-zé]+)(.+)$/).slice(1)
const lexicon = fieldChapters.map((source) => {
  const lines = source.split('\n')
  const extra = lines.pop().split(' ').map(parseWord)
  return lines
    .map((line) => {
      const [word, q, hint] = line.split('|')
      return [...parseWord(word), q, ...parseWord(hint)]
    })
    .concat(extra)
})
const fieldSize = 33
const fieldPet = (i) => Math.floor((i - firstField) / fieldSize)
function fieldLesson(p, j) {
  return firstField + p * fieldSize + j
}
lexicon.forEach((chapter, p) => {
  chapter.slice(0, fieldSize).forEach(([word, cn, q, cue, meaning], j) => {
    const i = fieldLesson(p, j)
    const answer = (i * 31 + Math.floor(i / 7)) % 4
    // Distractors from unrelated scenes reduce synonyms in the same question.
    const choices = [1, 3, 5].map(
      (offset, n) => lexicon[(p + offset) % 8][(i * 17 + n * 7) % 33],
    )
    choices.splice(answer, 0, chapter[j])
    lessons.push([
      'G' + (80 + p) + '-' + (j + 1),
      courses[p][0],
      q.replace('_', '____'),
      '线索词 ' + cue + ' · ' + meaning,
      answer,
      choices.map((x) => x[0]),
      choices.map(
        ([v, translation], k) =>
          '名词 · ' +
          translation +
          (k === answer
            ? '。结合 ' + cue + '（' + meaning + '）理解句意。'
            : '。此处要表达的是“' + cn + '”。'),
      ),
      '场景词 · ' + word + '（' + cn + '） · ' + cue + '（' + meaning + '）',
    ])
  })
})
function clearItem(item) {
  const row = s.study[item[0]]
  return Boolean(row && reviewDate(row, item[4]) === Infinity)
}
function chapterCount(p) {
  return lessons
    .slice(fieldLesson(p, 0), fieldLesson(p + 1, 0))
    .filter(clearItem).length
}
function skillPower(p) {
  return [3, 12, 24].filter((n) => chapterCount(p) >= n).length * 2
}
const legends = [
  ['鹿蜀', '杻阳山 · 白首虎纹，赤尾如焰', '行旅随行', 3],
  ['旋龟', '怪水 · 鸟首龟身，蛇尾盘曲', '静水护航', 12],
  ['九尾狐', '青丘山 · 九尾舒展如花', '青丘灵识', 30],
  ['凤凰', '丹穴山 · 五彩羽纹，自歌自舞', '丹穴和鸣', 60],
]
function clearedTotal() {
  return lessons.filter(clearItem).length
}
function legendPower() {
  const n = clearedTotal()
  return legends.filter((x) => n >= x[3]).length
}
function mountain() {
  const n = clearedTotal()
  pop(
    '山海图鉴 · 南山经',
    '<p>累计掌握 ' +
      n +
      ' / ' +
      lessons.length +
      ' 题。每结缘一只神兽，所有伙伴答对伤害 +1。错题完成间隔复习后计入。</p><div class="grid">' +
      legends
        .map(
          ([name, lore, skill, need], i) =>
            '<div class="beast"><div class="spirit b' +
            i +
            (n < need ? ' mist' : '') +
            '"></div><b>' +
            name +
            '</b><p>' +
            lore +
            '</p><small>' +
            skill +
            ' · ' +
            (n >= need ? '已结缘' : '还差 ' + (need - n) + ' 题') +
            '</small>' +
            '<p>' +
            guardianText[i] +
            '</p>' +
            (n >= need
              ? btn(
                  [
                    '标线索（计求助）',
                    '复习清单',
                    '辨一项（计求助）',
                    '迁移练习',
                  ][i],
                  'invokeGuardian(' + i + ')',
                  'cta',
                )
              : btn('随行试炼', 'chapter(' + i * 2 + ')')) +
            '</div>',
        )
        .join('') +
      '</div>' +
      btn('职场词库', 'atlas()', 'cta'),
  )
}
function atlas() {
  pop(
    '八岛词库 · 500 词',
    '<p>8 个职场场景，264 道词义填空。每岛掌握 3 / 12 / 24 题，专属伙伴答对伤害各增加 2 点。</p><div class="grid">' +
      courses
        .map(([label], i) =>
          btn(label + ' · ' + chapterCount(i) + '/33', 'chapter(' + i + ')'),
        )
        .join('') +
      '</div><p>' +
      btn('山海图鉴', 'mountain()') +
      '</p>',
  )
}
function chapter(p, page = 0) {
  const first = fieldLesson(p, 0),
    queueHere = plan()
  const next = [...queueHere.due, ...queueHere.fresh].find(
    (i) => i >= first && i < first + 33,
  )
  const count = chapterCount(p)
  const entries = lexicon[p],
    pages = Math.ceil(entries.length / 10)
  pop(
    nameOf(p) + ' · ' + courses[p][0],
    '<p>' +
      count +
      ' / 33 已掌握 · 答对伤害 +' +
      skillPower(p) +
      '</p><p>' +
      ['初识', '熟练', '精通']
        .map(
          (x, j) =>
            (count >= [3, 12, 24][j] ? '★' : '☆') + x + ' ' + [3, 12, 24][j],
        )
        .join(' → ') +
      '</p>' +
      (next == null
        ? '本岛暂无新题或到期题'
        : btn('开始场景练习', 'showLesson(' + next + ')', 'cta')) +
      ' ' +
      btn('返回词库', 'atlas()') +
      '<p>点击单词查看释义，前 33 个词配有练习。</p>' +
      entries
        .slice(page * 10, page * 10 + 10)
        .map(([v, translation, q], k) => {
          const j = page * 10 + k,
            i = first + j,
            row = q && s.study[lessons[i][0]]
          return (
            '<details class="passport"><summary>' +
            (row ? (clearItem(lessons[i]) ? '★ ' : '↻ ') : '') +
            v +
            '</summary><p>' +
            translation +
            '</p>' +
            (q
              ? '<p>' +
                q.replace('_', '<b>' + v + '</b>') +
                '</p>' +
                btn('自由复练', 'showLesson(' + i + ',true)')
              : '') +
            '</details>'
          )
        })
        .join('') +
      '<div class="line">' +
      (page ? btn('上一页', 'chapter(' + p + ',' + (page - 1) + ')') : '') +
      (page + 1) +
      ' / ' +
      pages +
      (page + 1 < pages
        ? btn('下一页', 'chapter(' + p + ',' + (page + 1) + ')')
        : '') +
      '</div>',
  )
}

function sanctuary() {
  const count = legendPower()
  if (!count) return ''
  return (
    '<div class="expedition">' +
    legends
      .slice(0, count)
      .map(
        ([name, , skill], i) =>
          '<button onclick="mountain()"><span class="spirit b' +
          i +
          '"></span>' +
          name +
          ' · ' +
          skill +
          '</button>',
      )
      .join('') +
    '</div>'
  )
}
