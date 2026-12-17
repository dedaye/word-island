const $ = (id) => document.getElementById(id),
  d = $('modal'),
  ids = [0, 1, 2, 3, 4, 5, 6, 7],
  names = [
    '芽铃狐',
    '焰羽雀',
    '星潮鲸',
    '月绒兔',
    '蜜糖蜂',
    '灯塔龟',
    '蘑菇刺猬',
    '雪绒鸮',
  ],
  advanced = [
    '花冠灵狐',
    '赤霞神鸟',
    '银河巨鲸',
    '幻月灵兔',
    '金蕊蜂后',
    '远航巨龟',
    '秋林守卫',
    '霜羽夜鸮',
  ],
  zones = ['萌芽草地', '溪谷石桥', '风车山丘', '云端古堡'],
  coords = [
    [18, 76],
    [48, 59],
    [78, 36],
    [47, 17],
  ],
  words =
    'grow growth growing burn burning burner swim swimmer swimming dream dreamer dreamy create creator creative protect protection protective sweet sweetness sweeten sail sailor sailing collect collector collection snow snowy snowfall'.split(
      ' ',
    ),
  cn =
    '生长 成长（名词） 不断增加的 燃烧 灼热的 燃烧器 游泳（动词） 游泳者 游泳运动 梦想 空想家 梦幻的 创造 创造者 有创造力的 保护 保护（名词） 防护的 甜的 甜味 使变甜 航行 水手 帆船运动 收集 收藏家 收藏品 雪 被雪覆盖的 降雪量'.split(
      ' ',
    )
let s = {
    tickets: 2,
    pets: [0],
    active: 0,
    cards: [0, 1, 2],
    slots: [[0, 1, 2], [], [], []],
    hit: [],
    wrong: [],
    evo: [],
    wins: 0,
    xp: [0, 0, 0, 0],
  },
  fight,
  local = true
s.study = {}
s.hints = []
s.xp = ids.map((i) => s.xp[i] ?? 0)
s.slots = ids.map((i) => s.slots[i] ?? [])
function save() {
  persist()
  $('money').innerHTML = '✦　召唤券 × ' + s.tickets
}
const pick = (a) => a[Math.floor(Math.random() * a.length)],
  all = words.map((_, i) => i),
  family = (i) => [0, 1, 2].map((n) => 3 * (i < 4 ? i : i + 2) + n),
  nameOf = (i) => (s.evo.includes(i) ? advanced[i] : names[i]),
  img = (i) =>
    '<img class="art ' +
    (s.evo.includes(i) ? 'evo' : '') +
    '" src="' +
    assetUrl('assert/pets/p' + i + '.webp') +
    '" alt="' +
    nameOf(i) +
    '">',
  btn = (txt, action, c = '') =>
    '<button class="' + c + '" onclick="' + action + '">' + txt + '</button>',
  level = (i) => 1 + Math.floor(s.xp[i] / 3)
