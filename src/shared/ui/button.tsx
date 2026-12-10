import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'
import { cn } from '@charis/shared/utils'

/** main: filled red; ghost: outlined in the text colour */
export type ButtonVariant = 'main' | 'ghost'

export function ButtonLink({
    variant,
    className,
    ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: ButtonVariant }) {
    return <a className={cn('btn', variant, className)} {...props} />
}

export function Button({
    variant,
    className,
    type = 'button',
    ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant }) {
    return (
        <button
            type={type}
            className={cn('btn', variant, className)}
            {...props}
        />
    )
}
