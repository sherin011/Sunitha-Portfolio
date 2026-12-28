// Original Pamban seascape. Run from the site root with node scripts/pamban.mjs.
// The print layers and ripples render here, never on the visitor's device.
import sharp from 'sharp'
import { writeFile, mkdir } from 'node:fs/promises'
const dir = 'public/coast'
await mkdir(dir, { recursive: true })
const svg = (art) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 470" width="2000" height="940">${art}</svg>`
let seed = 314159
const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
const mix = (a, b, t) => a + (b - a) * t
const lerp = (a, b, t) => a.map((c, i) => mix(c, b[i], t))
const clamp = (t) => Math.min(1, Math.max(0, t))
const smooth = (t) => t * t * (3 - 2 * t)
const field = Float32Array.from({ length: 65536 }, random)
function noise(x, y) {
  const i = Math.floor(x),
    j = Math.floor(y),
    u = smooth(x - i),
    v = smooth(y - j)
  const read = (a, b) => field[(a & 255) + 256 * (b & 255)]
  return mix(mix(read(i, j), read(i + 1, j), u), mix(read(i, j + 1), read(i + 1, j + 1), u), v)
}
const path = (d, fill) => `<path fill="${fill}" d="${d}"/>`
const line = (d, stroke, w = 1) =>
  `<path d="${d}" stroke="${stroke}" stroke-width="${w}" fill="none"/>`
const rect = (x, y, w, h, fill) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`
const dot = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`
const deck = (x) => 261 - (x - 140) * 0.081
const size = (x) => (x - 140) / 650
const foot = (x) => 264 + size(x) * 24
const steel = '#151630',
  shadow = '#0b1024',
  edge = '#756998',
  lit = '#e6a590'
