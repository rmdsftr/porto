import { Link } from 'react-router'
import BookCover from '../BookCover'
import Chips from '../Chips'
import Icon from '../Icon'
import { rememberPlace } from '../book/place'
import { volumeLabel } from '../../data/project'
import type { Project } from '../../types/project'

type VolumeProps = {
  project: Project
  index: number
}

export default function Volume({ project, index }: VolumeProps) {
  const linkContent = (
    <>
      VIEW PROJECT DETAIL
      <Icon name="arrowRight" size={16} />
    </>
  )

  return (
    <article className="volume">
      <BookCover index={index} title={project.title} />
      <div className="volume-heading">
        <span className="meta-label">{volumeLabel(index)}</span>
        <h3 className="volume-title">{project.title}</h3>
        {project.status && <span className="chip">{project.status}</span>}
      </div>
      <div className="volume-body">
        <p className="volume-description">{project.description}</p>
        <Chips items={project.tags} label="Tech stack" />

        {project.detail ? (
          <Link
            to={`/projects/${project.slug}`}
            className="volume-link"
            onClick={() => rememberPlace(project.slug, 'projects')}
          >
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
