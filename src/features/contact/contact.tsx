import { site } from '@charis/content'
import { Band, Lede } from '@charis/shared/ui'
import { smsHref } from '@charis/shared/utils'
import './contact.css'

export function Contact() {
    return (
        <Band className="contact" id="contact">
            <div className="wrap">
                <div>
                    <h2>Say hello</h2>
                    <Lede>
                        Café owner, fellow believer or just curious? We'd love
                        to hear from you. Tara, let's talk.
                    </Lede>
                </div>
                <div className="way">
                    <span className="note">
                        Text or call {site.contactName}
                    </span>
                    <b className="num">{site.phoneDisplay}</b>
                    <a href={`tel:${site.phone}`}>Call now</a> ·{' '}
                    <a href={smsHref(site.phone)}>Send a text</a>
                </div>
                <div className="way">
                    <span className="note">Our church</span>
                    <b>{site.church}</b>
                    <a href={site.churchUrl}>Visit our Facebook page</a>
                </div>
            </div>
        </Band>
    )
}

export function SiteFooter() {
    return (
        <footer className="band site-footer">
            <div className="wrap">
                <span>
                    {site.name}: acoustic worship busking from {site.place}.
                    Charis is Greek for grace.
                </span>
                <span>
                    Scripture from the World English Bible (public domain)
                </span>
            </div>
        </footer>
    )
}