function pop(title, body, close = 'home()') {
  d.innerHTML =
    '<div class=panel><div class=line><b>' +
    title +
    '</b>' +
    btn('关闭', close) +
    '</div>' +
    body +
    '</div>'
  if (!d.open) d.showModal()
  d.scrollTop = 0
}
function home() {
  farmMode(false)
  fight = null
  d.close()
  save()
  let i = s.active,
    z = Math.min(s.wins, 3)
  $('app').innerHTML =
    '<small class=gold>CHAPTER  01　 /　翠风群岛</small><div class=line><h1>冒险地图</h1>' +
    btn('托业短练 · Part 5', 'studyStart(true)', 'cta') +
    '<small>已通关 ' +
    Math.min(4, s.wins) +
    ' / 4</small></div><div class=expedition>' +
    btn('阅读副本 · Part 6 / 7', 'readingMap()', 'cta') +
    btn("阅读模考 · 75 分钟", "examHub()") +
    btn('职场词库 · 500', 'atlas()') +
    btn('山海图鉴 · ' + legendPower() + '/4', 'mountain()') +
    btn('题库进度', 'libraryProgress()') +
    '</div><div class=board><div class=map><svg class=path viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M18 76 Q30 65 48 59 T78 36 Q72 17 47 17" stroke="#503a23" opacity=".6" stroke-width="1.4" fill="none" stroke-dasharray="2 1"/><path d="M18 76 Q30 65 48 59 T78 36 Q72 17 47 17" stroke="#fff3af" stroke-width=".85" fill="none" stroke-dasharray="2 1"/></svg><div class=tag>⚑　翠风群岛</div>' +
    coords
      .map(
        ([x, y], j) =>
          '<button class="pin ' +
          (z === j ? 'active' : '') +
          '" style="left:' +
          x +
          '%;top:' +
          y +
          '%" onclick="start(' +
          j +
          ')"><b>' +
          (j < s.wins ? '✓' : j === z ? '⚔' : '◆') +
          '</b><span>' +
          (j > z ? '未解锁 · ' : '') +
          zones[j] +
          '</span></button>',
      )
      .join('') +
    '</div><aside>' +
    img(i) +
    '<div class=line><strong>' +
    nameOf(i) +
    '</strong><b>Lv. ' +
    level(i) +
    '</b></div><div class=line><small>已装备单词</small><a href="#" onclick="deck();return false" style="color:#23634d">换卡 ⇄</a></div><div class=skills>' +
    s.slots[i].map((k) => '<span>' + words[k] + '</span>').join('') +
    '</div>' +
    courseLink(i) +
    btn(
      '⚔　' + (s.wins >= 4 ? '再战' : '挑战') + ' · ' + zones[z],
      'start(' + z + ')',
      'cta',
    ) +
    '</aside></div><footer><span>精灵 ' +
    s.pets.length +
    '/' +
    ids.length +
    '　 ·　单词卡 ' +
    s.cards.length +
    '/' +
    words.length +
    '　 ·　答对 ' +
    s.hit.length +
    ' 词</span>' +
    btn(dailyLabel(), 'dailyPanel()', 'cta') +
    btn('存档管理', 'backupPanel()') +
    btn('玩法说明', 'help()') +
    '</footer>'
}
d.oncancel = (e) => {
  e.preventDefault()
  home()
}
function help() {
  pop(
    '冒险指南',
    '<p>点击地图上的关卡，答对单词就能攻击。装备词额外造成 10 点伤害。答错会受伤，退出会放弃这场战斗。</p><p>每次答题都会收下这张卡。每答对 3 次，出战伙伴升 1 级。答对伙伴专属的 3 个词后，在精灵图鉴里进化，攻击力再加 8。</p><p>每场胜利获得 1 张召唤券。单词卡里可以查看错词并调整装备。' +
      (local ? '进度仅保存在当前浏览器。' : '当前无法保存，刷新会丢失进度。') +
      '</p>',
  )
}
function pool() {
  pop(
    '星光召唤 · 余 ' + s.tickets + ' 券',
    '<div class=grid>' +
      ids
        .map(
          (i) =>
            '<div>' +
            img(i) +
            nameOf(i) +
            '<br><small>' +
            courses[i][0] +
            '</small></div>',
        )
        .join('') +
      '</div><p>优先随机获得未拥有的精灵及其词族。集齐后召唤新词卡，全部集齐后为出战伙伴升一级。</p>' +
      btn(
        s.tickets ? '✦ 召唤一次 · 1 券' : '去冒险赢券',
        s.tickets ? 'draw()' : 'home()',
        'cta',
      ),
  )
}
function add(k) {
  if (!s.cards.includes(k)) s.cards.push(k)
}
function draw() {
  if (!s.tickets) return
  s.tickets--
  let i = pick(ids.filter((x) => !s.pets.includes(x))),
    k = pick(all.filter((x) => !s.cards.includes(x))),
    html
  if (i != null) {
    s.pets.push(i)
    s.slots[i] = family(i)
    family(i).forEach(add)
    html =
      img(i) +
      '<h2>✦ ' +
      nameOf(i) +
      '</h2><p>' +
      family(i)
        .map((x) => words[x] + ' · ' + cn[x])
        .join('<br>') +
      '</p>' +
      courseLink(i) +
      ' ' +
      btn('设为出战伙伴', 'choose(' + i + ')', 'cta')
  } else if (k != null) {
    add(k)
    html =
      '<h2>' + words[k] + '</h2><p>' + cn[k] + '</p>' + btn('去装备', 'deck()')
  } else {
    s.xp[s.active] += 3
    html = img(s.active) + '<h2>' + nameOf(s.active) + ' 升级了！</h2>'
  }
  home()
  pop('召唤成功', html + ' ' + btn('返回卡池', 'pool()'))
}
function choose(i) {
  s.active = i
  home()
}
function pets() {
  pop(
    '精灵图鉴 · ' + s.pets.length + '/' + ids.length + '',
    '<div class=grid>' +
      ids
        .map((i) => {
          let own = s.pets.includes(i),
            n = family(i).filter((k) => s.hit.includes(k)).length
          return (
            '<div>' +
            img(i) +
            '<b>' +
            nameOf(i) +
            '</b><p>' +
            courseLink(i) +
            '</p><p>' +
            family(i)
              .map((k) => (s.hit.includes(k) ? '✓ ' : '') + words[k])
              .join('<br>') +
            '</p>' +
            (own
              ? (s.evo.includes(i)
                  ? '已进化'
                  : n === 3
                    ? btn('进化', 'evolve(' + i + ')', 'cta')
                    : '进化 ' + n + '/3') +
                '<p>' +
                btn(i === s.active ? '出战中' : '出战', 'choose(' + i + ')') +
                '</p>'
              : btn('去召唤', 'pool()')) +
            '</div>'
          )
        })
        .join('') +
      '</div>',
  )
}
function evolve(i) {
  s.evo.push(i)
  home()
  pop(
    '词族进化',
    img(i) +
      '<h2>' +
      names[i] +
      ' → ' +
      nameOf(i) +
      '</h2><p>每次攻击伤害 +8</p>' +
      btn('出战', 'choose(' + i + ')', 'cta'),
  )
}
function deck() {
  let a = s.slots[s.active]
  pop(
    '单词卡 · ' + nameOf(s.active),
    courseLink(s.active) +
      '<p>装备 ' +
      a.length +
      '/3　满位时替换最早装备的卡</p>' +
      [...s.cards]
        .sort(
          (x, y) => Number(s.wrong.includes(y)) - Number(s.wrong.includes(x)),
        )
        .map(
          (k) =>
            '<div class="line row"><div><b>' +
            words[k] +
            '</b> ' +
            cn[k] +
            '<br><small>' +
            (s.wrong.includes(k)
              ? '待复习'
              : s.hit.includes(k)
                ? '✓ 已答对'
                : '未答对') +
            '</small></div>' +
            btn(a.includes(k) ? '卸下' : '装备', 'equip(' + k + ')') +
            '</div>',
        )
        .join(''),
  )
}
function equip(k) {
  let a = s.slots[s.active]
  if (a.includes(k)) a.splice(a.indexOf(k), 1)
  else {
    if (a.length === 3) a.shift()
    a.push(k)
  }
  home()
  deck()
}
function start(z) {
  if (z > s.wins)
    return pop(
      '尚未解锁',
      '<p>先通过「' + zones[s.wins] + '」即可抵达这里。</p>',
    )
  let i = s.active
  fight = {
    z,
    i,
    enemy: pick(ids.filter((j) => j !== i)),
    hp: 100,
    max: 90 + z * 30,
    life: 90 + z * 30,
    turn: 0,
    queue: [
      ...new Set([
        ...family(i).filter((x) => !s.hit.includes(x)),
        ...s.wrong,
        ...s.slots[i],
        ...all
          .filter((x) => !s.hit.includes(x))
          .sort(() => Math.random() - 0.5),
        ...all.sort(() => Math.random() - 0.5),
      ]),
    ],
  }
  ask()
}
function duel() {
  let f = fight
  function card(i, h, m) {
    return (
      '<div>' +
      img(i) +
      nameOf(i) +
      '<div class=bar><div style="width:' +
      (h / m) * 100 +
      '%"></div></div>' +
      h +
      ' / ' +
      m +
      '</div>'
    )
  }
  return (
    '<div class="line duel">' +
    card(f.i, f.hp, 100) +
    '<b>VS</b>' +
    card(f.enemy, f.life, f.max) +
    '</div>'
  )
}
function ask() {
  let f = fight,
    k = f.queue.shift() ?? pick(all)
  f.k = k
  f.turn++
  let options = [k]
  while (options.length < 4)
    options.push(pick(all.filter((x) => !options.includes(x))))
  let reverse = f.turn % 2 === 0
  pop(
    zones[f.z] + ' · 回合 ' + f.turn,
    duel() +
      '<p>' +
      (s.slots[f.i].includes(k)
        ? '✦ 装备词 · 伤害 +10'
        : '选择对应释义或单词') +
      '</p><h2>' +
      (reverse ? cn : words)[k] +
      '</h2><div class=grid>' +
      options
        .sort(() => Math.random() - 0.5)
        .map((x) => btn((reverse ? words : cn)[x], 'answer(' + x + ')'))
        .join('') +
      '</div>',
  )
}
function answer(x) {
  let f = fight,
    { k, i, z } = f,
    ok = x === k,
    damage =
      19 +
      level(i) +
      skillPower(i) +
      legendPower() +
      (s.slots[i].includes(k) ? 10 : 0) +
      (s.evo.includes(i) ? 8 : 0)
  add(k)
  if (ok) {
    s.xp[i]++
    f.life = Math.max(0, f.life - damage)
    if (!s.hit.includes(k)) s.hit.push(k)
    s.wrong = s.wrong.filter((a) => a !== k)
  } else {
    f.hp = Math.max(0, f.hp - 25)
    if (!s.wrong.includes(k)) s.wrong.push(k)
    f.queue.splice(2, 0, k)
  }
  let win = !f.life,
    end = win || !f.hp
  if (win) {
    s.tickets++
    s.wins = Math.max(s.wins, z + 1)
  }
  let ready = !s.evo.includes(i) && family(i).every((a) => s.hit.includes(a))
  let loot = ok ? earn() : ''
  save()
  pop(
    win ? '挑战成功 · 召唤券 +1' : end ? '挑战结束' : zones[z],
    duel() +
      '<h2>' +
      (ok ? '答对了！对手 −' + damage : '再记一次 · 我方 −25') +
      '</h2><p>' +
      words[k] +
      '　' +
      cn[k] +
      '</p>' +
      (loot ? '<p>' + loot + '</p>' : '') +
      (ready ? '<p>✦ ' + nameOf(i) + ' 已可进化</p>' : '') +
      (end
        ? btn('返回地图', 'home()') +
          ' ' +
          btn(
            ready ? '去进化' : win ? '去召唤' : '再挑战',
            ready
              ? 'home();pets()'
              : win
                ? 'home();pool()'
                : 'start(' + z + ')',
            'cta',
          )
        : btn('下一回合', 'ask()', 'cta')),
  )
}
