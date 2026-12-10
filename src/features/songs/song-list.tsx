import { useState } from 'react'
import { site, songKinds, songs, type SongKind } from '@charis/content'
import { Band, Lede, Note, Wrap } from '@charis/shared/ui'
import { useBooking } from '../booking/booking-context'
import './songs.css'

type Filter = 'all' | SongKind

const FILTERS: [Filter, string][] = [
    ['all', 'All'],
    ...(Object.entries(songKinds) as [SongKind, string][]),
]

export function SongList() {
    const { picked, togglePick } = useBooking()
    const [filter, setFilter] = useState<Filter>('all')
    const [query, setQuery] = useState('')

    const q = query.trim().toLowerCase()
    const rows = songs
        .map((s, i) => ({ ...s, i }))
        .filter(
            (s) =>
                (filter === 'all' || s.kind === filter) &&
                (!q || `${s.title} ${s.artist}`.toLowerCase().includes(q)),
        )

    return (
        <Band className="songs" id="songs">
            <Wrap>
                <h2>Song list</h2>
                <Lede>
                    Pick 2 to 4 songs you'd love to hear. They'll go straight
                    into your booking message.
                </Lede>
                <span className="draft">
                    Draft list: edit src/content/data/songs.json before going
                    live.
                </span>
                <div className="tools">
                    {FILTERS.map(([k, label]) => (
                        <button
                            key={k}
                            className="chip"
                            type="button"
                            aria-pressed={filter === k}
                            onClick={() => setFilter(k)}
                        >
                            {label}
                        </button>
                    ))}
                    <input
                        type="search"
                        placeholder="Search songs or artists"
                        aria-label="Search songs"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                    <span className="picks" aria-live="polite">
                        {picked.length} of {site.maxSongs} picked
                    </span>
                </div>
                <ul className="list">
                    {rows.length ? (
                        rows.map((s) => {
                            const on = picked.includes(s.title)
                            const off = !on && picked.length >= site.maxSongs
                            return (
                                <li key={s.title}>
                                    <label
                                        className="song"
                                        htmlFor={`song-${s.i}`}
                                    >
                                        <input
                                            type="checkbox"
                                            id={`song-${s.i}`}
                                            checked={on}
                                            disabled={off}
                                            onChange={(e) =>
                                                togglePick(
                                                    s.title,
                                                    e.target.checked,
                                                )
                                            }
                                        />
                                        <span>
                                            {s.title}
                                            <small>{s.artist}</small>
                                        </span>
                                        <span className={`tag ${s.kind}`}>
                                            {songKinds[s.kind]}
                                        </span>
                                    </label>
                                </li>
                            )
                        })
                    ) : (
                        <li className="empty col-span-full">
                            No songs match that search. Try another word, or
                            just ask us.
                        </li>
                    )}
                </ul>
                <Note className="mt-4">
                    Don't see a song you love? Ask us. We're always learning new
                    ones.
                </Note>
            </Wrap>
        </Band>
    )
}
