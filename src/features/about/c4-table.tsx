import {
    useLayoutEffect,
    useRef,
    useState,
    type CSSProperties,
    type KeyboardEvent,
} from 'react'
import { friends } from '@charis/content'
import { useFontsReady } from '../hooks/use-fonts-ready'
import type { Heart } from './use-cheer'

const SKIN = ['#e9c09a', '#d9a47a', '#c98d62', '#e2b48a']
const SAUCERS = ['#e0566a', '#f5f1e6', '#5a3520', '#f3c56b']
const HEART = 'M0 2c-2-4-9-3-8 2 1 4 8 8 8 8s7-4 8-8c1-5-6-6-8-2z'

interface Props {
    active: number
    hop: { i: number; n: number } | null
    hearts: Heart[]
    onPick: (i: number) => void
    onHopEnd: () => void
}

/** Measures the box so the table is drawn at its real pixel size, keeping names and heads crisp. */
function useSize() {
    const ref = useRef<HTMLDivElement>(null)
    const [size, setSize] = useState({ w: 0, h: 0 })
    useLayoutEffect(() => {
        const el = ref.current
        if (!el) return
        const ro = new ResizeObserver(() =>
            setSize({ w: el.clientWidth, h: el.clientHeight }),
        )
        ro.observe(el)
        return () => ro.disconnect()
    }, [])
    return { ref, size }
}

