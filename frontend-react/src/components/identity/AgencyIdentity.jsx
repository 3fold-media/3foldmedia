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
    <div className="ai-diagram">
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
        {activeDiscipline?.description}
      </p>
    </div>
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

        <p className="ai-kicker">{content.eyebrow}</p>

        <div className="ai-main-grid">

          <h2
            className="ai-headline"
            id={`${sectionId}-title`}
          >
            {content.headline.map((line, index) => (
              <span
                key={line}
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

          <IdentityDiagram
            disciplines={content.disciplines}
          />

          <div className="ai-editorial">
            <p className="ai-introduction">
              {content.introduction}
            </p>

            {content.cta && (
              <a
                href={content.cta.href}
                className="ai-cta"
              >
                {content.cta.label}
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>

        </div>

      </div>
    </section>
  )
}
