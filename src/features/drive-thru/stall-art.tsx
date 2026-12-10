/** Bushes behind the stall: [x, y, radius] */
const TREES = [
    [30, 300, 46],
    [90, 296, 36],
    [150, 306, 30],
    [360, 302, 34],
    [420, 296, 44],
    [520, 300, 40],
]

/** The Prayer Drive Thru stall: an awning, a prayer heart, cards, paints, a candy bowl, a guitar and an easel. */
export function StallArt() {
    return (
        <div className="stall" aria-hidden="true">
            <svg viewBox="0 0 560 400">
                <defs>
                    <linearGradient id="g-dt" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#fcebc4" />
                        <stop offset="1" stopColor="#f4c978" />
                    </linearGradient>
                </defs>
                <rect width="560" height="400" fill="url(#g-dt)" />
                <circle cx="478" cy="70" r="38" fill="#fff6dc" opacity=".8" />
                {TREES.map(([x, y, r], i) => (
                    <circle
                        key={x}
                        cx={x}
                        cy={y}
                        r={r}
                        fill={i % 2 ? '#a9cf94' : '#93c07f'}
                    />
                ))}
                <rect y="326" width="560" height="74" fill="#3f7a3d" />
                <rect y="326" width="560" height="6" fill="#5a9a52" />
                <ellipse
                    cx="262"
                    cy="346"
                    rx="200"
                    ry="12"
                    fill="#000"
                    opacity=".22"
                />
                <rect x="112" y="150" width="10" height="190" fill="#6b4128" />
                <rect x="398" y="150" width="10" height="190" fill="#4a2c18" />
                <path
                    d="M168 92l-4-30M352 92l4-30"
                    stroke="#4a2c18"
                    strokeWidth="4"
                />
                <rect
                    x="160"
                    y="22"
                    width="200"
                    height="56"
                    rx="10"
                    fill="#1d4a32"
                    stroke="#f3c56b"
                    strokeWidth="3"
                />
                <text
                    x="260"
                    y="46"
                    textAnchor="middle"
                    fontFamily="Fraunces,Georgia,serif"
                    fontWeight="650"
                    fontSize="19"
                    fill="#f5f1e6"
                >
                    Prayer
                </text>
                <text
                    x="260"
                    y="68"
                    textAnchor="middle"
                    fontFamily="Fraunces,Georgia,serif"
                    fontWeight="650"
                    fontSize="19"
                    fill="#f3c56b"
                >
                    Drive Thru
                </text>
                <path d="M82 124l28-32h300l28 32z" fill="#951c2b" />
                {Array.from({ length: 10 }, (_, i) => {
                    const fill = i % 2 ? '#f5f1e6' : '#c42b3b'
                    return (
                        <g key={i}>
                            <rect
                                x={90 + i * 34}
                                y="124"
                                width="34"
                                height="44"
                                fill={fill}
                            />
                            <circle
                                cx={107 + i * 34}
                                cy="168"
                                r="17"
                                fill={fill}
                            />
                        </g>
                    )
                })}
                <path
                    d="M122 187Q260 196 398 187"
                    stroke="#4a2c18"
                    strokeWidth="2"
                    fill="none"
                />
                {Array.from({ length: 9 }, (_, i) => (
                    <path
                        key={i}
                        d={`M${128 + i * 30} 187l14 13 14-13z`}
                        fill={['#f3c56b', '#2f6d36', '#c42b3b'][i % 3]}
                    />
                ))}
                <rect x="100" y="252" width="320" height="88" fill="#f5f1e6" />
                <rect x="350" y="252" width="70" height="88" fill="#ded5c2" />
                <rect
                    x="92"
                    y="242"
                    width="336"
                    height="12"
                    rx="3"
                    fill="#6b4128"
                />
                <rect x="92" y="242" width="336" height="3" fill="#94613d" />
                <path
                    d="M250 286c-8-12-28-6-22 10 4 10 22 20 22 20s18-10 22-20c6-16-14-22-22-10z"
                    fill="#c42b3b"
                />
                <rect
                    x="146"
                    y="210"
                    width="42"
                    height="32"
                    rx="7"
                    fill="#d6ecef"
                    opacity=".85"
                />
                {['#c42b3b', '#f3c56b', '#8cc47a', '#f5f1e6'].map((col, i) => (
                    <rect
                        key={col}
                        x={152 + i * 8}
                        y={204 + (i % 2) * 4}
                        width="10"
                        height="22"
                        rx="2"
                        fill={col}
                        transform={`rotate(${-10 + i * 7} ${157 + i * 8} 230)`}
                    />
                ))}
                <rect
                    x="206"
                    y="226"
                    width="54"
                    height="16"
                    rx="2"
                    fill="#fff"
                />
                <rect
                    x="210"
                    y="220"
                    width="46"
                    height="8"
                    rx="2"
                    fill="#f3e2b8"
                />
                {['#c42b3b', '#2f6d36', '#f3c56b'].map((col, i) => (
                    <g key={col}>
                        <rect
                            x={298 + i * 24}
                            y="222"
                            width="18"
                            height="20"
                            rx="3"
                            fill="#fff"
                        />
                        <rect
                            x={300 + i * 24}
                            y="228"
                            width="14"
                            height="12"
                            rx="2"
                            fill={col}
                        />
                        <path
                            d={`M${307 + i * 24} 226l${4 - i * 4} -22`}
                            stroke="#6b4128"
                            strokeWidth="3"
                            strokeLinecap="round"
                        />
                    </g>
                ))}
                {/* the candy bowl: small tokens to take home */}
                <g>
                    <circle cx="376" cy="229" r="4.5" fill="#c42b3b" />
                    <circle cx="385" cy="227" r="4.5" fill="#f3c56b" />
                    <circle cx="392" cy="230" r="4" fill="#8cc47a" />
                    <circle cx="381" cy="223" r="4" fill="#e0566a" />
                    <path
                        d="M369 231h28q0 11-14 11t-14-11z"
                        fill="#d6ecef"
                        opacity=".9"
                    />
                    <path d="M369 231h28" stroke="#fff" strokeWidth="2" />
                </g>
                <g transform="rotate(-18 64 330)">
                    <rect
                        x="58"
                        y="150"
                        width="11"
                        height="110"
                        fill="#4a2c18"
                    />
                    <path
                        d="M64 254c26 0 32 16 30 32-1 12-8 18-6 26 8 10 14 18 12 30-3 18-18 26-36 26s-33-8-36-26c-2-12 4-20 12-30 2-8-5-14-6-26-2-16 4-32 30-32z"
                        fill="#d08b43"
                        stroke="#f3dcb2"
                        strokeWidth="2"
                    />
                    <circle cx="64" cy="296" r="11" fill="#2a1a10" />
                </g>
                <path
                    d="M468 340l18-130M522 340l-18-130M494 210v130"
                    stroke="#6b4128"
                    strokeWidth="5"
                />
                <rect
                    x="448"
                    y="196"
                    width="94"
                    height="80"
                    rx="3"
                    fill="#fffdf6"
                    stroke="#6b4128"
                    strokeWidth="3"
                />
                <path
                    d="M460 258c14-30 30-30 40-8s22 0 30-22"
                    stroke="#2f6d36"
                    strokeWidth="6"
                    fill="none"
                    strokeLinecap="round"
                />
                <circle cx="476" cy="220" r="10" fill="#f3c56b" />
                <path d="M510 214l8 14h-16z" fill="#c42b3b" />
            </svg>
        </div>
    )
}
