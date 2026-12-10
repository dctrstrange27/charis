/** Two vine leaves; with a berry, it's the Charis on the Go mark. */
export function LeafMark({
    size = 30,
    berry = false,
}: {
    size?: number
    berry?: boolean
}) {
    return (
        <svg width={size} height={size} viewBox="0 0 30 30" aria-hidden="true">
            <path d="M15 27C15 18 9 12 3 11c1 7 6 12 12 16z" fill="#8cc47a" />
            <path d="M15 27c0-9 6-16 12-17-1 8-6 14-12 17z" fill="#5fa05a" />
            {berry && <circle cx="15" cy="8" r="4" fill="#e0566a" />}
        </svg>
    )
}

export function Tick() {
    return (
        <svg className="tick" viewBox="0 0 22 22" aria-hidden="true">
            <circle cx="11" cy="11" r="10" fill="var(--leaf)" />
            <path
                d="M6 11l3.5 3.5L16 8"
                stroke="var(--bg)"
                strokeWidth="2.5"
                fill="none"
            />
        </svg>
    )
}
