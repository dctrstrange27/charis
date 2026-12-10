import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { BookingProvider } from './booking-context'
import { BookingForm } from './booking-form'
import { SongList } from '../songs/song-list'
import { Cafes } from '../cafes/cafes'

const renderBooking = () =>
    render(
        <BookingProvider>
            <Cafes />
            <SongList />
            <BookingForm />
        </BookingProvider>,
    )

const song = (title: RegExp) => screen.getByRole('checkbox', { name: title })
const message = () => document.querySelector('.msg pre')?.textContent ?? ''

describe('booking a café set', () => {
    beforeEach(() => localStorage.clear())
    afterEach(cleanup)

    it('lets a café pick up to 4 songs and puts them in the message', () => {
        renderBooking()
        for (const t of [
            /Way Maker/,
            /Goodness of God/,
            /Living Hope/,
            /^Ikaw/,
        ])
            fireEvent.click(song(t))

        expect(screen.getByText('4 of 4 picked')).toBeTruthy()
        expect((song(/Cornerstone/) as HTMLInputElement).disabled).toBe(true)
        expect(message()).toContain(
            'Songs we picked: Way Maker, Goodness of God, Living Hope, Ikaw',
        )

        fireEvent.click(song(/Living Hope/))
        expect((song(/Cornerstone/) as HTMLInputElement).disabled).toBe(false)
        expect(message()).toContain(
            'Songs we picked: Way Maker, Goodness of God, Ikaw',
        )
    })

    it('writes the café details and set option into the message', () => {
        renderBooking()
        fireEvent.change(screen.getByLabelText('Café name'), {
            target: { value: 'Kapihan sa Kanto' },
        })
        fireEvent.change(screen.getByLabelText('Your name'), {
            target: { value: 'Ana' },
        })
        fireEvent.click(screen.getByRole('radio', { name: /Half and half/ }))

        expect(message()).toContain(
            'Hi Rojan! This is Ana from Kapihan sa Kanto.',
        )
        expect(message()).toContain(
            'Set: Half worship, half OPM and popular songs',
        )
        const sms =
            screen
                .getByRole('link', { name: 'Text Rojan' })
                .getAttribute('href') ?? ''
        expect(decodeURIComponent(sms)).toContain('Kapihan sa Kanto')
    })

    it('remembers the draft in this browser', () => {
        const first = renderBooking()
        fireEvent.change(screen.getByLabelText('Café name'), {
            target: { value: 'Tasa Café' },
        })
        fireEvent.click(song(/Way Maker/))
        first.unmount()

        renderBooking()
        expect(
            (screen.getByLabelText('Café name') as HTMLInputElement).value,
        ).toBe('Tasa Café')
        expect((song(/Way Maker/) as HTMLInputElement).checked).toBe(true)
    })
})
