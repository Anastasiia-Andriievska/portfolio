// Картинка для сторіз (1080×1920): карта, її назва й передбачення. Малюється в браузері людини.
import { artOf } from '../data/arcana.js'

const W = 1080
const H = 1920
const DISPLAY = 'Philosopher, "Gowun Batang"'
const BODY = 'Montserrat, "Noto Sans KR"'
const NUMERAL = '"Montagu Slab"'

const load = (src) =>
  new Promise((done, fail) => {
    const img = new Image()
    img.onload = () => done(img)
    img.onerror = fail
    img.src = src
  })

function wrap(ctx, text, width) {
  const lines = ['']
  for (const word of text.split(' ')) {
    const next = lines.at(-1) ? `${lines.at(-1)} ${word}` : word
    if (ctx.measureText(next).width > width && lines.at(-1)) lines.push(word)
    else lines[lines.length - 1] = next
  }
  return lines
}

function star(ctx, x, y, r) {
  ctx.beginPath()
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4
    const d = i % 2 ? r * 0.2 : r
    ctx.lineTo(x + Math.sin(a) * d, y - Math.cos(a) * d)
  }
  ctx.fill()
}

export async function shareImage({ card, numeral, kicker, name, text, invite, link }) {
  const [art] = await Promise.all([
    load(artOf(card)),
    ...[`400 90px ${DISPLAY}`, `400 40px ${BODY}`, `600 40px ${BODY}`, `italic 400 40px ${BODY}`, `600 40px ${NUMERAL}`].map((f) => document.fonts.load(f, `${name}${text}${kicker}${invite}`)),
  ])
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')

  // Небо
  ctx.fillStyle = '#07050f'
  ctx.fillRect(0, 0, W, H)
  for (const [x, y, r, color] of [
    [540, 780, 900, 'rgba(123, 79, 196, 0.55)'],
    [1000, 1750, 760, 'rgba(42, 155, 176, 0.24)'],
    [60, 200, 640, 'rgba(53, 32, 106, 0.6)'],
  ]) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, color)
    g.addColorStop(1, 'rgba(7, 5, 15, 0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, W, H)
  }
  ctx.fillStyle = '#fff'
  for (let i = 1; i < 130; i++) { // зорі завжди на тих самих місцях
    const x = (i * 617.3) % W
    const y = (i * 911.7) % H
    if (x > 90 && x < W - 90 && (y < 260 || y > 1290) && y > 180 && y < 1790) continue // тут текст
    ctx.globalAlpha = 0.25 + ((i * 37) % 60) / 100
    ctx.beginPath()
    ctx.arc(x, y, 0.8 + (i % 4) * 0.5, 0, 7)
    ctx.fill()
  }
  ctx.globalAlpha = 1

  // Рамка, як на сайті
  ctx.strokeStyle = '#d9b66f'
  ctx.lineWidth = 3
  ctx.strokeRect(40, 40, W - 80, H - 80)
  ctx.fillStyle = '#d9b66f'
  for (const x of [84, W - 84]) for (const y of [84, H - 84]) star(ctx, x, y, 24)

  // Карта
  const cw = 640
  const ch = 960
  const cx = (W - cw) / 2
  const cy = 300
  const paper = ctx.createLinearGradient(cx, cy, cx + 150, cy + ch)
  paper.addColorStop(0, '#f6edd9')
  paper.addColorStop(1, '#e5d3a8')
  ctx.save()
  ctx.shadowColor = 'rgba(217, 182, 111, 0.55)'
  ctx.shadowBlur = 90
  ctx.fillStyle = paper
  ctx.beginPath()
  ctx.roundRect(cx, cy, cw, ch, 34)
  ctx.fill()
  ctx.restore()
  const pad = 20
  const aw = cw - pad * 2
  const ah = ch - pad - 120
  const s = Math.max(aw / art.width, ah / art.height)
  ctx.save()
  ctx.beginPath()
  ctx.roundRect(cx + pad, cy + pad, aw, ah, 20)
  ctx.clip()
  ctx.drawImage(art, cx + pad + (aw - art.width * s) / 2, cy + pad + (ah - art.height * s) / 2, art.width * s, art.height * s)
  ctx.restore()

  // Тексти
  const say = (string, y, font, color) => {
    ctx.font = font
    ctx.fillStyle = color
    ctx.fillText(string, W / 2, y)
  }
  ctx.textAlign = 'center'
  say(numeral, cy + ch - 72, `600 35px ${NUMERAL}`, '#3a2a18')
  say(name, cy + ch - 24, `400 50px ${DISPLAY}`, '#3a2a18')
  say(kicker, 236, `italic 400 44px ${BODY}`, '#d9b66f')
  say(name, 1384, `400 92px ${DISPLAY}`, '#f4ead6')
  ctx.font = `400 38px ${BODY}`
  const lines = wrap(ctx, text, 820)
  lines.forEach((line, i) => say(line, 1458 + i * 54, `400 38px ${BODY}`, '#cfc6e3'))
  say(invite, 1712, `400 32px ${BODY}`, '#cfc6e3')
  say(link, 1762, `600 32px ${BODY}`, '#d9b66f')

  return new Promise((done, fail) => canvas.toBlob((blob) => (blob ? done(blob) : fail(new Error('canvas'))), 'image/jpeg', 0.92))
}
