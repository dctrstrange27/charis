import { site } from '@charis/content'
import { Actions, ButtonLink, Lede } from '@charis/shared/ui'
import { TopNav } from '../nav/top-nav'
import { HeroScene } from './hero-scene'
import '../motion.css'
import './hero.css'

/** The name, what it means, and an invitation, over the café corner scene. */
export function Hero() {
    const [first, ...rest] = site.name.split(' ')
    return (
        <header className="hero" id="home">
            <TopNav />
            <div className="hero-in">
                <div className="h-txt">
                    <h1>
                        {first} <span>{rest.join(' ')}</span>
                    </h1>
                    <Lede>
                        We're a small acoustic worship busking ministry from
                        Caloocan North: a circle of friends from {site.church}{' '}
                        with a guitar, a cajon and our voices, sharing the
                        Gospel and God's love through music, one café corner at
                        a time.
                    </Lede>
                </div>
                <article className="defn" aria-label="What Charis means">
                    <p className="hw">
                        <span lang="grc">χάρις</span>
                        <b>charis</b>
                    </p>
                    <p className="pr">
                        Say it <i>KAH-rees</i>. A Greek noun from the New
                        Testament.
                    </p>
                    <ol>
                        <li>
                            <span>
                                <b>Grace:</b> God's free and undeserved favor
                                toward us.
                            </span>
                        </li>
                        <li>
                            <span>
                                <b>A gift</b> given freely, with nothing asked
                                in return.
                            </span>
                        </li>
                    </ol>
                    <p className="kin">
                        From the same family as <i>chara</i>, joy, and{' '}
                        <i>charisma</i>, a gift of grace.
                    </p>
                </article>
                <div className="h-acts">
                    <blockquote className="verse">
                        <p>“Freely you received, so freely give.”</p>
                        <cite>Matthew 10:8 (WEB)</cite>
                    </blockquote>
                    <Actions>
                        <ButtonLink variant="main" href="#cafes">
                            Invite us to your café
                        </ButtonLink>
                        <ButtonLink variant="ghost" href="#pray">
                            Pray with us
                        </ButtonLink>
                    </Actions>
                </div>
            </div>
            <HeroScene />
        </header>
    )
}
