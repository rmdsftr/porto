import { profile } from '../../data/profile'
import type { SkillGroup } from '../../types/profile'

function IndexList({ items }: { items: string[] }) {
  return (
    <ul className="index-list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

export function SkillEntry({ group }: { group: SkillGroup }) {
  return (
    <>
      <h3 className="category-title">{group.category}</h3>
      <IndexList items={group.items} />
    </>
  )
}

export function ReadingCard() {
  return (
    <div className="reading-card">
      <h3 className="category-title">Currently reading</h3>
      <IndexList items={profile.exploring ?? []} />
    </div>
  )
}
