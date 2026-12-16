// Native-size PNG export of the game's pixel star mark. No external build dependencies.
const { deflateSync, crc32 } = require('node:zlib')
const fs = require('node:fs')
const sprite = [
  '................',
  '................',
  '.......yy.gg....',
  '......ywwygg....',
  '......ywwy......',
  '.....ywwwwy.....',
  '...yywwwwwwyy...',
  '..ywwy.ww.ywwy..',
  '..yyyw.ww.wyyy..',
  '...oyyyrryyyo...',
  '....ooyyyyoo....',
  '......oyyo......',
  '......oyyo......',
  '.......oo.......',
  '................',
  '................',
]
const colors = {
  '.': '153d35',
  y: 'ffd459',
  w: 'ffe892',
  o: 'e69131',
  g: '86df80',
  r: 'c46034',
}
function u32(n) {
  const b = Buffer.alloc(4)
  b.writeUInt32BE(n)
  return b
}
function block(name, data) {
  const body = Buffer.concat([Buffer.from(name), data])
  return Buffer.concat([u32(data.length), body, u32(crc32(body))])
}
for (const size of [192, 512]) {
  const raw = Buffer.alloc(size * (size * 3 + 1))
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const color =
        colors[sprite[Math.floor((y * 16) / size)][Math.floor((x * 16) / size)]]
      raw.write(color, y * (size * 3 + 1) + 1 + x * 3, 'hex')
    }
  fs.writeFileSync(
    'assert/icons/star-' + size + '.png',
    Buffer.concat([
      Buffer.from('89504e470d0a1a0a', 'hex'),
      block(
        'IHDR',
        Buffer.concat([u32(size), u32(size), Buffer.from([8, 2, 0, 0, 0])]),
      ),
      block('IDAT', deflateSync(raw)),
      block('IEND', Buffer.alloc(0)),
    ]),
  )
}
