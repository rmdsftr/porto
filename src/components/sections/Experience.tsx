import Chapter from '../Chapter'
import { profile } from '../../data/profile'
import type { TimelineItem } from '../../types/profile'

function ExperienceEntry({ item }: { item: TimelineItem }) {
  return (
    <article className="entry">
      <div className="entry-head">
        <h4 className="entry-title">{item.title}</h4>
        <span className="entry-leader" aria-hidden="true" />
        <p className="entry-period">{item.period}</p>
      </div>
      <p className="entry-place">{item.place}</p>
      {item.description && <p className="entry-description">{item.description}</p>}
    </article>
  )
}

function RecordGroup({ title, items }: { title: string; items: TimelineItem[] }) {
  return (
    <div>
      <h3 className="category-title">{title}</h3>
      {items.map((item) => (
        <article key={`${item.title}-${item.period}`} className="record">
          <p className="entry-period">{item.period}</p>
          <h4 className="entry-title">{item.title}</h4>
          <p className="entry-place">{item.place}</p>
          {item.description && <p className="entry-description">{item.description}</p>}
        </article>
      ))}
    </div>
  )
}

export default function Experience() {
  return (
    <Chapter id="journey" subtitle="Experience, Education & Organization">
      <div className="chronicle">
        <h3 className="category-title">Experience</h3>
        {profile.experiences.map((item) => (
          <ExperienceEntry key={`${item.title}-${item.period}`} item={item} />
        ))}

        <div className="chronicle-records">
          <RecordGroup title="Education" items={profile.education} />
          {profile.organizations && profile.organizations.length > 0 && (
            <RecordGroup title="Organization" items={profile.organizations} />
          )}
        </div>
      </div>
    </Chapter>
  )
}