function pier(x) {
  const s = size(x),
    h = foot(x) - deck(x)
  return (
    `<g transform="translate(${x} ${deck(x)}) scale(${s})">` +
    path('M-11 7H10L7 16V' + h / s + 'H-8V16Z', shadow) +
    path('M-11 7H-5L-4 16V' + h / s + 'H-8V16Z', '#574361') +
    rect(-12, 8, 23, 1.4, edge) +
    rect(-12, h / s - 9, 24, 10, steel) +
    rect(-12, h / s - 9, 23, 1, edge) +
    '</g>'
  )
}
// Paired legs, cross bracing, sheaves and the upper machinery room of each lift tower.
function tower(x) {
  const s = size(x)
  let out = `<g transform="translate(${x} ${deck(x)}) scale(${s})">`
  out += path('M-18 1L-14 -124H-8L-10 1Z M9 1L8 -124H14L17 1Z', shadow)
  for (let i = 0; i < 6; i++) {
    const y = -20 * i,
      w = 11 - i * 0.47
    out += line(`M-${w} ${y}l${w * 2} -20M${w} ${y}l-${w * 2} -20M-${w} ${y}h${w * 2}`, steel, 2.6)
    out += line(`M-15 ${y - 0.8}h30`, edge, 0.85)
  }
  for (let i of [-1, 1]) {
    out += line(`M${i * 16.8} 0L${i * 13} -123`, i === -1 ? lit : edge, 1.6)
    out += line(`M${i * 20} -3V-121M${i * 18} -3V-121`, steel, 0.9)
    out += dot(i * 11, -127, 6, steel) + dot(i * 11, -127, 4, edge) + dot(i * 11, -127, 3.5, shadow)
  }
  out +=
    rect(-20, -122, 40, 7, steel) +
    rect(-20, -122, 40, 1.2, lit) +
    rect(-8, -132, 16, 10, steel) +
    rect(-9, -133, 18, 2, edge)
  out +=
    line('M-18 -121V-128H-14M18 -121V-128H14M0 -133V-139', steel, 1.4) +
    dot(0, -139, 1.8, '#ff917b')
  out += rect(-22, -6, 44, 7, steel) + rect(-22, -6, 44, 1.1, edge)
  return out + '</g>'
}
function viaduct() {
  let art = ''
  const a = 580,
    b = 803
  let xs = [a, b]
  for (let x = a; x > 173;) {
    x -= size(x) * 82
    xs.unshift(x)
  }
  for (let x = b; x < 1100;) {
    x += size(x) * 95
    xs.push(x)
  }
  for (let i = 0; i < xs.length - 1; i++) {
    const x = xs[i],
      z = xs[i + 1],
      y = deck(x),
      v = deck(z),
      s = size(x),
      t = size(z)
    art += pier(x)
    art += path(`M${x} ${y}L${z + 0.5} ${v}v${9 * t}L${x} ${y + 9 * s}Z`, shadow)
    for (let j = 0; j < 12; j++) {
      const p = mix(x, z, j / 12)
      art += line(`M${p} ${deck(p) + size(p)}v${6 * size(p)}`, steel, 1.5 * size(p))
      art += line(`M${p} ${deck(p)}v${-3 * size(p)}`, steel, 0.65 * size(p))
    }
    art += line(`M${x} ${y - 3 * s}L${z} ${v - 3 * t}`, steel, 0.85 * t)
    art += line(`M${x} ${y}L${z} ${v}`, lit, 1 * t)
    art += line(`M${x} ${y + 3 * s}L${z} ${v + 3 * t}`, edge, 0.65 * t)
    art += line(
      `M${x} ${y}v${-19 * s}l${-5 * s} 0M${x} ${y - 15 * s}L${z} ${v - 15 * t}`,
      steel,
      1 * s,
    )
    art += dot(x, y - 4 * s, 1.35 * s, '#ffe4ac')
  }
  for (const offset of [6, 0]) {
    const ink = offset ? '#483c61' : steel
    for (let i = 0; i < 12; i++) {
      const x = mix(a, b, i / 12) + offset,
        z = mix(a, b, (i + 1) / 12) + offset
      const y = deck(x),
        v = deck(z),
        h = size(x) * 34,
        k = size(z) * 34
      art += line(
        `M${x} ${y}V${y - h}L${z} ${v - k}V${v}M${x} ${i % 2 ? y - h : y}L${z} ${i % 2 ? v : v - k}`,
        ink,
        2.9,
      )
      if (!offset) art += line(`M${x} ${y - h - 1.5}L${z} ${v - k - 1.5}`, lit, 1)
    }
  }
  return art + tower(a) + tower(b)
}
const bridge = viaduct()
// Separate current of pixels, flowing from the portrait side towards the water.
let dots = ''
for (let i = 0; i < 320; i++) {
  const x = Math.round(1000 * random()),
    y = Math.round(230 * random() ** 1.4)
  dots += `M${x} ${y}h.1`
}
let current = ''
for (let j = 0; j < 12; j++) {
  const d = `M0 ${341 + j * 6}C174 ${206 + j * 13} 256 ${500 - j * 9} 488 ${367 + j}S825 ${275 + j * 6} 1000 ${312 + j * 2}`
  current += `<path d="${d}" opacity="${(1 - j * 0.055).toFixed(2)}" stroke-dasharray="${j % 4 === 0 ? '2600' : '.3 5'}"/>`
}
await writeFile(
  `${dir}/current.svg`,
  svg(
    `<g fill="none" stroke-linecap="round" stroke="#ac85ff"><path d="${dots}" stroke-width="1.8"/>${current}</g>`,
  ),
)
const horizon = 264,
  lightX = 492
const W = 2000,
  H = 940
