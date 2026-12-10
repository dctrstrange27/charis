import { useLayoutEffect, useRef, useState } from 'react'

/** Height of the café light strands, which sag between the corners of the wall. */
const sag = (x: number) => 18 + 38 * Math.sin((Math.PI * x) / 600)

function Lights() {
    return (
        <g>
            {[0, 1].map((sw) => {
                let d = ''
                for (let x = 0; x <= 600; x += 20)
                    d += `${x ? 'L' : 'M'}${sw * 600 + x} ${sag(x).toFixed(1)}`
                const bulbs: { X: number; Y: number }[] = []
                for (let x = 30; x < 600; x += 60)
                    bulbs.push({ X: sw * 600 + x, Y: sag(x) })
                return (
                    <g key={sw}>
                        <path
                            d={d}
                            fill="none"
                            stroke="#0c1f14"
                            strokeWidth="2"
                        />
                        {bulbs.map(({ X, Y }) => (
                            <g key={X}>
                                <circle
                                    cx={X}
                                    cy={Y + 10}
                                    r="16"
                                    fill="#ffd98a"
                                    opacity=".16"
                                />
                                <path
                                    d={`M${X} ${Y}v4`}
                                    stroke="#0c1f14"
                                    strokeWidth="2"
                                />
                                <circle
                                    cx={X}
                                    cy={Y + 10}
                                    r="6"
                                    fill="#ffe3a0"
                                />
                            </g>
                        ))}
                    </g>
                )
            })}
        </g>
    )
}

/** The coffee plant: seven pairs of leaves up the stem, with red cherries on every other pair. */
function Plant() {
    return (
        <g>
            {Array.from({ length: 7 }, (_, i) => {
                const y = 150 + i * 17
                const w = 1.5 - i * 0.08
                return (
                    <g key={i}>
                        <use
                            href="#leaf"
                            fill="#3f8a44"
                            transform={`translate(446 ${y}) rotate(${-160 + i * 4}) scale(${w})`}
                        />
                        <use
                            href="#leaf"
                            fill="#2f6d36"
                            transform={`translate(446 ${y + 8}) rotate(${-20 - i * 4}) scale(${w})`}
                        />
                        {i % 2 === 1 && (
                            <>
                                <circle
                                    cx="452"
                                    cy={y + 6}
                                    r="4"
                                    fill="#c42b3b"
                                />
                                <circle
                                    cx="458"
                                    cy={y + 10}
                                    r="3.5"
                                    fill="#e0566a"
                                />
                                <circle
                                    cx="440"
                                    cy={y + 12}
                                    r="3.5"
                                    fill="#c42b3b"
                                />
                            </>
                        )}
                    </g>
                )
            })}
        </g>
    )
}

const FRETS = Array.from({ length: 9 }, (_, i) => 52 + i * 12)

/** Leaves along the vine, placed by measuring the drawn path, with a seeded wobble so they look hand-placed. */
function useVineLeaves() {
    const vineRef = useRef<SVGPathElement>(null)
    const [leaves, setLeaves] = useState<string[]>([])
    useLayoutEffect(() => {
        const vine = vineRef.current
        if (!vine) return
        const len = vine.getTotalLength()
        const out: string[] = []
        for (let i = 1, s = 7; i < 16; i++) {
            s = (s * 16807) % 2147483647
            const p = vine.getPointAtLength((len * i) / 16)
            const r = (i % 2 ? -50 : 140) + (s % 40)
            const sz = 0.8 + (s % 5) / 10
            out.push(
                `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${r}) scale(${sz})`,
            )
        }
        setLeaves(out)
    }, [])
    return { vineRef, leaves }
}

