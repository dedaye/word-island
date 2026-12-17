// Frozen legacy indices. Append-only until the runtime also uses string IDs.
const species = 'fox bird whale rabbit bee turtle hedgehog owl'.split(' ')
const vocabulary =
  'grow growth growing burn burning burner swim swimmer swimming dream dreamer dreamy create creator creative protect protection protective sweet sweetness sweeten sail sailor sailing collect collector collection snow snowy snowfall'.split(
    ' ',
  )
const buildings = ['berry', 'shed', 'cottage']
const ensure = (ok) => {
  if (!ok) throw Error('存档格式、版本或数据不兼容')
}
function convertProfile(input, encode) {
  const legacy = input.schemaVersion === undefined
  ensure(legacy || input.schemaVersion === 2)
  const p = legacy ? input : input.profile
  const number = (n) => {
    ensure(Number.isSafeInteger(n) && n >= 0 && n < 1e9)
    return n
  }
  function mapId(v, dict) {
    let i = legacy ? number(v) : dict.indexOf(v)
    ensure(i >= 0 && i < dict.length)
    return encode ? dict[i] : i
  }
  function list(arr, dict) {
    ensure(Array.isArray(arr) && new Set(arr).size === arr.length)
    return arr.map((v) => mapId(v, dict))
  }
  function byPet(src, convert = number) {
    if (legacy) ensure(Array.isArray(src) && [4, 8].includes(src.length))
    else ensure(Object.keys(src).length === species.length)
    const values = species.map((key, i) =>
      convert(legacy ? (i < src.length ? src[i] : convert === number ? 0 : []) : src[key]),
    )
    return encode ? Object.fromEntries(species.map((k, i) => [k, values[i]])) : values
  }
  const f = legacy && !p.farm ? { food: 3, wood: 2, bond: [0, 0, 0, 0], rest: [], built: [] } : p.farm
  const hints = (p.hints ?? []).filter((k) => !p.study?.[k] || p.study[k].step !== undefined)
  ensure(
    Array.isArray(hints) && hints.every((x) => typeof x === 'string' && /^G[0-9][0-9]-[0-9]+$/.test(x)),
  )
  const out = {
    hints,
    tickets: number(p.tickets),
    wins: number(p.wins),
    active: mapId(p.active, species),
    pets: list(p.pets, species),
    cards: list(p.cards, vocabulary),
    evo: list(p.evo, species),
    hit: list(p.hit, vocabulary),
    wrong: list(p.wrong, vocabulary),
    xp: byPet(p.xp),
    slots: byPet(p.slots, (a) => list(a, vocabulary)),
    farm: {
      food: number(f.food),
      wood: number(f.wood),
      bond: byPet(f.bond),
      rest: list(f.rest, species),
      built: list(f.built, buildings),
    },
    study: {},
    papers: validatePapers(p.papers || {}),
  }
  ensure(
    out.pets.includes(out.active) && [...out.evo, ...out.farm.rest].every((x) => out.pets.includes(x)),
  )
  for (const a of Object.values(out.slots))
    ensure(a.length <= 3 && a.every((x) => out.cards.includes(x)))
  out.goal = p.goal ?? 'reading'
  ensure(['reading', 'combined'].includes(out.goal))
  for (const [key, row] of Object.entries(p.study || {})) {
    ensure(/^G\d{2}-\d+$/.test(key) && [0, 1, 2, 3].includes(row.first) && typeof row.help === 'boolean')
    out.study[key] = { first: row.first, help: row.help }
    if (row.step !== undefined) {
      const step = number(row.step),
        last = number(row.last)
      ensure(step <= gaps.length)
      if (step < gaps.length) ensure(row.due === last + gaps[step])
      Object.assign(out.study[key], { step, last, due: step < gaps.length ? row.due : undefined })
    }
  }
  return encode ? { schemaVersion: 2, profile: out } : out
}
const pack = (p) => convertProfile(p, true)
let db,
  revision = 0,
  lastSnapshot = '',
  queue = Promise.resolve(),
  blocked = false