for (const day of [false, true]) {
  const lightY = day ? 226 : 165
  const radius = day ? 37 : 26
  const sky = Buffer.alloc(W * H * 3)
  const zenith = day ? [208, 218, 255] : [6, 5, 22],
    high = day ? [174, 179, 234] : [33, 39, 110]
  const low = day ? [255, 179, 128] : [153, 104, 230],
    glow = day ? [255, 168, 94] : [129, 134, 255]
  const glitter = day ? [240, 161, 82] : [155, 105, 255]
  for (let j = 0; j <= horizon * 2; j++) {
    let y = j / 2,
      t = y / horizon
    for (let i = 0; i < W; i++) {
      let x = i / 2,
        u = (x - lightX) / 350
      const d = Math.hypot(x - lightX, y - lightY)
      let col = lerp(zenith, high, t)
      col = lerp(col, low, Math.pow(t, 3) * (0.43 + 0.57 * Math.exp(-u * u)))
      const n =
        noise(x / 128, y / 26) +
        0.48 * noise(x / 65, y / 11) +
        0.23 * noise(x / 28, y / 6) +
        0.16 * noise(x / 13, y / 2) +
        0.09 * noise(x / 5, y / 1.5)
      const veil = clamp((n - 1.06) * 1.85) * t
      col = lerp(col, day ? [255, 238, 209] : [128, 103, 192], veil * 0.48)
      col = lerp(col, glow, 0.81 * Math.exp(-d / (day ? 146 : 100)))
      col = lerp(
        col,
        day ? [255, 237, 155] : [193, 201, 255],
        0.78 * Math.exp(-Math.abs(d - radius) / 13),
      )
      if (d < radius) {
        const face = day
          ? [255, 253, 223]
          : lerp(
              [251, 252, 255],
              [146, 165, 233],
              clamp((n - 0.64) * 0.48 + noise(x / 7, y / 7) * 0.22),
            )
        col = lerp(col, face, clamp(radius - d))
      }
      const grain = (random() - 0.5) * 6
      for (let c = 0; c < 3; c++)
        sky[(j * W + i) * 3 + c] = Math.min(255, Math.max(0, col[c] + grain))
    }
  }
  let distance = ''
  if (!day) {
    for (let i = 0; i < 225; i++) {
      const x = 120 + random() * 880,
        y = 35 + random() * 178
      if (Math.hypot(x - lightX, y - lightY) > radius + 10)
        distance += dot(x, y, 0.25 + random() ** 4 * 1.05, '#e5e6ff')
    }
  }
  for (let x = 0; x < 1000; x += 0.6) {
    const h = clamp((Math.abs(x - 510) - 140) / 240) * (noise(x / 23, 13) * 6 + random() * 3)
    distance += rect(x, 264 - h, 0.8, h + 1, day ? '#8491ad' : '#463963')
  }
  const coast = await sharp(sky, { raw: { width: W, height: H, channels: 3 } })
    .composite([{ input: Buffer.from(svg(distance + bridge)) }])
    .removeAlpha()
    .raw()
    .toBuffer()
  const water = Buffer.alloc(W * H * 3)
  const deep = day ? [62, 125, 165] : [7, 9, 33],
    shallows = day ? [155, 179, 206] : [54, 47, 143]
  for (let j = horizon * 2; j < H; j++) {
    const y = j / 2,
      t = (y - horizon) / (470 - horizon),
      z = 1 + 6 * t
    const base = lerp(shallows, deep, Math.sqrt(t))
    for (let i = 0; i < W; i++) {
      const x = i / 2,
        u = x / z,
        v = 34 * Math.log(1 + t * 11)
      const ripples =
        noise(u / 9, v * 2) -
        0.5 +
        0.54 * (noise(u / 3, v * 4) - 0.5) +
        0.22 * (noise(u, v * 8) - 0.5)
      const swell = noise(u / 25, v) - 0.5
      const lx = Math.min(W - 1, Math.max(0, Math.floor(i + z * (swell * 9 + 6 * ripples))))
      const ly = Math.max(
        0,
        Math.min(
          2 * horizon - 1,
          Math.floor(2 * (foot(x) - (y - foot(x)) * 1.12 + z * (swell * 5 + ripples * 8))),
        ),
      )
      const idx = (ly * W + lx) * 3,
        brightness = Math.exp(-Math.abs(x - lightX) / (30 + 70 * t))
      const mirror = 0.3 + 0.31 * brightness
      const sparkle =
        clamp((ripples + 0.25 * swell - 0.23) * 5) * Math.exp(-Math.abs(x - lightX) / (18 + 75 * t))
      const intensity = (ripples * 26 + swell * 15) * (1 - t) + (random() - 0.5) * 8
      for (let c = 0; c < 3; c++) {
        const reflection = coast[idx + c]
        let value = mix(base[c], reflection, mirror) + intensity
        if (reflection < 48) value *= 0.63
        water[(j * W + i) * 3 + c] = Math.max(
          0,
          Math.min(255, value + (sparkle + brightness * 0.2) * glitter[c]),
        )
      }
    }
  }
  // Keep piers solid above their individual waterlines.
  for (let i = 0; i < W; i++) {
    for (let j = 2 * horizon; j <= 2 * foot(i / 2); j++) {
      const idx = (j * W + i) * 3
      if (coast[idx] || coast[idx + 1] || coast[idx + 2]) continue
      water.copy(coast, idx, idx, idx + 3)
    }
    for (let j = Math.floor(2 * foot(i / 2)) + 1; j < H; j++) {
      const idx = (j * W + i) * 3
      water.copy(coast, idx, idx, idx + 3)
    }
  }
  const theme = day ? 'sunrise' : 'moonlight'
  for (const w of [1000, 2000]) {
    await sharp(coast, { raw: { width: W, height: H, channels: 3 } })
      .resize(w)
      .webp({ quality: 88 })
      .toFile(`${dir}/${theme}-${w}.webp`)
  }
}
