import Image from 'next/image'

// Trace the supplied JPEG in its native 410 x 312 coordinates. The two
// notches beside the sleeve and dupatta exclude the white background bars.
const outline = `M75.7 300 L78.9 248 Q80 228 84.3 214
  C87.6 198 94 181 106 171 Q114 164 128 156
  C131 143 132 126 134 111 L134 94
  C128 66 143 47 166 46.7 C188 46.6 202 60 203.5 79
  L205.4 100 Q206 125 189.4 141 L197 145.7
  C218 149 237 147.6 248 158.4 C260 172 274 195 287.8 214.6
  L281.6 224.2 Q290.2 237 290.3 243.6
  C290.6 250 287.8 260 290 270 Q292 279 282 285 L271.5 300 Z`

export default function Portrait() {
  return (
    <>
      <svg width="0" height="0" aria-hidden className="absolute">
        <defs>
          <clipPath id="hero-silhouette" clipPathUnits="objectBoundingBox">
            <path transform={`scale(${1 / 410} ${1 / 312})`} d={outline} />
          </clipPath>
        </defs>
      </svg>
      <div className="cutout" style={{ clipPath: 'url(#hero-silhouette)' }}>
        <Image
          src="/serin.jpeg"
          alt="Sunitha Sahaya Serin wearing a floral kurta and pink dupatta"
          priority
          width={410}
          height={312}
          className="photo"
        />
        <div className="print" aria-hidden />
      </div>
    </>
  )
}
