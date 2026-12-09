import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

const COLS = [
  {
    title: 'Products',
    links: [
      { label: 'R24 Industrial Recorder', to: '/product/r24' },
      { label: 'Accessories', to: '/product/r24' },
      { label: 'Software Suite', to: '/product/r24' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'Paperless Recorders', to: '/solutions/paperless-recorders' },
      { label: 'Historian', to: '/solutions/historian' },
      { label: 'Obsolescence Assessment', to: '/solutions/obsolescence-assessment' },
      { label: 'All Solutions', to: '/solutions' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/company' },
      { label: 'How We Work', to: '/company' },
      { label: 'News', to: '/company' },
      { label: 'Investors', to: '/company' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', to: '/documents' },
      { label: 'Terms of Use', to: '/documents' },
      { label: 'Contact', to: '/contact' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brandCol}>
            <Link to="/" className={styles.brand}>PITANT</Link>
            <p className={styles.tagline}>
              Industrial recorders &amp; engineering solutions.
            </p>
          </div>
          <div className={styles.cols}>
            {COLS.map((col) => (
              <div className={styles.col} key={col.title}>
                <h4 className={styles.colTitle}>{col.title}</h4>
                <ul className={styles.colList}>
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link to={l.to} className={styles.colLink}>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.bottom}>
          <span className={styles.copy}>© 2026 PITANT. All rights reserved.</span>
          <div className={styles.bottomLinks}>
            <Link to="/documents" className={styles.bottomLink}>Privacy</Link>
            <Link to="/documents" className={styles.bottomLink}>Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
