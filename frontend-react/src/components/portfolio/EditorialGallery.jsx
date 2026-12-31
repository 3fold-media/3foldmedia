import './EditorialGallery.css'

function ProjectCard({ project, index }) {
  return (
    <article
      className={`eg-project ${
        project.layout === 'featured'
          ? 'eg-project--featured'
          : ''
      }`}
      style={{
        '--eg-accent': project.accent || '#C4B5FD',
      }}
    >
      <div className="eg-image-wrapper">
        <img
          src={project.image}
          alt={project.alt}
          loading="lazy"
          decoding="async"
          className="eg-image"
        />

        <div className="eg-image-overlay" />

        <span className="eg-project-number">
          {String(index + 1).padStart(2, '0')}
        </span>

        <span className="eg-project-type">
          {project.type}
        </span>
      </div>

      <div className="eg-project-info">
        <div className="tw:flex tw:flex-wrap tw:items-center tw:gap-3">
          <span className="eg-category">
            {project.category}
          </span>

          <span className="eg-year">
            {project.year}
          </span>
        </div>

        <h3 className="eg-project-title">
          {project.title}
        </h3>

        <p className="eg-project-description">
          {project.description}
        </p>
      </div>
    </article>
  )
}

export default function EditorialGallery({
  content,
  projects = [],
  sectionId = 'work-preview',
}) {
  return (
    <section
      className="eg-gallery"
      id={sectionId}
      aria-labelledby={`${sectionId}-title`}
    >
      <div className="eg-container">

        <header className="eg-header" data-motion="fade-up" data-motion-duration="1.1">
          <div>
            <span className="eg-eyebrow">
              {content.eyebrow}
            </span>

            <h2
              className="eg-heading"
              id={`${sectionId}-title`}
            >
              {content.heading}
            </h2>
          </div>

          <p className="eg-intro">
            {content.description}
          </p>
        </header>

        <div className="eg-grid" data-motion="stagger" data-motion-stagger="0.18">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>

        <footer className="eg-footer">
          <p className="eg-disclaimer">
            {content.disclaimer}
          </p>

          {content.cta && (
            <a
              className="eg-cta"
              href={content.cta.href}
            >
              {content.cta.label}

              <span aria-hidden="true">
                ↗
              </span>
            </a>
          )}
        </footer>

      </div>
    </section>
  )
}