import { useEffect, useState } from 'react'

/** Becomes true once the web fonts have loaded, so text can be measured again at its real width. */
export function useFontsReady(): boolean {
    const [ready, setReady] = useState(false)
    useEffect(() => {
        let live = true
        document.fonts?.ready.then(() => live && setReady(true))
        return () => {
            live = false
        }
    }, [])
    return ready
}
