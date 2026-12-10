import { played, upcoming, type Gig } from '@charis/content'
import type { ReactNode } from 'react'
import { Band } from '@charis/shared/ui'
import './schedule.css'

function Gigs({ gigs, empty }: { gigs: Gig[]; empty: ReactNode }) {
    return (
        <ul className="gig">
            {gigs.length ? (
                gigs.map((g) => (
                    <li key={`${g.when} ${g.where}`}>
                        <time>{g.when}</time>
                        <div>
                            <b>{g.where}</b>
                            <br />
                            <span className="note">{g.time ?? ''}</span>
                        </div>
                    </li>
                ))
            ) : (
                <li className="empty block">{empty}</li>
            )}
        </ul>
    )
}

export function Schedule() {
    return (
        <Band className="about" id="schedule">
            <div className="wrap two">
                <div>
                    <h2>Upcoming schedule</h2>
                    <Gigs
                        gigs={upcoming}
                        empty={
                            <>
                                No dates on the calendar yet. We're praying over
                                our first café set. Your café could be the
                                first.{' '}
                                <a className="font-bold text-leaf" href="#book">
                                    Invite us
                                </a>
                            </>
                        }
                    />
                </div>
                <div>
                    <h2>Where we've played</h2>
                    <Gigs
                        gigs={played}
                        empty="Our first stop will show up here. Thank you for praying with us as we begin."
                    />
                </div>
            </div>
        </Band>
    )
}
