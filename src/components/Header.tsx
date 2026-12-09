import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Button from './Button'
import styles from './Header.module.css'

interface NavGroup {
  label: string
  to: string
  children?: { title: string; desc: string; to: string }[]
}

const NAV: NavGroup[] = [
  {
    label: 'Solutions',
    to: '/solutions',
    children: [
      { title: 'Paperless Recorders', desc: 'Replace paper charts with secure digital records.', to: '/solutions/paperless-recorders' },
      { title: 'Historian', desc: 'Long-term storage and retrieval of process data.', to: '/solutions/historian' },
      { title: 'Obsolescence Assessment', desc: 'Plan lifecycle replacement of aging instruments.', to: '/solutions/obsolescence-assessment' },
      { title: 'Data Integration', desc: 'Connect recorders to SCADA, MES and cloud.', to: '/solutions/data-integration' },
    ],
  },
  {
    label: 'Products',
    to: '/product/r24',
    children: [
      { title: 'R24 Industrial Recorder', desc: '24-channel paperless recorder with 10" touch.', to: '/product/r24' },
      { title: 'R24 Accessories', desc: 'Mounting kits, memory cards and signal cards.', to: '/product/r24' },
      { title: 'Software Suite', desc: 'Configuration, viewer and historian client.', to: '/product/r24' },
    ],
  },
  {
    label: 'Company',
    to: '/company',
    children: [
      { title: 'About Us', desc: 'Who PITANT is and what we build.', to: '/company' },
      { title: 'How We Work', desc: 'Engineering approach and principles.', to: '/company' },
      { title: 'Responsibility', desc: 'Sustainability and climate action.', to: '/company' },
      { title: 'News', desc: 'Company updates and engineering stories.', to: '/company' },
      { title: 'Investors', desc: 'Investment perspective and reports.', to: '/company' },
    ],
  },
  {
    label: 'Resources',
    to: '/documents',
    children: [
      { title: 'Technical Documents', desc: 'Datasheets, drawings and register maps.', to: '/documents' },
      { title: 'Policy Center', desc: 'Privacy, terms and compliance documents.', to: '/documents' },
    ],
  },
  { label: 'Contact', to: '/contact' },
]

function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.6" />
      <path d="M13.5 13.5L17 17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

function HamburgerIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path d="M3 6H19M3 11H19M3 16H19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path d="M5 5L17 17M17 5L5 17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openGroup, setOpenGroup] = useState<string | null>(null)

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <Link to="/" className={styles.brand} aria-label="PITANT home">
            PITANT
          </Link>
          <nav className={styles.nav} aria-label="Primary">
            {NAV.map((item) => (
              <div className={styles.navItem} key={item.label}>
                <NavLink
                  to={item.to}
                  className={styles.navLink}
                  data-active={undefined}
                >
                  {item.label}
                  {item.children && <ChevronIcon className={styles.chevron} />}
                </NavLink>
                {item.children && (
                  <div className={styles.megaWrap}>
                    <div className={styles.mega}>
                      <div className={styles.megaIntro}>
                        <span className={styles.megaEyebrow}>{item.label}</span>
                        <h3 className={styles.megaTitle}>
                          {item.label === 'Solutions' && 'Engineering solutions for recorders and data'}
                          {item.label === 'Products' && 'Hardware and software for industrial recording'}
                          {item.label === 'Company' && 'About PITANT and our engineering work'}
                          {item.label === 'Resources' && 'Documents, policies and technical references'}
                        </h3>
                        <p className={styles.megaDesc}>
                          {item.label === 'Solutions' && 'Pick a solution area to see how PITANT approaches it and which products fit.'}
                          {item.label === 'Products' && 'Browse the R24 recorder family and the software that supports it.'}
                          {item.label === 'Company' && 'Learn who we are, how we work, and where we are heading.'}
                          {item.label === 'Resources' && 'Find technical documents and policy texts.'}
                        </p>
                        <Button href={item.to} variant="secondary-dark" size="sm">
                          Overview
                        </Button>
                      </div>
                      <div className={styles.megaLinks}>
                        {item.children.map((child) => (
                          <Link key={child.title} to={child.to} className={styles.megaLink}>
                            <span className={styles.megaLinkTitle}>{child.title}</span>
                            <span className={styles.megaLinkDesc}>{child.desc}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>

        <div className={styles.right}>
          <button className={`${styles.iconBtn} ${styles.mobileSearch}`} aria-label="Search">
            <SearchIcon />
          </button>
          <button
            className={`${styles.iconBtn} ${styles.hamburger}`}
            aria-label="Open menu"
            onClick={() => { setMobileOpen(true); setOpenGroup(null) }}
          >
            <HamburgerIcon />
          </button>
          <Button href="/contact" variant="secondary-dark" size="sm" className={styles.desktopOnly}>
            Get a quote
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <div className={styles.overlay} role="dialog" aria-modal="true" aria-label="Menu">
          <div className={styles.overlayHeader}>
            <Link to="/" className={styles.brand} onClick={() => setMobileOpen(false)}>
              PITANT
            </Link>
            <button
              className={styles.iconBtn}
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
            >
              <CloseIcon />
            </button>
          </div>

          <div className={styles.overlayBody}>
            <div className={styles.mobileList}>
              {NAV.map((item) => (
                <div className={styles.mobileItem} key={item.label}>
                  {item.children ? (
                    <>
                      <button
                        className={styles.mobileRow}
                        onClick={() =>
                          setOpenGroup(openGroup === item.label ? null : item.label)
                        }
                        aria-expanded={openGroup === item.label}
                      >
                        {item.label}
                        <ChevronIcon
                          className={styles.mobileChev}
                        />
                      </button>
                      {openGroup === item.label && (
                        <div className={styles.mobileSub}>
                          <Link
                            to={item.to}
                            className={styles.mobileSubLink}
                            onClick={() => setMobileOpen(false)}
                          >
                            {item.label} overview
                          </Link>
                          {item.children.map((c) => (
                            <Link
                              key={c.title}
                              to={c.to}
                              className={styles.mobileSubLink}
                              onClick={() => setMobileOpen(false)}
                            >
                              {c.title}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      to={item.to}
                      className={styles.mobileRow}
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className={styles.overlayFooter}>
            <Button href="/contact" variant="secondary-dark" size="md" onClick={() => setMobileOpen(false)}>
              Get a quote
            </Button>
            <Link
              to="/company"
              className={styles.mobileSubLink}
              style={{ textAlign: 'center', padding: '8px 0' }}
              onClick={() => setMobileOpen(false)}
            >
              About PITANT
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
