import { Link } from 'react-router'
import BookCover from '../BookCover'
import Chapter from '../Chapter'
import Chips from '../Chips'
import Icon from '../Icon'
import { projects, volumeLabel } from '../../data/project'
import type { Project } from '../../types/project'

function rememberProjectsSection() {
  window.history.replaceState(window.history.state, '', '#projects')
}

function Volume({ project, index }: { project: Project; index: number }) {
  const linkContent = (
    <>
      VIEW PROJECT DETAIL
      <Icon name="arrowRight" size={16} />
    </>
  )

  return (
    <article className="volume">
      <BookCover index={index} title={project.title} />

      <div className="volume-body">
        <div className="meta-row">
          <span className="meta-label">{volumeLabel(index)}</span>
          {project.status && <span className="chip">{project.status}</span>}
        </div>
        <h3 className="volume-title">{project.title}</h3>
        <p className="volume-description">{project.description}</p>
        <Chips items={project.tags} label="Tech stack" />

        {project.detail ? (
          <Link to={`/projects/${project.slug}`} className="volume-link" onClick={rememberProjectsSection}>
            {linkContent}
          </Link>
        ) : (
          <span className="volume-link" aria-disabled="true" title="Coming soon">
            {linkContent}
          </span>
        )}
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <Chapter id="projects" subtitle="Featured projects" raised>
      <div>
        {projects.map((project, i) => (
          <Volume key={project.slug} project={project} index={i} />
        ))}
      </div>
    </Chapter>
  )
}
