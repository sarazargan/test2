import type { ReactNode } from 'react'
import styles from './Section.module.css'

interface SectionProps {
  children: ReactNode
  variant?: 'light' | 'white' | 'dark'
  className?: string
  containerClassName?: string
}

/**
 * Page section wrapper with alternating backgrounds.
 * variant="light"  → #F7F8F9
 * variant="white"  → #FFFFFF (default)
 * variant="dark"   → #000000
 */
export default function Section({
  children,
  variant = 'white',
  className,
  containerClassName,
}: SectionProps) {
  return (
    <section className={[styles.section, styles[variant], className].filter(Boolean).join(' ')}>
      <div className={[styles.container, containerClassName].filter(Boolean).join(' ')}>
        {children}
      </div>
    </section>
  )
}
