import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import styles from './Button.module.css'

type Size = 'sm' | 'md' | 'lg'
type Variant = 'primary' | 'secondary' | 'secondary-dark' | 'accent'

interface ButtonProps {
  children: ReactNode
  href?: string
  onClick?: () => void
  size?: Size
  variant?: Variant
  icon?: ReactNode
  className?: string
  type?: 'button' | 'submit'
  ariaLabel?: string
}

export default function Button({
  children,
  href,
  onClick,
  size = 'md',
  variant = 'primary',
  icon,
  className,
  type = 'button',
  ariaLabel,
}: ButtonProps) {
  const classes = [
    styles.btn,
    styles[`size-${size}`],
    styles[`variant-${variant}`],
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      <span className={styles.label}>{children}</span>
      {icon && <span className={styles.icon}>{icon}</span>}
    </>
  )

  if (href) {
    const isExternal = /^https?:\/\//.test(href)
    if (isExternal) {
      return (
        <a href={href} className={classes} aria-label={ariaLabel}>
          {content}
        </a>
      )
    }
    return (
      <Link to={href} className={classes} aria-label={ariaLabel}>
        {content}
      </Link>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={classes}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  )
}
