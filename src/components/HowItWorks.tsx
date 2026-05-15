import { COMPONENTS, HARVEST_FLOW, KEY_FEATURES, PROTOTYPE } from '../data/howItWorks'
import { ComponentImage } from './ComponentImage'

const ICONS: Record<string, string> = {
  case: '📱',
  piezo: '〰️',
  teg: '🌡️',
  conversion: '⚡',
  ems: '🧠',
  storage: '🔋',
  usbc: '🔌',
}

export function HowItWorks() {
  return (
    <main className="how-it-works">
      <section className="how-section lab-panel prototype-hero">
        <p className="prototype-badge">Research prototype · Section 5.3</p>
        <h2>Passive energy harvesting module</h2>
        <p className="panel-hint lead">{PROTOTYPE.tagline}</p>
        <p className="panel-hint small">{PROTOTYPE.disclaimer}</p>

        <figure className="prototype-figure">
          <img
            src={PROTOTYPE.heroImage}
            alt={PROTOTYPE.figureTitle}
            className="prototype-hero-img"
          />
          <figcaption className="prototype-caption">
            <strong>{PROTOTYPE.figureTitle}</strong>
            <span>
              Copy your diagram to <code>public/how-it-works/prototype-design.png</code> if the
              image does not appear.
            </span>
          </figcaption>
        </figure>

        <ul className="feature-list">
          {KEY_FEATURES.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </section>

      <section className="how-section lab-panel">
        <h2>From movement and heat to stored power</h2>
        <ol className="flow-steps">
          {HARVEST_FLOW.map((item) => (
            <li key={item.step} className="flow-step">
              <span className="flow-step-num">{item.step}</span>
              <div>
                <strong>{item.plain}</strong>
                <span className="flow-step-tech">{item.tech}</span>
              </div>
            </li>
          ))}
        </ol>
        <div className="flow-diagram" aria-hidden>
          <span>Kinetic + thermal</span>
          <span className="flow-arrow">→</span>
          <span>Piezo + TEG</span>
          <span className="flow-arrow">→</span>
          <span>Rectify / boost</span>
          <span className="flow-arrow">→</span>
          <span>Supercap</span>
          <span className="flow-arrow">→</span>
          <span>USB‑C</span>
        </div>
      </section>

      <section className="how-section">
        <h2 className="how-components-title">Module components</h2>
        <p className="panel-hint small" style={{ margin: '0 4px 12px' }}>
          Optional detail photos: add files in <code>public/how-it-works/</code> (see README there).
        </p>
        <div className="component-grid">
          {COMPONENTS.map((c) => (
            <article key={c.id} className="component-card lab-panel">
              <ComponentImage src={c.image} alt={c.title} icon={ICONS[c.id] ?? '◆'} />
              <div className="component-card-body">
                <span className="component-role">{c.role}</span>
                <h3>{c.title}</h3>
                <p className="component-plain">{c.plain}</p>
                <p className="component-tech">{c.tech}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="how-section lab-panel how-note">
        <h2>How the live lab relates</h2>
        <ul className="try-list">
          <li>
            <strong>Shaking / buzzing bars</strong> — kinetic input → piezoelectric pads in the module
          </li>
          <li>
            <strong>Tap</strong> — sharp mechanical impulse on the case (like a knock on the phone)
          </li>
          <li>
            <strong>Hot / cold bar</strong> — thermal input → TEG in the module
          </li>
          <li>
            <strong>Graphs & energy</strong> — scaled simulation so you can see the idea; not bench
            measurements from a finished build
          </li>
        </ul>
        <p className="panel-hint small sim-note">
          This project explores <em>passive</em> harvesting in a case form factor. It does not claim
          to replace normal phone charging — only to study supplemental, low-power energy paths.
        </p>
      </section>
    </main>
  )
}
