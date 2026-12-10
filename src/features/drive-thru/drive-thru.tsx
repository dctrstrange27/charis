import { driveThruStops, site } from '@charis/content'
import { Actions, Band, ButtonLink, Lede } from '@charis/shared/ui'
import { smsHref } from '@charis/shared/utils'
import { StallArt } from './stall-art'
import './drive-thru.css'

const MENU = [
    ['Prayer corner', 'A quiet spot to sit for a while and pray with us.'],
    [
        'Prayer requests',
        "Share a request, big or small, and we'll pray over it with you.",
    ],
    [
        'Worship busking',
        'Listen or sing along with us to acoustic worship songs.',
    ],
    [
        'Creative arts',
        'Draw, paint or make something with us. No talent needed.',
    ],
    [
        'Small tokens',
        'A little something to take home, like an artwork or some candies.',
    ],
] as const

export function DriveThru() {
    const next = driveThruStops[0]
    return (
        <Band className="dt" id="drive-thru">
            <div className="wrap">
                <div className="dt-head">
                    <h2>Prayer Drive Thru</h2>
                    <Lede>
                        It's our mini stall, where anyone can stop by, even for
                        just a minute. Sit with us in our prayer corner, leave a
                        prayer request, stay for a song or two, or make
                        something at our creative arts table. Before you go,
                        take a small token home with you.
                    </Lede>
                    <p>
                        No need to be a churchgoer, and no need to stay long.
                        Come as you are, join us and leave a little lighter.
                    </p>
                </div>
                <StallArt />
                <div className="board">
                    <h3>Today's menu</h3>
                    <p>Everything at the stall is on the house.</p>
                    <ul className="items">
                        {MENU.map(([item, detail]) => (
                            <li key={item}>
                                <b>{item}</b>
                                <small>{detail}</small>
                                <em>Free</em>
                            </li>
                        ))}
                    </ul>
                    <div className="next">
                        {next ? (
                            <>
                                <b>Next stop: {next.when}</b>
                                <br />
                                {next.where}
                                {next.time ? `, ${next.time}` : ''}
                            </>
                        ) : (
                            <>
                                <b>Next stop: to be announced.</b>
                                <br />
                                Watch this page, or text {
                                    site.contactName
                                } at {site.phoneDisplay} and we'll let you know.
                            </>
                        )}
                    </div>
                    <Actions>
                        <ButtonLink variant="main" href={smsHref(site.phone)}>
                            Ask about the next stop
                        </ButtonLink>
                        <ButtonLink variant="ghost" href="#pray">
                            Pray with us
                        </ButtonLink>
                    </Actions>
                </div>
            </div>
        </Band>
    )
}
