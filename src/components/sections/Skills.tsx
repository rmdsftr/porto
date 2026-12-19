import Chapter from '../Chapter'
import { profile } from '../../data/profile'

export default function Skills() {
  return (
    <Chapter id="skills" subtitle="Tech stack and tools" raised>
      <div className="index-grid">
        {profile.skills.map((group) => (
          <div key={group.category}>
            <h3 className="category-title">{group.category}</h3>
            <ul className="index-list">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}

        {profile.exploring && profile.exploring.length > 0 && (
          <div className="reading-card">
            <h3 className="category-title">Currently reading</h3>
            <ul className="index-list">
              {profile.exploring.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Chapter>
  )
}
