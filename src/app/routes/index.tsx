import { useEffect } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import {
    About,
    BookingForm,
    BookingProvider,
    Cafes,
    Contact,
    DriveThru,
    Hero,
    Pray,
    Schedule,
    SiteFooter,
    SongList,
    Story,
} from '@charis/features'

export const Route = createFileRoute('/')({ component: HomePage })

function HomePage() {
    // The sections render after the browser has looked for #section, so jump there ourselves,
    // once the web fonts have loaded and the page above it has its final height.
    useEffect(() => {
        const id = decodeURIComponent(location.hash.slice(1))
        if (!id) return
        let live = true
        document.fonts.ready.then(() => {
            if (live)
                document
                    .getElementById(id)
                    ?.scrollIntoView({ behavior: 'instant' })
        })
        return () => {
            live = false
        }
    }, [])

    return (
        <BookingProvider>
            <Hero />
            <main>
                <Story />
                <About />
                <Cafes />
                <SongList />
                <BookingForm />
                <DriveThru />
                <Schedule />
                <Pray />
                <Contact />
            </main>
            <SiteFooter />
        </BookingProvider>
    )
}
