import { setOptions } from '@charis/content'
import { Actions, Band, ButtonLink, Lede, Note, Tick } from '@charis/shared/ui'
import { useBooking } from '../booking/booking-context'
import './cafes.css'

const OFFER = [
    [
        'Free, with no talent fee',
        "We're doing this as a ministry, not as a gig.",
    ],
    [
        'Acoustic guitar, cajon and vocals',
        'Unplugged, and we bring our own instruments.',
    ],
    [
        'Just a small corner',
        "If you have a speaker we can use, that's a big help, but it isn't required.",
    ],
    [
        '1 to 2 hours, any day that suits you',
        'Weekday afternoon or weekend evening: you choose.',
    ],
    ['You pick 2 to 4 songs', 'Choose from our song list below.'],
    [
        'Your house rules come first',
        "We follow your volume and schedule, and we're happy to start with a short trial.",
    ],
] as const

export function Cafes() {
    const { set, setSet } = useBooking()
    return (
        <Band id="cafes">
            <div className="wrap two">
                <div>
                    <h2>For coffee shops</h2>
                    <Lede>
                        We'd love to bring a gentle live acoustic set to your
                        café. It's free, it's unplugged, and we'll fit in around
                        you.
                    </Lede>
                    <ul className="offer">
                        {OFFER.map(([title, detail]) => (
                            <li key={title}>
                                <Tick />
                                <div>
                                    <b>{title}</b>
                                    <small>{detail}</small>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h3>Choose the feel of the set</h3>
                    <Note className="mt-2">
                        Whatever you choose, every song has clean and uplifting
                        lyrics.
                    </Note>
                    <div
                        className="feel"
                        role="radiogroup"
                        aria-label="Set option"
                    >
                        {setOptions.map((o) => (
                            <label className="opt" key={o.id}>
                                <input
                                    type="radio"
                                    name="set"
                                    value={o.id}
                                    checked={set === o.id}
                                    onChange={() => setSet(o.id)}
                                />
                                <b>{o.label}</b>
                                <small>{o.blurb}</small>
                                <span className="mix">
                                    <i style={{ width: `${o.worship}%` }} />
                                    {o.worship < 100 && (
                                        <i
                                            style={{
                                                width: `${100 - o.worship}%`,
                                            }}
                                        />
                                    )}
                                </span>
                            </label>
                        ))}
                    </div>
                    <div className="key">
                        <span>Worship</span>
                        <span>OPM, popular and feel-good</span>
                    </div>
                    <Actions>
                        <ButtonLink variant="main" href="#book">
                            Book us
                        </ButtonLink>
                        <ButtonLink
                            variant="ghost"
                            className="text-leaf"
                            href="#songs"
                        >
                            See the song list
                        </ButtonLink>
                    </Actions>
                </div>
            </div>
        </Band>
    )
}
