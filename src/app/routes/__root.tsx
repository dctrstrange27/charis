import { Link, Outlet, createRootRoute } from '@tanstack/react-router'

export const Route = createRootRoute({
    component: Outlet,
    notFoundComponent: NotFound,
})

function NotFound() {
    return (
        <main className="band">
            <div className="wrap">
                <h2>This page isn't here</h2>
                <p className="lede">
                    It may have moved, or the link has a typo.
                </p>
                <Link className="btn main mt-4" to="/">
                    Go to the home page
                </Link>
            </div>
        </main>
    )
}
