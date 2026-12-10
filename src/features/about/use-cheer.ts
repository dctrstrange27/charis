import { useCallback, useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '@charis/shared/utils'

export interface Heart {
    id: number
    /** seat index */
    i: number
}

/** A tapped friend hops in their seat and a heart floats up. Nothing moves under reduced motion. */
export function useCheer() {
    // n changes on every tap so a second tap restarts the hop
    const [hop, setHop] = useState<{ i: number; n: number } | null>(null)
    const [hearts, setHearts] = useState<Heart[]>([])
    const nextId = useRef(0)
    const timers = useRef<number[]>([])

    useEffect(() => {
        const pending = timers.current
        return () => pending.forEach(clearTimeout)
    }, [])

    const cheer = useCallback((i: number) => {
        if (prefersReducedMotion()) return
        const id = ++nextId.current
        setHop((h) => ({ i, n: (h?.n ?? 0) + 1 }))
        setHearts((hs) => [...hs, { id, i }])
        timers.current.push(
            window.setTimeout(
                () => setHearts((hs) => hs.filter((h) => h.id !== id)),
                1300,
            ),
        )
    }, [])

    const endHop = useCallback(() => setHop(null), [])

    return { hop, hearts, cheer, endHop }
}
