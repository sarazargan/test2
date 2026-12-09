import Section from '../components/Section'
import Card from '../components/Card'
import Button from '../components/Button'
import styles from './Home.module.css'

const SOLUTIONS = [
  {
    eyebrow: 'Solution',
    title: 'Paperless Recorders',
    description:
      'Replace paper charts with secure digital records. Tamper-evident storage, signed files and instant recall of any point in the process history.',
    href: '/solutions/paperless-recorders',
  },
  {
    eyebrow: 'Solution',
    title: 'Historian',
    description:
      'Long-term storage and retrieval of process data. Compress years of recordings into a single searchable archive with sub-second resolution.',
    href: '/solutions/historian',
  },
  {
    eyebrow: 'Solution',
    title: 'Obsolescence Assessment',
    description:
      'Plan the lifecycle replacement of aging instruments. Get a clear, ranked report of what to replace first and why, before failure.',
    href: '/solutions/obsolescence-assessment',
  },
]

const PRODUCTS = [
  {
    eyebrow: 'Product',
    title: 'R24 Industrial Recorder',
    description:
      '24-channel paperless recorder with a 10" touch display, 8 GB signed storage and modular signal cards. Built for panel mounting in control rooms.',
    href: '/product/r24',
  },
  {
    eyebrow: 'Product',
    title: 'R24 Accessories',
    description:
      'Mounting kits, industrial SD cards, relay and signal cards, and a desktop viewer licence for engineering review.',
    href: '/product/r24',
  },
]

const FEATURES = [
  {
    eyebrow: 'Engineering',
    title: 'Signed, tamper-evident records',
    description:
      'Every recording is cryptographically signed at capture time, so the data is admissible in audits and disputes.',
  },
  {
    eyebrow: 'Engineering',
    title: 'Modular signal cards',
    description:
      'Mix thermocouple, RTD, voltage and current cards on one R24 — no external signal conditioners needed.',
  },
  {
    eyebrow: 'Engineering',
    title: 'Open integration',
    description:
      'OPC-UA, Modbus TCP and a REST API come standard, so the R24 fits the SCADA, MES and cloud stack you already run.',
  },
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <span className={styles.heroEyebrow}>PITANT · R24</span>
          <h1 className={styles.heroTitle}>
            Engineered for industrial visibility.
          </h1>
          <p className={styles.heroSub}>
            PITANT designs the R24 industrial recorder and the engineering
            solutions around it — paperless recording, historian and
            obsolescence assessment for plants that cannot afford to lose data.
          </p>
          <div className={styles.heroCta}>
            <Button href="/product/r24" size="lg">
              Explore R24
            </Button>
            <Button href="/contact" size="lg" variant="secondary">
              Talk to us
            </Button>
          </div>
        </div>
      </section>

      {/* Solution areas */}
      <Section variant="white">
        <div className={styles.sectionHead}>
          <span className={styles.sectionEyebrow}>Solution areas</span>
          <h2 className={styles.sectionTitle}>
            Three ways PITANT supports your process data.
          </h2>
        </div>
        <div className={styles.grid3}>
          {SOLUTIONS.map((s) => (
            <Card key={s.title} {...s} />
          ))}
        </div>
      </Section>

      {/* Products */}
      <Section variant="light">
        <div className={styles.sectionHead}>
          <span className={styles.sectionEyebrow}>Products</span>
          <h2 className={styles.sectionTitle}>
            The R24 recorder family.
          </h2>
        </div>
        <div className={styles.grid2}>
          {PRODUCTS.map((p) => (
            <Card key={p.title} {...p} />
          ))}
        </div>
      </Section>

      {/* Why PITANT */}
      <Section variant="white">
        <div className={styles.sectionHead}>
          <span className={styles.sectionEyebrow}>Why PITANT</span>
          <h2 className={styles.sectionTitle}>
            Engineering decisions built into every recorder.
          </h2>
        </div>
        <div className={styles.grid3}>
          {FEATURES.map((f) => (
            <div className={styles.feature} key={f.title}>
              <span className={styles.featureEyebrow}>{f.eyebrow}</span>
              <h3 className={styles.featureTitle}>{f.title}</h3>
              <p className={styles.featureDesc}>{f.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Get started */}
      <Section variant="light">
        <div className={styles.ctaBlock}>
          <h2 className={styles.ctaTitle}>Ready to spec the R24?</h2>
          <p className={styles.ctaDesc}>
            Tell us about your channels, signals and panel. We will send a
            configured quote and a technical contact within one business day.
          </p>
          <Button href="/contact" size="lg">
            Request a quote
          </Button>
        </div>
      </Section>
    </>
  )
}
