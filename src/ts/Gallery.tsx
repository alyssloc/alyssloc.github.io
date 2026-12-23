import { useEffect, useRef, useState } from 'react'

type GalleryProps = {
  id?: string
  title: string
  projects: Record<string, string> | GalleryProject[]
}

type GalleryProject = {
  title: string
  url: string
  githubUrl?: string
  description?: string
}

type ProjectCardProps = {
  project: GalleryProject
}

const desktopPreviewWidth = 1280

function ProjectCard({ project }: ProjectCardProps) {
  const { title, url, githubUrl, description } = project
  const frameRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.3)

  useEffect(() => {
    const frame = frameRef.current
    if (!frame) return

    const observer = new ResizeObserver(([entry]) => {
      if (entry) setScale(entry.contentRect.width / desktopPreviewWidth)
    })

    observer.observe(frame)
    return () => observer.disconnect()
  }, [])

  return (
    <article className="project-card">
      <a
        className="preview-link"
        href={url}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${title}`}
      >
        <div className="preview-frame" ref={frameRef}>
          <iframe
            src={url}
            title={`Preview of ${title}`}
            loading="lazy"
            tabIndex={-1}
            aria-hidden="true"
            style={{ transform: `scale(${scale})` }}
          />
          <span className="preview-overlay" aria-hidden="true">
            Open Project
          </span>
        </div>
      </a>
      <a className="project-title" href={url} target="_blank" rel="noreferrer">
        <span>{title}</span>
      </a>
      {description && <p className="project-description">{description}</p>}
      {githubUrl && (
        <a
          className="project-source"
          href={githubUrl}
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>
      )}
    </article>
  )
}

export default function Gallery({ id, title, projects }: GalleryProps) {
  const projectEntries = Array.isArray(projects)
    ? projects
    : Object.entries(projects).map(([title, url]) => ({ title, url }))
  const headingId = `${title.toLowerCase().replaceAll(' ', '-')}-heading`

  return (
    <section id={id} className="project-group" aria-labelledby={headingId}>
      <div className="group-heading">
        <h3 id={headingId}>
          {id ? (
            <a className="section-anchor" href={`#${id}`}>
              {title}
            </a>
          ) : (
            title
          )}
        </h3>
      </div>
      <div className="project-grid">
        {projectEntries.map((project) => (
          <ProjectCard key={project.url} project={project} />
        ))}
      </div>
    </section>
  )
}