/** The C4 friends around their table at Dunkin', each seat a button that opens their card. */
export function C4Table({ active, hop, hearts, onPick, onHopEnd }: Props) {
    const { ref, size } = useSize()
    const svgRef = useRef<SVGSVGElement>(null)
    const fontsReady = useFontsReady()
    const [tagWidths, setTagWidths] = useState<number[] | null>(null)

    const { w, h } = size
    const S = Math.min(w, h)
    const n = friends.length
    const cx = w / 2
    const cy = h / 2
    const R = S / 2 - 46
    const hr = Math.min(27, ((Math.PI * R) / n) * 0.8)
    const tr = R - hr - 20

    // On small screens long names don't fit inside a head: give every seat a name tag instead.
    useLayoutEffect(() => {
        const labels =
            svgRef.current?.querySelectorAll<SVGTextElement>('.seat text')
        if (!labels?.length) return
        const lens = [...labels].map((t) => t.getComputedTextLength())
        setTagWidths(lens.some((l) => l > 2 * hr - 6) ? lens : null)
    }, [w, h, hr, fontsReady])

    const pick = (e: { target: EventTarget }) => {
        const seat = (e.target as Element).closest<SVGGElement>('.seat')
        if (seat) onPick(Number(seat.dataset.i))
    }
    const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            pick(e)
        }
    }

    const seats = friends.map((f, i) => {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / n
        const c = Math.cos(a)
        const s = Math.sin(a)
        const sx = cx + (R + hr * 0.7) * c
        const sy = cy + (R + hr * 0.7) * s
        return { f, i, a, x: cx + R * c, y: cy + R * s, sx, sy }
    })

    return (
        <div className="ring" ref={ref}>
            <svg
                ref={svgRef}
                role="group"
                aria-label="The C4 friends seated around a table"
                onClick={pick}
                onKeyDown={onKey}
            >
                {S > 0 && (
                    <>
                        <circle
                            cx={cx + 6}
                            cy={cy + 8}
                            r={tr}
                            fill="#000"
                            opacity=".22"
                        />
                        <circle cx={cx} cy={cy} r={tr} fill="#8a5a38" />
                        <circle cx={cx} cy={cy} r={tr - 8} fill="#a06a42" />
                        {Array.from({ length: 7 }, (_, k) => {
                            const a = (k * 2 * Math.PI) / 7 - Math.PI / 2
                            const x = cx + tr * 0.66 * Math.cos(a)
                            const y = cy + tr * 0.66 * Math.sin(a)
                            const z = Math.max(7, tr * 0.11)
                            // odd places get a coffee with steam, even ones a donut
                            return k % 2 ? (
                                <g key={k}>
                                    <circle
                                        cx={x}
                                        cy={y}
                                        r={z * 1.2}
                                        fill="#f4efe4"
                                    />
                                    <circle
                                        cx={x}
                                        cy={y}
                                        r={z * 0.85}
                                        fill="#5a3520"
                                    />
                                    <path
                                        className={
                                            ['steam', 'steam b', 'steam c'][
                                                (k - 1) / 2
                                            ]
                                        }
                                        d={`M${x} ${y - z * 1.5}c${-z * 0.5} ${-z * 0.6} ${z * 0.5} ${-z * 0.9} 0 ${-z * 1.7}`}
                                        fill="none"
                                        stroke="#f4efe4"
                                        strokeWidth="2.5"
                                        strokeLinecap="round"
                                    />
                                </g>
                            ) : (
                                <g key={k}>
                                    <circle
                                        cx={x}
                                        cy={y}
                                        r={z * 1.3}
                                        fill="#d9a35c"
                                    />
                                    <circle
                                        cx={x}
                                        cy={y}
                                        r={z * 1.05}
                                        fill={SAUCERS[k / 2]}
                                    />
                                    <circle
                                        cx={x}
                                        cy={y}
                                        r={z * 0.4}
                                        fill="#a06a42"
                                    />
                                </g>
                            )
                        })}
                        <text
                            x={cx}
                            y={cy}
                            textAnchor="middle"
                            dominantBaseline="central"
                            fontFamily="Fraunces,Georgia,serif"
                            fontWeight="700"
                            fontSize={Math.round(tr * 0.48)}
                            fill="#f5f1e6"
                        >
                            C4
                        </text>
                        {seats.map(({ f, i, a, x, y, sx, sy }) => {
                            const hopping = hop?.i === i
                            const tw = tagWidths && tagWidths[i] + 12
                            return (
                                <g
                                    key={hopping ? `${i}-${hop.n}` : i}
                                    className={[
                                        'seat',
                                        i === active && 'on',
                                        hopping && 'hop',
                                    ]
                                        .filter(Boolean)
                                        .join(' ')}
                                    data-i={i}
                                    tabIndex={0}
                                    role="button"
                                    aria-label={f.name}
                                    style={
                                        {
                                            '--d': `${(-i * 0.37).toFixed(2)}s`,
                                        } as CSSProperties
                                    }
                                    onAnimationEnd={(e) =>
                                        e.animationName === 'hop' && onHopEnd()
                                    }
                                >
                                    <ellipse
                                        cx={sx}
                                        cy={sy}
                                        rx={hr * 1.35}
                                        ry={hr * 0.8}
                                        transform={`rotate(${(a * 180) / Math.PI + 90} ${sx} ${sy})`}
                                        fill={f.shirt}
                                        stroke="#00000033"
                                    />
                                    <circle
                                        className="h"
                                        cx={x}
                                        cy={y}
                                        r={hr}
                                        fill={SKIN[i % 4]}
                                        stroke="#00000040"
                                        strokeWidth="1.5"
                                    />
                                    {tw && (
                                        <rect
                                            x={x - tw / 2}
                                            y={y - 10}
                                            width={tw}
                                            height="20"
                                            rx="10"
                                            fill="#f5f1e6"
                                            stroke="#00000040"
                                        />
                                    )}
                                    <text
                                        x={x}
                                        y={y}
                                        textAnchor="middle"
                                        dominantBaseline="central"
                                        fontFamily="Nunito Sans,sans-serif"
                                        fontWeight="800"
                                        fontSize="13"
                                        fill="#2a1a10"
                                    >
                                        {f.seat}
                                    </text>
                                </g>
                            )
                        })}
                        {hearts.map(({ id, i }) => (
                            <g
                                key={id}
                                transform={`translate(${seats[i].x} ${seats[i].y - hr - 16})`}
                            >
                                <path
                                    className="heart"
                                    d={HEART}
                                    fill="#e0566a"
                                    stroke="#fff"
                                    strokeWidth="1.2"
                                />
                            </g>
                        ))}
                    </>
                )}
            </svg>
        </div>
    )
}
