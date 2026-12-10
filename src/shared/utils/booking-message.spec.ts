import { describe, expect, it } from 'vitest'
import {
    composeBookingMessage,
    emptyDraft,
    type BookingDraft,
} from './booking-message'

const draft = (over: Partial<BookingDraft> = {}): BookingDraft => ({
    ...emptyDraft,
    set: 'All worship',
    songs: [],
    ...over,
})

describe('composeBookingMessage', () => {
    it('uses placeholders for fields the café has not filled in', () => {
        const msg = composeBookingMessage(draft(), 'Charis on the Go', 'Rojan')
        expect(msg).toContain('Hi Rojan! This is (your name) from (café name).')
        expect(msg).toContain("We'd love to have Charis on the Go play")
        expect(msg).toContain('Preferred day and time: flexible')
        expect(msg).toContain("Songs we picked: we'll leave it to you")
        expect(msg).toContain('Best way to reach us: (number or FB page)')
    })

    it('lists the picked songs and trims what was typed', () => {
        const msg = composeBookingMessage(
            draft({
                cafe: '  Kapihan sa Kanto ',
                name: 'Ana',
                songs: ['Way Maker', 'Ikaw'],
            }),
            'Charis on the Go',
            'Rojan',
        )
        expect(msg).toContain('This is Ana from Kapihan sa Kanto.')
        expect(msg).toContain('Songs we picked: Way Maker, Ikaw')
    })

    it('adds the trial and notes lines only when they apply', () => {
        const withBoth = composeBookingMessage(
            draft({ trial: true, notes: 'Soft after 7 pm' }),
            'Charis on the Go',
            'Rojan',
        )
        expect(withBoth).toContain("We'd like to start with a short trial.")
        expect(withBoth).toContain('Notes: Soft after 7 pm')

        const withNeither = composeBookingMessage(
            draft({ trial: false, notes: '  ' }),
            'Charis on the Go',
            'Rojan',
        )
        expect(withNeither).not.toContain('trial')
        expect(withNeither).not.toContain('Notes:')
    })

    it('never leaves two blank lines in a row', () => {
        const msg = composeBookingMessage(
            draft({ trial: false }),
            'Charis on the Go',
            'Rojan',
        )
        expect(msg).not.toMatch(/\n\n\n/)
        expect(msg.endsWith('Salamat po, God bless!')).toBe(true)
    })
})
