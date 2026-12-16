let resident = 0,
  practiceWord = -1
const plans = ['草莓田', '木料棚', '精灵小屋'],
  cost = [3, 5, 8],
  effects = [
    '每答对一题多收 1 颗草莓',
    '每答对一题多收 1 份木材',
    '喂食时额外增加 1 点经验',
  ]
function farmMode(on) {
  s.farm ??= { food: 3, wood: 2, bond: [0, 0, 0, 0], rest: [], built: [] }
  s.farm.bond = ids.map((i) => s.farm.bond[i] ?? 0)
  $('farmTab').classList.toggle('on', on)
  document.querySelector('nav button').classList.toggle('on', !on)
}
function earn() {
  const a = s.farm,
    m = 1 + Number(a.built.includes(0)),
    n = 1 + Number(a.built.includes(1))
  a.food += m
  a.wood += n
  return '草莓 +' + m + '　木材 +' + n
}
function farm(msg = '') {
  d.close()
  fight = null
  farmMode(true)
  save()
  let a = s.farm,
    i = resident,
    sleep = a.rest.includes(i)
  const point = [
    [11, 44],
    [32, 44],
    [53, 44],
    [74, 44],
    [10, 66],
    [28, 66],
    [46, 66],
    [63, 65],
  ]
  $('app').innerHTML =
    '<small class=gold>翠风群岛　/　家园</small><div class="line farmTitle"><h1>精灵农场</h1><div class=stock><span>🍓 草莓 ' +
    a.food +
    '</span><span>🪵 木材 ' +
    a.wood +
    '</span><span>入住 ' +
    s.pets.length +
    '/' +
    ids.length +
    '</span></div></div>' +
    sanctuary() +
    '<div class=board><div class=pasture>' +
    plans
      .map(
        (t, j) =>
          '<button aria-label="' +
          t +
          '" title="' +
          t +
          '" class="plot ' +
          (a.built.includes(j) ? '' : 'empty') +
          '" style="left:' +
          (25 + 23 * j) +
          '%" onclick="workshop()">' +
          (a.built.includes(j)
            ? '<img src="' + assetUrl('assert/farm/house' + j + '.png') + '">'
            : '+') +
          '</button>',
      )
      .join('') +
    s.pets
      .map(
        (j, n) =>
          '<button title="' +
          nameOf(j) +
          '" aria-label="照顾' +
          nameOf(j) +
          '" style="left:' +
          point[n][0] +
          '%;top:' +
          point[n][1] +
          '%;animation-delay:-' +
          2 * n +
          's" class="pet ' +
          (j === i ? 'focus ' : '') +
          (a.rest.includes(j) ? 'rest' : '') +
          '" onclick="visit(' +
          j +
          ')"><img src="' +
          assetUrl('assert/pets/buddy' + j + '.png') +
          '">' +
          (a.rest.includes(j) ? '<b>Zzz</b>' : '') +
          '</button>',
      )
      .join('') +
    '</div><aside class=fbox><div class="line roster">' +
    s.pets
      .map((j) =>
        btn(
          '<img alt="' +
            nameOf(j) +
            '" src="' +
            assetUrl('assert/pets/buddy' + j + '.png') +
            '">',
          'visit(' + j + ')',
          j === i ? 'chosen' : '',
        ),
      )
      .join('') +
    '</div><strong>' +
    nameOf(i) +
    '　Lv. ' +
    level(i) +
    '</strong><div>♥ 亲密度 ' +
    a.bond[i] +
    '　·　' +
    (sleep ? '午睡中' : '散步中') +
    '<div class=bar><div style="background:#db6950;width:' +
    (a.bond[i] % 5) * 20 +
    '%"></div></div><small>再喂 ' +
    (5 - (a.bond[i] % 5)) +
    ' 次可领 1 张召唤券</small></div><div class=line>' +
    btn('喂食 🍓 ×1', 'feed()') +
    btn(sleep ? '叫醒' : '午睡', 'nap()') +
    '</div><small role=status>' +
    (msg ||
      '点草地上的伙伴照顾它。答对单词可收获草莓和木材，喂食能增加经验与亲密度。') +
    '</small>' +
    btn('单词练习 · 收获物资', 'practice()', 'cta') +
    btn('建造工坊　' + a.built.length + '/3', 'workshop()') +
    '</aside></div><footer>' +
    btn('← 冒险地图', 'home()') +
    '<span>召唤到的精灵会自动入住</span>' +
    btn('召唤新伙伴', 'pool()') +
    '</footer>'
}
function visit(i) {
  resident = i
  farm()
}
function feed() {
  let a = s.farm,
    i = resident
  if (a.rest.includes(i)) return farm('伙伴睡着了，先叫醒它吧。')
  if (!a.food) return farm('草莓用完了，做一道单词练习吧。')
  let xp = 1 + Number(a.built.includes(2))
  a.food--
  a.bond[i]++
  s.xp[i] += xp
  let bonus = a.bond[i] % 5 === 0
  if (bonus) s.tickets++
  farm(
    '吃得好开心！经验 +' + xp + '，亲密度 +1' + (bonus ? '，召唤券 +1！' : ''),
  )
}
function nap() {
  let a = s.farm,
    i = resident
  if (a.rest.includes(i)) a.rest = a.rest.filter((j) => j !== i)
  else a.rest.push(i)
  farm()
}
function workshop() {
  let a = s.farm
  pop(
    '建造工坊 · 木材 ' + a.wood,
    plans
      .map(
        (t, j) =>
          '<div class=buildrow><img src="' +
          assetUrl('assert/farm/house' + j + '.png') +
          '"><div><b>' +
          t +
          '</b><br><small>' +
          effects[j] +
          '</small></div>' +
          (a.built.includes(j)
            ? '已建成'
            : a.wood >= cost[j]
              ? btn('建造 · ' + cost[j] + ' 木', 'buildPlot(' + j + ')')
              : '还差 ' + (cost[j] - a.wood) + ' 木') +
          '</div>',
      )
      .join('') +
      '<p>答对单词即可获得木材。</p>' +
      btn('返回农场', 'farm()', 'cta'),
    'farm()',
  )
}
function buildPlot(j) {
  let a = s.farm
  if (a.built.includes(j) || a.wood < cost[j]) return
  a.wood -= cost[j]
  a.built.push(j)
  farm(plans[j] + '建好了！' + effects[j] + '。')
}
function practice() {
  let candidates = [s.wrong, all.filter((k) => !s.hit.includes(k)), all].map(
    (arr) => arr.filter((k) => k !== practiceWord),
  )
  let k = (practiceWord = pick(candidates.find((arr) => arr.length))),
    opts = [k]
  while (opts.length < 4) opts.push(pick(all.filter((x) => !opts.includes(x))))
  pop(
    '农场练习 · ' + nameOf(resident),
    '<img style="width:90px;image-rendering:pixelated" src="' +
      assetUrl('assert/pets/buddy' + resident + '.png') +
      '"><h2>' +
      words[k] +
      '</h2><p>选出对应的中文意思</p><div class=grid>' +
      opts
        .sort(() => Math.random() - 0.5)
        .map((j) => btn(cn[j], 'harvest(' + j + ')'))
        .join('') +
      '</div>',
    'farm()',
  )
}
function harvest(x) {
  let k = practiceWord,
    ok = x === k
  add(k)
  if (ok) {
    if (!s.hit.includes(k)) s.hit.push(k)
    s.wrong = s.wrong.filter((j) => j !== k)
  } else if (!s.wrong.includes(k)) s.wrong.push(k)
  let reply = ok ? earn() : '已加入复习，稍后再来试试。'
  save()
  pop(
    ok ? '收获成功' : '再记一次',
    '<h2>' +
      words[k] +
      ' · ' +
      cn[k] +
      '</h2><p>' +
      reply +
      '</p>' +
      btn('返回农场', 'farm()') +
      ' ' +
      btn('继续练习', 'practice()', 'cta'),
    'farm()',
  )
}
