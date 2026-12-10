import { site } from '@charis/content'
import { Band, LeafMark, Lede } from '@charis/shared/ui'
import './pray.css'

const POINTS = [
    [
        'That we remain in Him',
        'That our hearts stay close to Jesus before, during and after every set.',
    ],
    [
        'For open doors',
        "For the cafés we're reaching out to, and for owners who'll welcome us.",
    ],
    [
        'For the people who listen',
        "That every song points someone to God's love, and that we're ready to be a friend.",
    ],
    [
        'For courage and joy',
        '“Cheer up! I have overcome the world.” For boldness when it feels hard.',
    ],
    [
        'For a gear need',
        'A battery-powered amp with a mic input, so we can be heard in busier spots. A budget one costs about ₱3,000 to ₱5,000; a dedicated busking amp starts at about ₱21,600.',
    ],
] as const

export function Pray() {
    return (
        <Band className="pray" id="pray">
            <div className="wrap two">
                <div>
                    <h2>Pray with us</h2>
                    <Lede>
                        We're new at this, and we know it isn't ours to carry
                        alone.
                    </Lede>
                    <p className="big mt-7">
                        “We can't do it on our own. The only thing we have is
                        Him.”
                    </p>
                    <p className="text-[#d4e2d6]">
                        If God puts something on your heart for us, or if you'd
                        like us to pray for you, send {site.contactName} a
                        message. Salamat po.
                    </p>
                </div>
                <ul className="points">
                    {POINTS.map(([title, detail]) => (
                        <li key={title}>
                            <LeafMark size={22} />
                            <div>
                                <b>{title}</b>
                                <small>{detail}</small>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </Band>
    )
}
