import { site } from '@charis/content'
import { Band, Lede } from '@charis/shared/ui'
import './story.css'

const VERSES = [
    ['Remain in me, and I in you.', 'John 15:4'],
    ['But I have called you friends.', 'John 15:15'],
    [
        'In the world you have trouble; but cheer up! I have overcome the world.',
        'John 16:33',
    ],
    [
        'Ask, and you will receive, that your joy may be made full.',
        'John 16:24',
    ],
    [
        'My grace is sufficient for you, for my power is made perfect in weakness.',
        '2 Corinthians 12:9',
    ],
] as const

export function Story() {
    return (
        <Band id="story">
            <div className="wrap two">
                <div className="story">
                    <h2>Our story</h2>
                    <Lede>
                        It started with a small circle of friends from church
                        and a table at Dunkin'.
                    </Lede>
                    <p>
                        We call ourselves C4. We first got together at Dunkin'
                        just to talk, and one of our topics was simple: what
                        each of us was planning for the next year or the next
                        few months. Along the way we grew into a solid small
                        group. We help each other, we learn from each other, and
                        in everything we do, we want to glorify God. You can{' '}
                        <a href="#c4">meet all of us in About us</a>.
                    </p>
                    <p>
                        Out of that circle came another conversation, on the
                        bypass after Sunday service. Our friend Jayron told
                        Rojan that he wanted to share the Gospel. That one
                        honest talk rekindled a passion in Rojan that had
                        quietly faded. Then a Sunday message at our church asked
                        all of us a simple question:
                    </p>
                    <p className="ask">“Are we going?”</p>
                    <p>
                        So we're going. With an acoustic guitar, a cajon and our
                        voices, we want to share the Gospel and God's love
                        through music, in the everyday places where people stop
                        for a cup of coffee.
                    </p>
                    <p>
                        We're just starting out, and we know we can't do it on
                        our own. The only thing we have is Him. Kaya, please
                        pray with us.
                    </p>
                </div>
                <div>
                    <ul className="verses" aria-label="Verses that carry us">
                        {VERSES.map(([text, ref]) => (
                            <li key={ref}>
                                <q>{text}</q>
                                <span>{ref}</span>
                            </li>
                        ))}
                    </ul>
                    <div className="why">
                        <h3>Why we're called {site.name}</h3>
                        <p>
                            Everything in this story is grace: the friends at
                            that Dunkin' table, an honest talk on the bypass,
                            and a passion God stirred up again. None of it was
                            earned. So we named the ministry Charis, and we give
                            our music the way we received grace: freely. That's
                            why our café sets cost nothing. And "on the Go" is
                            our answer to that Sunday question, "Are we going?"
                            We are, wherever God opens a door.
                        </p>
                    </div>
                </div>
            </div>
        </Band>
    )
}
