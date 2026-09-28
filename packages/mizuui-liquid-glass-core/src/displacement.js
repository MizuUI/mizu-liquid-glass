const clamp = (value, min, max) => (value < min ? min : value > max ? max : value)

/**
 * Signed distance (negative = inside) to a rounded rectangle centred on the
 * origin, plus the outward-pointing unit normal at that point.
 */
function roundedRectSDF(px, py, halfWidth, halfHeight, radius) {
  const qx = Math.abs(px) - (halfWidth - radius)
  const qy = Math.abs(py) - (halfHeight - radius)
  const mx = Math.max(qx, 0)
  const my = Math.max(qy, 0)
  const len = Math.hypot(mx, my)
  const distance = Math.min(Math.max(qx, qy), 0) + len - radius

  const sx = px < 0 ? -1 : 1
  const sy = py < 0 ? -1 : 1

  let nx
  let ny
  if (len > 0) {
    nx = (sx * mx) / len
    ny = (sy * my) / len
  } else if (qx > qy) {
    nx = sx
    ny = 0
  } else {
    nx = 0
    ny = sy
  }

  return { distance, nx, ny }
}

/**
 * Renders the refraction map consumed by `feDisplacementMap`.
 *
 * Red encodes the horizontal offset, green the vertical one, both biased around
 * 128 (= no displacement). The offset ramps up towards the edges of the rounded
 * rectangle so the backdrop is bent like it would be by a thick glass bevel.
 *
 * @returns {{ href: string, width: number, height: number }}
 */
export function createDisplacementMap({
  width,
  height,
  radius = 24,
  depth = 8,
  falloff = 2,
  resolution = 512,
}) {
  const aspectScale = Math.min(1, resolution / Math.max(width, height, 1))
  const w = Math.max(1, Math.round(width * aspectScale))
  const h = Math.max(1, Math.round(height * aspectScale))

  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h

  const ctx = canvas.getContext('2d')
  const image = ctx.createImageData(w, h)
  const data = image.data

  const halfW = w / 2
  const halfH = h / 2
  const r = clamp(radius * aspectScale, 0, Math.min(halfW, halfH))
  const edge = clamp(depth * aspectScale, 0.5, Math.min(halfW, halfH))
  const curve = Math.max(0.1, falloff)

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x + 0.5 - halfW
      const py = y + 0.5 - halfH
      const { distance, nx, ny } = roundedRectSDF(px, py, halfW, halfH, r)

      let amount = 0
      if (distance < 0) {
        const inset = -distance
        amount = Math.pow(1 - clamp(inset / edge, 0, 1), curve)
      }

      const i = (y * w + x) * 4
      data[i] = clamp(Math.round(128 + nx * amount * 127), 0, 255)
      data[i + 1] = clamp(Math.round(128 + ny * amount * 127), 0, 255)
      data[i + 2] = 128
      data[i + 3] = 255
    }
  }

  ctx.putImageData(image, 0, 0)

  return { href: canvas.toDataURL(), width: w, height: h }
}
