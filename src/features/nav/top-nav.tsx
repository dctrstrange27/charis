import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { site } from '@charis/content'
import { LeafMark } from '@charis/shared/ui'
import { cn } from '@charis/shared/utils'
import './nav.css'

export const NAV_LINKS = [
    ['story', 'Our story'],
    ['about', 'About us'],
    ['cafes', 'For coffee shops'],
    ['songs', 'Song list'],
    ['drive-thru', 'Prayer Drive Thru'],
    ['schedule', 'Schedule'],
    ['pray', 'Pray with us'],
    ['contact', 'Contact'],
] as const

/**
 * The links show in one row when they fit. When they don't, at any width, zoom or font size,
 * the nav turns compact and the links move into a menu.
 */
export function TopNav() {
    const navRef = useRef<HTMLElement>(null)
    const linksRef = useRef<HTMLDivElement>(null)
    const menuRef = useRef<HTMLButtonElement>(null)
    const [compact, setCompact] = useState(true)
    const [open, setOpen] = useState(false)
    const [current, setCurrent] = useState('')

    useLayoutEffect(() => {
        const nav = navRef.current
        const links = linksRef.current
        if (!nav || !links) return
        const fit = () => {
            // Measure the full row, then settle on compact or not before the browser paints.
            nav.classList.remove('compact')
            const tight =
                links.scrollWidth > links.clientWidth + 1 ||
                nav.scrollWidth > nav.clientWidth + 1
            nav.classList.toggle('compact', tight)
            setCompact(tight)
            if (!tight) setOpen(false)
        }
        fit()
        addEventListener('resize', fit)
        document.fonts?.ready.then(fit)
        return () => removeEventListener('resize', fit)
    }, [])

    useEffect(() => {
        if (!open) return
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setOpen(false)
                menuRef.current?.focus()
            }
        }
        const onClick = (e: MouseEvent) => {
            if (!navRef.current?.contains(e.target as Node)) setOpen(false)
        }
        document.addEventListener('keydown', onKey)
        document.addEventListener('click', onClick)
        return () => {
            document.removeEventListener('keydown', onKey)
            document.removeEventListener('click', onClick)
        }
    }, [open])

    // Highlight the link for the section in the middle of the screen.
    useEffect(() => {
        const navIO = new IntersectionObserver(
            (entries) =>
                entries.forEach(
                    (e) => e.isIntersecting && setCurrent(e.target.id),
                ),
            { rootMargin: '-45% 0px -50% 0px' },
        )
        NAV_LINKS.forEach(([id]) => {
            const section = document.getElementById(id)
            if (section) navIO.observe(section)
        })
        return () => navIO.disconnect()
    }, [])

    return (
        <nav
            ref={navRef}
            className={cn('top', compact && 'compact')}
            aria-label="Main"
        >
            <a className="brand" href="#home">
                <LeafMark berry />
                {site.name}
            </a>
            <div
                ref={linksRef}
                className={cn('links', open && 'open')}
                id="links"
                onClick={(e) =>
                    (e.target as HTMLElement).closest('a') && setOpen(false)
                }
            >
                {NAV_LINKS.map(([id, label]) => (
                    <a
                        key={id}
                        href={`#${id}`}
                        aria-current={current === id ? 'true' : 'false'}
                    >
                        {label}
                    </a>
                ))}
                <a className="bk" href="#book">
                    Book us for your café
                </a>
            </div>
            <a className="btn" href="#book">
                Book us
            </a>
            <button
                ref={menuRef}
                className="menu"
                type="button"
                aria-expanded={open}
                aria-controls="links"
                aria-label={open ? 'Close menu' : 'Open menu'}
                onClick={() => setOpen((o) => !o)}
            >
                <svg
                    width="22"
                    height="22"
                    viewBox="0 0 22 22"
                    aria-hidden="true"
                >
                    <g
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                    >
                        <line className="ln1" x1="3" y1="5" x2="19" y2="5" />
                        <line className="ln2" x1="3" y1="11" x2="19" y2="11" />
                        <line className="ln3" x1="3" y1="17" x2="19" y2="17" />
                    </g>
                </svg>
            </button>
        </nav>
    )
}
