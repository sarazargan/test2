import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import styles from './Card.module.css'

interface CardProps {
  eyebrow?: string
  title: string
  description: string
  href: string
  image?: string
  meta?: string
  children?: ReactNode
}

/**
 * PITANT content card — the design reference for the site.
 * Used on the homepage "Solution areas" and "Products" grids.
 */
export default function Card({
  eyebrow,
  title,
  description,
  href,
  image,
  meta,
  children,
}: CardProps) {
  return (
    <Link to={href} className={styles.card}>
      {image && (
        <div className={styles.media}>
          <img src={image} alt="" loading="lazy" />
        </div>
      )}
      <div className={styles.body}>
        {(eyebrow || meta) && (
          <div className={styles.eyebrowRow}>
            {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
            {meta && <span className={styles.meta}>{meta}</span>}
          </div>
        )}
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        {children}
        <span className={styles.cta}>
          Learn more
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M6 3.5L10.5 8L6 12.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    </Link>
  )
}
