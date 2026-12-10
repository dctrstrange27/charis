/** w = worship, f = feel-good acoustic, o = OPM */
export type SongKind = 'w' | 'f' | 'o'

export interface Song {
    title: string
    artist: string
    kind: SongKind
}

export interface Friend {
    name: string
    /** Short label on the seat at the C4 table */
    seat: string
    /** Shirt colour on the drawing and the card avatar */
    shirt: string
    /** Nouns only, so the tags read in parallel */
    tags: string[]
    about: string
}

/** A café set or a Prayer Drive Thru stop, e.g. { when: 'Sat, Jan 17', where: 'Café name, area', time: '4 to 6 pm' } */
export interface Gig {
    when: string
    where: string
    time?: string
}

export interface SetOption {
    id: string
    label: string
    blurb: string
    /** What goes into the booking message */
    value: string
    /** Share of worship songs, in percent */
    worship: number
}
