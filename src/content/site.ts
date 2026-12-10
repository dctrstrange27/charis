import type { SetOption, SongKind } from './types'

export interface Site {
    name: string
    contactName: string
    /** For sms: and tel: links */
    phone: string
    phoneDisplay: string
    church: string
    churchUrl: string
    place: string
    /** File in public/, e.g. 'church-family.jpg'. Without one, the About card shows a drawing. */
    churchPhoto?: string
    /** Cafés pick 2 to 4 songs */
    maxSongs: number
}

export const site: Site = {
    name: 'Charis on the Go',
    contactName: 'Rojan',
    phone: '+639311784911',
    phoneDisplay: '0931 178 4911',
    church: 'GSM Bagong Silang Church',
    churchUrl: 'https://facebook.com/GSMBagongSilangChurch',
    place: 'Caloocan North, Philippines',
    maxSongs: 4,
}

export const songKinds: Record<SongKind, string> = {
    w: 'Worship',
    f: 'Feel-good',
    o: 'OPM',
}

export const setOptions: SetOption[] = [
    {
        id: 'all',
        label: 'All worship',
        blurb: 'A full set of worship songs.',
        value: 'All worship',
        worship: 100,
    },
    {
        id: 'mostly',
        label: 'Mostly worship',
        blurb: 'Worship, with a few feel-good acoustic songs.',
        value: 'Mostly worship, with some feel-good acoustic songs',
        worship: 75,
    },
    {
        id: 'half',
        label: 'Half and half',
        blurb: 'Half worship, half OPM and popular songs.',
        value: 'Half worship, half OPM and popular songs',
        worship: 50,
    },
]
