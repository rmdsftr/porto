import { useEffect } from 'react'
import { Link, useParams } from 'react-router'
import BookCover from '../components/BookCover'
import Bookmark from '../components/Bookmark'
import Chips from '../components/Chips'
import Icon from '../components/Icon'
import PreviewSlider from '../components/PreviewSlider'
import NotFound from './not-found'
import { projects } from '../data/project'

export default function ProjectPage() {
  const { slug } = useParams()
  const index = projects.findIndex((p) => p.slug === slug)
  const project = projects[index]

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [slug])

  if (!project?.detail) {
    return (
      <NotFound
        title="Project not found"
        message="This project doesn't exist or its detail page isn't ready yet."
      />
    )
  }

  const { detail } = project
  const sourceLinks = detail.repos.filter((repo) => repo.url)

  return (
    <article className="project-page">
      <div className="container">
        <Link to="/#projects" className="back-link">
          <Icon name="arrowLeft" size={16} />
          Back to projects
        </Link>

        <div className="sheet paper">
          <Bookmark chapter="projects" />
          <header className="project-header">
            <BookCover index={index} title={project.title} />
            <div className="project-heading">
              <div className="meta-row">
                <p className="meta-label">Project</p>
                {project.status && <span className="chip">{project.status}</span>}
              </div>
              <h1 className="project-title">{project.title}</h1>
              {detail.appName && (
                <p className="project-app">
                  App name <strong>{detail.appName}</strong>
                </p>
              )}
              <p className="project-lead">{detail.overview ?? project.description}</p>
            </div>
          </header>

          <section className="project-block">
            <h2>Repositories</h2>
            <div className="repos">
              {detail.repos.map((repo) => (
                <div key={repo.name} className="repo">
                  <h3>{repo.name}</h3>
                  <dl>
                    <dt>Architecture</dt>
                    <dd>{repo.architecture}</dd>
                    <dt>Tech stack</dt>
                    <dd>
                      <Chips items={repo.tech} label="Tech stack" />
                    </dd>
                  </dl>
                </div>
              ))}
            </div>
          </section>

          <section className="project-block">
            <h2>Key Contributions</h2>
            <ul className="features">
              {detail.features.map((feature) => (
                <li key={feature}>
                  <Icon name="check" size={18} />
                  {feature}
                </li>
              ))}
            </ul>
          </section>

          {detail.previews && detail.previews.length > 0 && (
            <section className="project-block">
              <h2>Preview</h2>
              <PreviewSlider previews={detail.previews} label={detail.appName ?? project.title} />
            </section>
          )}

          {(sourceLinks.length > 0 || detail.sourceNote) && (
            <section className="project-block">
              <h2>Source Code</h2>
              {sourceLinks.length > 0 && (
                <div className="source-links">
                  {sourceLinks.map((repo) => (
                    <a key={repo.name} href={repo.url} target="_blank" rel="noreferrer" className="outline-btn">
                      <Icon name="github" size={18} />
                      {repo.name}
                    </a>
                  ))}
                </div>
              )}
              {detail.sourceNote && (
                <p className="source-note">
                  <Icon name="lock" size={16} />
                  {detail.sourceNote}
                </p>
              )}
            </section>
          )}
        </div>
      </div>
    </article>
  )
}
