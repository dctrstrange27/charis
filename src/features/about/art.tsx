import type { CSSProperties } from 'react'

export function GuitarIcon() {
    return (
        <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
            <path
                d="M23 4l7 7-9 9"
                stroke="#f3c56b"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
            />
            <path
                d="M19 15c-3-1-6 0-7 3-1 2-3 2-5 3-4 2-4 8 0 11s9 3 11-1c1-2 1-4 3-5 3-1 4-4 3-7z"
                fill="#f5f1e6"
            />
            <circle cx="15" cy="23" r="2.5" fill="#1d4a32" />
        </svg>
    )
}

export function MicIcon() {
    return (
        <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
            <rect x="12" y="4" width="12" height="18" rx="6" fill="#f5f1e6" />
            <path
                d="M8 17c0 6 4 10 10 10s10-4 10-10M18 27v5M12 32h12"
                stroke="#f3c56b"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
            />
        </svg>
    )
}

const HEADS = ['#f3c56b', '#e8b67a', '#c9875a']
const CLOTHES = ['#c42b3b', '#8cc47a', '#f5f1e6']

/** The church with its family gathered on both sides; they sway gently. */
export function ChurchFamilyArt() {
    return (
        <svg
            viewBox="0 0 320 200"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="Illustration of a church family"
        >
            <rect width="320" height="200" fill="#1d4a32" />
            <path d="M110 120l50-40 50 40v80H110z" fill="#f5f1e6" />
            <path d="M160 80l56 44h-10l-46-36-46 36h-10z" fill="#c42b3b" />
            <path d="M157 40h6v26h-6zM150 48h20v6h-20z" fill="#f3c56b" />
            <rect
                x="150"
                y="150"
                width="20"
                height="50"
                rx="10"
                fill="#1d4a32"
            />
            {[30, 62, 94, 226, 258, 290].map((x, i) => (
                <g
                    key={x}
                    className="fam-p"
                    style={
                        { '--d': `${(-i * 0.53).toFixed(2)}s` } as CSSProperties
                    }
                >
                    <circle
                        cx={x}
                        cy={142 + (i % 2) * 6}
                        r="11"
                        fill={HEADS[i % 3]}
                    />
                    <rect
                        x={x - 15}
                        y={156 + (i % 2) * 6}
                        width="30"
                        height="50"
                        rx="14"
                        fill={CLOTHES[i % 3]}
                    />
                </g>
            ))}
        </svg>
    )
}