function openIsland() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('word-island', 1)
    request.onupgradeneeded = () => request.result.createObjectStore('profiles')
    request.onsuccess = () => resolve(request.result)
    request.onerror = request.onblocked = () => reject(Error('无法打开存档'))
  })
}
function readSlot(key) {
  return new Promise((resolve, reject) => {
    const q = db.transaction('profiles').objectStore('profiles').get(key)
    q.onsuccess = () => resolve(q.result)
    q.onerror = () => reject(q.error)
  })
}
function writeSlot(snapshot, backup) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction('profiles', 'readwrite'),
      store = tx.objectStore('profiles')
    const q = store.get('current')
    let conflict = false
    q.onsuccess = () => {
      if ((q.result?.revision ?? 0) !== revision) {
        conflict = true
        tx.abort()
        return
      }
      if (backup && q.result) store.put(q.result, 'previous')
      store.put({ revision: revision + 1, snapshot }, 'current')
    }
    tx.oncomplete = () => {
      revision++
      resolve()
    }
    tx.onabort = () =>
      reject(Error(conflict ? '其他标签页已更新进度，请刷新后继续' : '写入失败，请检查可用空间'))
  })
}
function stopSave(e) {
  blocked = true
  d.close()
  document.querySelector('header').inert = true
  $('app').innerHTML =
    '<h1>进度暂未保存</h1><p id="problem"></p><button onclick="location.reload()">重新读取</button> <button onclick="rawBackup()">导出旧版原档</button> <button onclick="importBackup()">选择备份恢复</button>'
  $('problem').textContent = e.message + '。已停止写入，保留原存档。'
}
function persist(backup = false) {
  if (blocked) return queue
  let snap
  try {
    snap = JSON.stringify(pack(s))
  } catch (e) {
    stopSave(e)
    return queue
  }
  if (snap === lastSnapshot) return queue
  lastSnapshot = snap
  $('status').textContent = '保存中…'
  queue = queue
    .then(async () => {
      if (blocked) return
      await writeSlot(snap, backup)
      if (lastSnapshot === snap) $('status').textContent = '已保存到本机'
    })
    .catch(stopSave)
  return queue
}
async function boot() {
  document.querySelector('header').inert = true
  try {
    ensure(words.join(' ') === vocabulary.join(' '))
    db = await openIsland()
    const current = await readSlot('current')
    if (current) {
      revision = current.revision
      s = convertProfile(JSON.parse(current.snapshot), false)
      lastSnapshot = JSON.stringify(pack(s))
    } else {
      const raw = localStorage.getItem('isleV1')
      if (raw !== null) s = convertProfile(JSON.parse(raw), false)
    }
    document.querySelector('header').inert = false
    $('status').textContent = '已读取本机进度'
    home()
  } catch (e) {
    stopSave(e)
  }
}
function downloadProfile(raw) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([raw], { type: 'application/json' }))
  a.download = 'word-island-' + Date.now() + '.json'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 30000)
}
function rawBackup() {
  try {
    const raw = localStorage.getItem('isleV1')
    if (raw !== null) return downloadProfile(raw)
  } catch {}
  alert('当前地址没有可读取的旧版存档')
}
async function backupPanel() {
  await queue
  if (blocked) return
  const prev = await readSlot('previous')
  pop(
    '存档管理',
    '<p>仅保存在当前浏览器。换设备或清理缓存前请导出。</p>' +
      btn('导出进度', 'downloadProfile(lastSnapshot)', 'cta') +
      ' ' +
      btn('导入备份', 'importBackup()') +
      '<p>' +
      btn('导出旧版原档', 'rawBackup()') +
      '</p>' +
      (prev ? btn('恢复上次导入前的进度', 'restorePrevious()') : ''),
  )
}
async function previewRestore(raw) {
  await queue
  if (!db) throw Error('请先允许浏览器本地存储')
  const next = convertProfile(JSON.parse(raw), false)
  const snap = JSON.stringify(pack(next))
  if (!blocked && snap === lastSnapshot) {
    alert('进度相同，无需导入')
    return
  }
  const summary = (p) =>
    p.pets.length +
    ' 只伙伴，' +
    p.tickets +
    ' 张券，' +
    p.cards.length +
    ' 张卡，短练 ' +
    Object.keys(p.study || {}).length +
    ' 题'
  if (
    !confirm(
      '当前：' +
        summary(s) +
        '\n备份：' +
        summary(next) +
        '\n导入将替换当前进度，保留一次回退。继续吗？',
    )
  )
    return
  await writeSlot(snap, true)
  location.reload()
}
async function restorePrevious() {
  try {
    await previewRestore((await readSlot('previous')).snapshot)
  } catch (e) {
    alert(e.message)
  }
}
function importBackup() {
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = '.json'
  input.onchange = async () => {
    try {
      const file = input.files[0]
      ensure(file.size < 2000000)
      await previewRestore(await file.text())
    } catch (e) {
      alert('未导入，原档未变。' + e.message)
    }
  }
  input.click()
}