/** The hero picture: a café corner at dusk with a guitar, a cajon, a coffee plant and steaming cups. */
export function HeroScene() {
    const { vineRef, leaves } = useVineLeaves()
    return (
        <div className="scene" aria-hidden="true">
            <svg viewBox="0 0 1200 400" preserveAspectRatio="xMidYMax slice">
                <defs>
                    <linearGradient id="g-wall" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#1d4a32" />
                        <stop offset="1" stopColor="#163b27" />
                    </linearGradient>
                    <linearGradient id="g-sky" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#f9d98a" />
                        <stop offset="1" stopColor="#ec9459" />
                    </linearGradient>
                    <radialGradient id="g-glow" cx=".5" cy=".5" r=".5">
                        <stop
                            offset="0"
                            stopColor="#f9d28a"
                            stopOpacity=".28"
                        />
                        <stop offset="1" stopColor="#f9d28a" stopOpacity="0" />
                    </radialGradient>
                    <linearGradient id="g-gtr" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0" stopColor="#eaa85d" />
                        <stop offset="1" stopColor="#a35d24" />
                    </linearGradient>
                    <path id="leaf" d="M0 0C5-9 17-12 26-6 18 2 8 4 0 0z" />
                </defs>
                <rect width="1200" height="320" fill="url(#g-wall)" />
                <ellipse
                    cx="230"
                    cy="170"
                    rx="460"
                    ry="280"
                    fill="url(#g-glow)"
                />
                <rect x="0" y="252" width="1200" height="68" fill="#143723" />
                <rect x="0" y="248" width="1200" height="6" fill="#26593c" />
                <rect
                    x="90"
                    y="62"
                    width="240"
                    height="200"
                    rx="6"
                    fill="#0f2619"
                />
                <rect
                    x="102"
                    y="74"
                    width="216"
                    height="176"
                    fill="url(#g-sky)"
                />
                <circle cx="270" cy="150" r="20" fill="#fbe7b0" />
                <path
                    d="M102 250v-46h36v-16h30v24h44v-36h38v44h28v-22h40v52z"
                    fill="#b8613a"
                    opacity=".55"
                />
                <rect x="206" y="74" width="8" height="176" fill="#0f2619" />
                <rect x="102" y="158" width="216" height="8" fill="#0f2619" />
                <rect
                    x="80"
                    y="258"
                    width="260"
                    height="10"
                    rx="2"
                    fill="#2f6e4b"
                />
                <rect x="0" y="320" width="1200" height="80" fill="#3a2618" />
                <path
                    d="M0 342H1200M0 366H1200M0 390H1200"
                    stroke="#2c1c11"
                    strokeWidth="2"
                />
                <path
                    d="M100 320H330L480 400H30z"
                    fill="#f3c56b"
                    opacity=".13"
                />
                <Lights />
                <path
                    ref={vineRef}
                    d="M60 322C48 260 72 200 62 150 54 100 88 50 150 44 220 38 300 52 380 40"
                    fill="none"
                    stroke="#3d7a3d"
                    strokeWidth="5"
                    strokeLinecap="round"
                />
                <g>
                    {leaves.map((t, i) => (
                        <use
                            key={i}
                            href="#leaf"
                            fill={(i + 1) % 3 ? '#4f9a4a' : '#3a7d3c'}
                            transform={t}
                        />
                    ))}
                </g>
                {/* coffee plant */}
                <ellipse
                    cx="446"
                    cy="322"
                    rx="48"
                    ry="6"
                    fill="#000"
                    opacity=".3"
                />
                <path
                    d="M446 266C444 220 452 190 446 140"
                    stroke="#5a3b22"
                    strokeWidth="5"
                    fill="none"
                />
                <Plant />
                <path d="M410 320l6-52h60l6 52z" fill="#c4683e" />
                <path d="M452 268h24l6 52h-24z" fill="#8f4628" />
                <rect
                    x="406"
                    y="262"
                    width="80"
                    height="10"
                    rx="3"
                    fill="#d97c4f"
                />
                {/* cajon */}
                <ellipse
                    cx="600"
                    cy="322"
                    rx="72"
                    ry="8"
                    fill="#000"
                    opacity=".32"
                />
                <path d="M540 232l16-12h96l-16 12z" fill="#e8b67a" />
                <rect x="540" y="232" width="96" height="88" fill="#d39a5c" />
                <path d="M636 232l16-12v88l-16 12z" fill="#a76d3a" />
                <rect x="540" y="232" width="4" height="88" fill="#f2cd98" />
                <g fill="#6b4122">
                    <circle cx="548" cy="240" r="2" />
                    <circle cx="628" cy="240" r="2" />
                    <circle cx="548" cy="312" r="2" />
                    <circle cx="628" cy="312" r="2" />
                </g>
                {/* guitar on stand */}
                <g transform="rotate(-9 760 322)">
                    <path
                        d="M736 300l-26 22M784 300l26 22M760 296v26"
                        stroke="#1b1b1b"
                        strokeWidth="5"
                        strokeLinecap="round"
                    />
                    <rect
                        x="752"
                        y="40"
                        width="16"
                        height="122"
                        fill="#4a2c18"
                    />
                    <rect
                        x="752"
                        y="40"
                        width="3"
                        height="122"
                        fill="#6e4528"
                    />
                    {FRETS.map((y) => (
                        <rect
                            key={y}
                            x="752"
                            y={y}
                            width="16"
                            height="1.5"
                            fill="#c9c3b3"
                        />
                    ))}
                    <path d="M749 40l3-34h16l3 34z" fill="#2e1c10" />
                    <g fill="#d7d2c4">
                        <circle cx="746" cy="14" r="3" />
                        <circle cx="746" cy="26" r="3" />
                        <circle cx="774" cy="14" r="3" />
                        <circle cx="774" cy="26" r="3" />
                    </g>
                    <path
                        d="M760 156c30 0 40 20 38 40-2 18-12 30-8 42 10 14 22 24 20 44-4 26-24 36-50 36s-46-10-50-36c-2-20 10-30 20-44 4-12-6-24-8-42-2-20 8-40 38-40z"
                        fill="url(#g-gtr)"
                        stroke="#f3dcb2"
                        strokeWidth="2"
                    />
                    <circle
                        cx="760"
                        cy="214"
                        r="17"
                        fill="#2a1a10"
                        stroke="#f3dcb2"
                        strokeWidth="2"
                    />
                    <path
                        d="M774 222c10 6 14 18 8 28-8-2-14-10-14-20z"
                        fill="#5a3520"
                        opacity=".7"
                    />
                    <rect
                        x="741"
                        y="268"
                        width="38"
                        height="8"
                        rx="3"
                        fill="#3b2414"
                    />
                    <path
                        d="M755 10V272M757 10V272M759 10V272M761 10V272M763 10V272M765 10V272"
                        stroke="#f4efe4"
                        strokeWidth=".7"
                        opacity=".55"
                    />
                </g>
                {/* table and cups */}
                <ellipse
                    cx="1010"
                    cy="322"
                    rx="70"
                    ry="7"
                    fill="#000"
                    opacity=".3"
                />
                <rect x="1004" y="256" width="12" height="60" fill="#4a2c1a" />
                <ellipse cx="1010" cy="318" rx="40" ry="6" fill="#2d1b10" />
                <rect
                    x="920"
                    y="246"
                    width="180"
                    height="11"
                    rx="3"
                    fill="#6b4128"
                />
                <rect
                    x="920"
                    y="246"
                    width="180"
                    height="3"
                    rx="1.5"
                    fill="#94613d"
                />
                <path
                    d="M984 224h10c8 0 8 16 0 16h-10"
                    fill="none"
                    stroke="#e4ddcd"
                    strokeWidth="5"
                />
                <rect
                    x="950"
                    y="216"
                    width="36"
                    height="30"
                    rx="5"
                    fill="#f4efe4"
                />
                <rect
                    x="974"
                    y="216"
                    width="12"
                    height="30"
                    rx="4"
                    fill="#d9d1bf"
                />
                <ellipse cx="968" cy="218" rx="16" ry="3" fill="#5a3520" />
                <ellipse cx="1050" cy="246" rx="30" ry="4" fill="#d9d1bf" />
                <path d="M1032 222h36l-4 22h-28z" fill="#c42b3b" />
                <path d="M1056 222h12l-4 22h-10z" fill="#951c2b" />
                <ellipse cx="1050" cy="222" rx="18" ry="3" fill="#5a3520" />
                <g
                    fill="none"
                    stroke="#f4efe4"
                    strokeWidth="3"
                    strokeLinecap="round"
                >
                    <path className="steam" d="M962 208c-6-8 6-12 0-22" />
                    <path className="steam b" d="M974 206c-6-8 6-12 0-22" />
                    <path className="steam c" d="M1048 214c-6-8 6-12 0-22" />
                </g>
                {/* chalk sign */}
                <path
                    d="M1120 320l14-110h50l14 110"
                    fill="none"
                    stroke="#7a5232"
                    strokeWidth="6"
                />
                <rect
                    x="1128"
                    y="218"
                    width="62"
                    height="74"
                    rx="3"
                    fill="#1a1f1c"
                    stroke="#7a5232"
                    strokeWidth="4"
                />
                <path
                    d="M1159 230v34M1148 240h22M1142 278c6-6 12 6 18 0s12 6 18 0"
                    stroke="#f4efe4"
                    strokeWidth="2.5"
                    fill="none"
                    strokeLinecap="round"
                />
            </svg>
        </div>
    )
}
