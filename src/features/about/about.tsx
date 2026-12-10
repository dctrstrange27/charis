import { useRef, useState } from 'react'
import { friends, site } from '@charis/content'
import { Band, Lede, Note, Wrap } from '@charis/shared/ui'
import { prefersReducedMotion } from '@charis/shared/utils'
import { C4Table } from './c4-table'
import { ChurchFamilyArt, MicIcon, GuitarIcon } from './art'
import { useCheer } from './use-cheer'
import '../motion.css'
import './about.css'

/** Shirt colours dark enough to need white initials on the card avatar */
const LIGHT_TEXT = ['#c42b3b', '#5fa05a']

export function About() {
    const [active, setActive] = useState(-1)
    const { hop, hearts, cheer, endHop } = useCheer()
    const cards = useRef<(HTMLLIElement | null)[]>([])
    const [photoFailed, setPhotoFailed] = useState(false)

    const pickSeat = (i: number) => {
        setActive(i)
        cheer(i)
        cards.current[i]?.scrollIntoView({
            block: 'nearest',
            behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        })
    }

    return (
        <Band className="about" id="about">
            <Wrap>
                <h2>About us</h2>
                <Lede>
                    {site.name} grew out of C4, our small circle of friends from{' '}
                    {site.church} in Caloocan North. Rojan and Lawrence lead the
                    music, and friends from C4 serve alongside them.
                </Lede>
            </Wrap>
            <div className="wrap c4" id="c4">
                <div className="c4-pic">
                    <C4Table
                        active={active}
                        hop={hop}
                        hearts={hearts}
                        onPick={pickSeat}
                        onHopEnd={endHop}
                    />
                    <p>Our table at Dunkin'. Tap a friend to meet them.</p>
                </div>
                <div>
                    <h3 className="c4t">C4: our small circle of friends</h3>
                    <p className="c4s">
                        It all began at Dunkin', where we met just to talk and
                        share our plans for the coming year. Since then we've
                        grown into a solid small group that helps each other,
                        learns from each other and wants to glorify God in
                        everything we do.
                    </p>
                    <Note>
                        These are the friends God used to start all this. Each
                        one brings something different to the table.
                    </Note>
                    <ul className="friends">
                        {friends.map((f, i) => (
                            <li
                                key={f.name}
                                ref={(el) => {
                                    cards.current[i] = el
                                }}
                                className={
                                    i === active ? 'friend on' : 'friend'
                                }
                                tabIndex={0}
                                onClick={() => {
                                    setActive(i)
                                    cheer(i)
                                }}
                                onMouseEnter={() => setActive(i)}
                                onFocus={() => setActive(i)}
                            >
                                <h4>
                                    <i
                                        aria-hidden="true"
                                        style={{
                                            background: f.shirt,
                                            color: LIGHT_TEXT.includes(f.shirt)
                                                ? '#fff'
                                                : undefined,
                                        }}
                                    >
                                        {f.name[0]}
                                    </i>
                                    {f.name}
                                </h4>
                                <p>{f.about}</p>
                                <div className="tags">
                                    {f.tags.map((t) => (
                                        <span key={t}>{t}</span>
                                    ))}
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <Wrap>
                <div className="cards">
                    <article className="card">
                        <div className="icon">
                            <GuitarIcon />
                        </div>
                        <h3>Rojan</h3>
                        <p>
                            Guitarist at {site.church}. Rojan plays acoustic
                            guitar for our sets and is the one to text if you'd
                            like us at your café.
                        </p>
                    </article>
                    <article className="card">
                        <div className="icon">
                            <MicIcon />
                        </div>
                        <h3>Lawrence</h3>
                        <p>
                            Worship leader at {site.church}. Lawrence leads the
                            singing, with a heart for helping people meet God in
                            worship.
                        </p>
                    </article>
                    <article className="card">
                        <h3>Our church</h3>
                        <p>
                            {site.church}: our small, simple and humble church
                            family. Everything we do comes out of this
                            community.
                        </p>
                        <a
                            className="font-bold text-leaf"
                            href={site.churchUrl}
                        >
                            Visit our church on Facebook
                        </a>
                        <div className="photo">
                            {site.churchPhoto && !photoFailed ? (
                                <img
                                    src={`${import.meta.env.BASE_URL}${site.churchPhoto}`}
                                    alt={`The ${site.church} family together`}
                                    onError={() => setPhotoFailed(true)}
                                />
                            ) : (
                                <ChurchFamilyArt />
                            )}
                        </div>
                    </article>
                </div>
            </Wrap>
        </Band>
    )
}
