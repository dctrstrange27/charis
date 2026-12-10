import { useState } from 'react'
import { site } from '@charis/content'
import { Actions, Band, Button, ButtonLink, Lede } from '@charis/shared/ui'
import { smsHref } from '@charis/shared/utils'
import { useBooking, type BookingFields } from './booking-context'
import './booking.css'

const LENGTHS = ['1 hour', '1.5 hours', '2 hours']
const SPEAKERS = ['Yes, we have one', 'No speaker', 'Not sure yet']

type TextField = {
    [K in keyof BookingFields]: BookingFields[K] extends string ? K : never
}[keyof BookingFields]

export function BookingForm() {
    const { fields, setField, picked, message } = useBooking()
    const [copyNote, setCopyNote] = useState(
        `Nothing is sent from this page. Text it to ${site.contactName} at ${site.phoneDisplay}.`,
    )

    const text = (key: TextField) => ({
        value: fields[key],
        onChange: (e: { target: { value: string } }) =>
            setField(key, e.target.value),
    })

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(message)
            setCopyNote(
                `Copied! Paste it into a text or Messenger message to ${site.contactName} (${site.phoneDisplay}).`,
            )
        } catch {
            setCopyNote(
                `Copy didn't work here. Select the message above and copy it, then send it to ${site.phoneDisplay}.`,
            )
        }
    }

    return (
        <Band id="book">
            <div className="wrap two">
                <div>
                    <h2>Book us for your café</h2>
                    <Lede>
                        Fill this in and we'll write the message for you. Then
                        send it to {site.contactName} by text or copy it into
                        Messenger.
                    </Lede>
                    <form
                        className="form"
                        autoComplete="on"
                        onSubmit={(e) => e.preventDefault()}
                    >
                        <label className="f">
                            Café name
                            <input
                                type="text"
                                placeholder="e.g. Kapihan sa Kanto"
                                {...text('cafe')}
                            />
                        </label>
                        <label className="f">
                            Your name
                            <input
                                type="text"
                                placeholder="Who should we talk to?"
                                {...text('name')}
                            />
                        </label>
                        <label className="f">
                            Mobile number or FB page
                            <input
                                type="text"
                                placeholder="09xx xxx xxxx"
                                {...text('reach')}
                            />
                        </label>
                        <label className="f">
                            Preferred day and time
                            <input
                                type="text"
                                placeholder="e.g. Saturday, 4 to 6 pm"
                                {...text('when')}
                            />
                        </label>
                        <label className="f">
                            How long
                            <select {...text('length')}>
                                {LENGTHS.map((l) => (
                                    <option key={l}>{l}</option>
                                ))}
                            </select>
                        </label>
                        <label className="f">
                            Speaker we can use
                            <select {...text('speaker')}>
                                {SPEAKERS.map((s) => (
                                    <option key={s}>{s}</option>
                                ))}
                            </select>
                        </label>
                        <label className="check full">
                            <input
                                type="checkbox"
                                checked={fields.trial}
                                onChange={(e) =>
                                    setField('trial', e.target.checked)
                                }
                            />{' '}
                            We'd like to start with a short trial
                        </label>
                        <p className="chosen full">
                            {picked.length
                                ? `Songs you picked: ${picked.join(', ')}`
                                : 'No songs picked yet. Choose 2 to 4 in the song list above, or leave it to us.'}
                        </p>
                        <label className="f full">
                            Anything else? House rules, volume, parking
                            <textarea
                                rows={3}
                                placeholder="e.g. Please keep it soft after 7 pm."
                                {...text('notes')}
                            />
                        </label>
                    </form>
                </div>
                <aside className="msg" aria-label="Your message">
                    <h3>Your message</h3>
                    <pre>{message}</pre>
                    <Actions>
                        <Button variant="main" onClick={copy}>
                            Copy message
                        </Button>
                        <ButtonLink
                            variant="ghost"
                            href={smsHref(site.phone, message)}
                        >
                            Text {site.contactName}
                        </ButtonLink>
                    </Actions>
                    <small aria-live="polite">{copyNote}</small>
                </aside>
            </div>
        </Band>
    )
}
