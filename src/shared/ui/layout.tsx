import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@charis/shared/utils'

/** A full-width section with the page's side gutters. */
export function Band({ className, ...props }: HTMLAttributes<HTMLElement>) {
    return <section className={cn('band', className)} {...props} />
}

/** Centres content at the page's 1240px measure. */
export function Wrap({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
    return <div className={cn('wrap', className)} {...props} />
}

/** Two columns that stack under 760px. */
export function Two({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
    return <div className={cn('wrap two', className)} {...props} />
}

export function Lede({
    className,
    children,
}: {
    className?: string
    children: ReactNode
}) {
    return <p className={cn('lede', className)}>{children}</p>
}

/** Small supporting text. */
export function Note({
    className,
    children,
}: {
    className?: string
    children: ReactNode
}) {
    return <p className={cn('note', className)}>{children}</p>
}

/** A row of buttons that share the width on phones. */
export function Actions({
    className,
    children,
}: {
    className?: string
    children: ReactNode
}) {
    return <div className={cn('acts', className)}>{children}</div>
}
