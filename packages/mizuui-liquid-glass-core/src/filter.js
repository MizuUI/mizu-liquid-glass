const SVG_NS = 'http://www.w3.org/2000/svg'
const XLINK_NS = 'http://www.w3.org/1999/xlink'

let defsHost = null

function getHost() {
  if (defsHost && defsHost.isConnected) return defsHost

  defsHost = document.createElementNS(SVG_NS, 'svg')
  defsHost.setAttribute('aria-hidden', 'true')
  defsHost.setAttribute('focusable', 'false')
  defsHost.dataset.liquidGlass = 'filters'
  defsHost.style.cssText =
    'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none;'
  document.body.appendChild(defsHost)

  return defsHost
}

function el(name, attrs) {
  const node = document.createElementNS(SVG_NS, name)
  for (const key in attrs) node.setAttribute(key, attrs[key])
  return node
}

/** Keeps only one colour channel, optionally discarding alpha so passes can be summed. */
function channelMatrix(channel, keepAlpha) {
  const rows = {
    r: '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0',
    g: '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0',
    b: '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0',
  }
  return `${rows[channel]}  0 0 0 ${keepAlpha ? 1 : 0} 0`
}

/**
 * Creates an SVG filter that refracts whatever is behind the element.
 * Returns a handle used by the glass controller.
 */
export function createGlassFilter(id) {
  const filter = el('filter', {
    id,
    'color-interpolation-filters': 'sRGB',
    x: '0',
    y: '0',
    width: '100%',
    height: '100%',
  })
  getHost().appendChild(filter)

  return {
    url: `url(#${id})`,

    update({ map, scale, aberration, blur }) {
      filter.replaceChildren()

      const image = el('feImage', {
        result: 'map',
        // preserveAspectRatio: 'none',
        x: '0',
        y: '0',
        width: String(map.displayWidth),
        height: String(map.displayHeight),
      })
      image.setAttribute('href', map.href)
      image.setAttributeNS(XLINK_NS, 'xlink:href', map.href)
      filter.appendChild(image)

      const displace = (scaleValue, result) =>
        el('feDisplacementMap', {
          in: 'SourceGraphic',
          in2: 'map',
          scale: String(scaleValue),
          xChannelSelector: 'R',
          yChannelSelector: 'G',
          result,
        })

      let last = 'refracted'

      if (aberration > 0) {
        const channels = [
          ['r', scale + aberration],
          ['g', scale],
          ['b', scale - aberration],
        ]

        channels.forEach(([channel, channelScale], index) => {
          filter.appendChild(displace(channelScale, `pass-${channel}`))
          filter.appendChild(
            el('feColorMatrix', {
              in: `pass-${channel}`,
              type: 'matrix',
              values: channelMatrix(channel, index === 0),
              result: `channel-${channel}`,
            }),
          )
        })

        filter.appendChild(
          el('feComposite', {
            in: 'channel-r',
            in2: 'channel-g',
            operator: 'arithmetic',
            k2: '1',
            k3: '1',
            result: 'rg',
          }),
        )
        filter.appendChild(
          el('feComposite', {
            in: 'rg',
            in2: 'channel-b',
            operator: 'arithmetic',
            k2: '1',
            k3: '1',
            result: 'refracted',
          }),
        )
      } else {
        filter.appendChild(displace(scale, 'refracted'))
      }

      if (blur > 0) {
        filter.appendChild(
          el('feGaussianBlur', { in: last, stdDeviation: String(blur), result: 'blurred' }),
        )
        last = 'blurred'
      }
    },

    destroy() {
      filter.remove()
    },
  }
}
