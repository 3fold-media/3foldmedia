import { useId, useState } from 'react'
import './AgencyIdentity.css'

function IdentityDiagram({ disciplines }) {
  const [activeId, setActiveId] = useState(null)
  const descriptionId = useId()

  const positions = [
    { x: 150, y: 125 },
    { x: 310, y: 125 },
    { x: 230, y: 265 },
  ]

  const activeDiscipline = disciplines.find(
    (discipline) => discipline.id === activeId
  )

  return (
    <div className="ai-diagram" data-motion="scale-in" data-motion-duration="1.2">
      <div className="ai-diagram-label">
        THE COLLECTIVE FORMULA
      </div>

      <svg
        className="ai-diagram-svg"
        viewBox="0 0 460 400"
        aria-hidden="true"
      >
        <circle
          cx="230"
          cy="190"
          r="185"
          className="ai-orbit"
        />

        <circle
          cx="230"
          cy="190"
          r="160"
          className="ai-orbit ai-orbit--inner"
        />

        {disciplines.slice(0, 3).map((discipline, index) => {
          const position = positions[index]

          return (
            <g
              key={discipline.id}
              className={`ai-diagram-node ${
                activeId === discipline.id
                  ? 'ai-diagram-node--active'
                  : ''
              }`}
              style={{ '--node-color': discipline.color }}
            >
              <circle
                cx={position.x}
                cy={position.y}
                r="112"
                className="ai-node-circle"
              />

              <text
                x={position.x}
                y={position.y + 5}
                textAnchor="middle"
                className="ai-node-label"
              >
                {discipline.label.toUpperCase()}
              </text>
            </g>
          )
        })}

        <circle
          cx="230"
          cy="172"
          r="36"
          className="ai-diagram-core"
        />

        <text
          x="230"
          y="180"
          textAnchor="middle"
          className="ai-core-label"
        >
          3F
        </text>
      </svg>

      <div className="ai-diagram-controls">
        {disciplines.slice(0, 3).map((discipline) => (
          <button
            key={discipline.id}
            type="button"
            className={`ai-discipline-button ${
              activeId === discipline.id
                ? 'ai-discipline-button--active'
                : ''
            }`}
            style={{ '--node-color': discipline.color }}
            aria-pressed={activeId === discipline.id}
            aria-controls={descriptionId}
            onClick={() =>
              setActiveId((current) =>
                current === discipline.id
                  ? null
                  : discipline.id
              )
            }
          >
            <span className="ai-discipline-dot" />
            {discipline.label}
          </button>
        ))}
      </div>

      <p
        id={descriptionId}
        className="ai-diagram-description"
        aria-live="polite"
      >
        {activeDiscipline
          ? activeDiscipline.description
          : 'Three disciplines. Stronger together.'}
      </p>
    </div>
  )
}

function PrincipleCard({ principle }) {
  return (
    <article className="ai-principle">
      <div className="ai-principle-top">
        <span className="ai-principle-number">
          {principle.number}
        </span>

        <span
          className="ai-principle-symbol"
          aria-hidden="true"
        >
          +
        </span>
      </div>

      <h3>{principle.title}</h3>
      <p>{principle.description}</p>
    </article>
  )
}

export default function AgencyIdentity({
  content,
  sectionId = 'about-preview',
}) {
  return (
    <section
      className="ai-section"

      id={sectionId}
      aria-labelledby={`${sectionId}-title`}
    >
      <div className="ai-container">

        <div className="ai-section-meta">
          <span>{content.eyebrow}</span>
          <span>{content.established}</span>
        </div>

        <div className="ai-main-grid">

          <div className="ai-editorial" data-motion="fade-up" data-motion-duration="1.1">
            <h2
              className="ai-headline"
              id={`${sectionId}-title`}
            >
              {content.headline.map((line, index) => (
                <span
                  key={`${index}-${line}`}
                  className={
                    index === content.headline.length - 1
                      ? 'ai-headline-accent'
                      : undefined
                  }
                >
                  {line}
                </span>
              ))}
            </h2>

            <p className="ai-introduction">
              {content.introduction}
            </p>

            <p className="ai-manifesto">
              {content.manifesto}
            </p>

            {content.cta && (
              <a
                href={content.cta.href}
                className="ai-cta"
              >
                {content.cta.label}
                <span aria-hidden="true">â†—</span>
              </a>
            )}
          </div>

          <IdentityDiagram
            disciplines={content.disciplines}
          />

        </div>

        <div className="ai-statistics" data-motion="stagger" data-motion-stagger="0.15">
          {content.statistics.map((statistic) => (
            <div
              className="ai-statistic"
              key={statistic.label}
            >
              <span className="ai-statistic-value">
                {statistic.value}
              </span>

              <span className="ai-statistic-label">
                {statistic.label}
              </span>
            </div>
          ))}
        </div>

        <div className="ai-principles-header" data-motion="fade-up">
          <span className="ai-kicker">
            OUR OPERATING PRINCIPLES
          </span>

          <h3>What drives us.</h3>
        </div>

        <div className="ai-principles-grid" data-motion="stagger" data-motion-stagger="0.12">
          {content.principles.map((principle) => (
            <PrincipleCard
              key={principle.id}
              principle={principle}
            />
          ))}
        </div>

        <div className="ai-section-footer">
          <span>{content.location}</span>
          <span>INDEPENDENT BY DESIGN.</span>
        </div>

      </div>
    </section>
  )
}
