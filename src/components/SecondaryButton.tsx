import Button from './Button'
import type { ReactNode } from 'react'

interface SecondaryButtonProps {
  children: ReactNode
  href?: string
  onClick?: () => void
  size?: 'sm' | 'md' | 'lg'
  /** Use "dark" on black backgrounds (header / mega menu) */
  dark?: boolean
  icon?: ReactNode
  className?: string
  type?: 'button' | 'submit'
  ariaLabel?: string
}

/**
 * Secondary button — outlined, transparent fill.
 * By default uses the light variant (dark text, dark border).
 * Pass `dark` for use on black surfaces (header / mega menu).
 */
export default function SecondaryButton({
  dark = false,
  variant,
  ...rest
}: SecondaryButtonProps & { variant?: never }) {
  return (
    <Button
      variant={dark ? 'secondary-dark' : 'secondary'}
      {...rest}
    />
  )
}
