import {
    createContext,
    useContext,
    useEffect,
    useMemo,
    useState,
    type ReactNode,
} from 'react'
import { setOptions, site, songs } from '@charis/content'
import {
    composeBookingMessage,
    emptyDraft,
    readJson,
    writeJson,
} from '@charis/shared/utils'

/** The café's unsent draft is remembered in this browser only. */
const KEY = 'charis-booking-v1'

export type BookingFields = typeof emptyDraft

interface Saved {
    fields: BookingFields
    /** id of the chosen set option */
    set: string
    /** titles of the picked songs */
    picked: string[]
}

interface Booking extends Saved {
    setField: <K extends keyof BookingFields>(
        key: K,
        value: BookingFields[K],
    ) => void
    setSet: (id: string) => void
    togglePick: (title: string, on: boolean) => void
    message: string
}

const BookingContext = createContext<Booking | null>(null)

function load(): Saved {
    const saved = readJson<Partial<Saved>>(KEY)
    const titles = new Set(songs.map((s) => s.title))
    return {
        fields: { ...emptyDraft, ...(saved?.fields ?? {}) },
        set: setOptions.some((o) => o.id === saved?.set)
            ? (saved?.set as string)
            : setOptions[0].id,
        picked: (saved?.picked ?? [])
            .filter((t) => titles.has(t))
            .slice(0, site.maxSongs),
    }
}

/** Shares the booking draft between the set options, the song list and the booking form. */
export function BookingProvider({ children }: { children: ReactNode }) {
    const [state, setState] = useState<Saved>(load)

    useEffect(() => writeJson(KEY, state), [state])

    const value = useMemo<Booking>(() => {
        const option =
            setOptions.find((o) => o.id === state.set) ?? setOptions[0]
        return {
            ...state,
            setField: (key, v) =>
                setState((s) => ({ ...s, fields: { ...s.fields, [key]: v } })),
            setSet: (id) => setState((s) => ({ ...s, set: id })),
            togglePick: (title, on) =>
                setState((s) => ({
                    ...s,
                    picked: on
                        ? [...s.picked.filter((t) => t !== title), title].slice(
                              0,
                              site.maxSongs,
                          )
                        : s.picked.filter((t) => t !== title),
                })),
            message: composeBookingMessage(
                { ...state.fields, set: option.value, songs: state.picked },
                site.name,
                site.contactName,
            ),
        }
    }, [state])

    return (
        <BookingContext.Provider value={value}>
            {children}
        </BookingContext.Provider>
    )
}

export function useBooking(): Booking {
    const booking = useContext(BookingContext)
    if (!booking)
        throw new Error('useBooking must be used inside <BookingProvider>')
    return booking
}
