import type { ReactNode } from 'react'
import ChapterHead from '../ChapterHead'
import FrontCover from './FrontCover'
import About from '../sections/About'
import Contact from '../sections/Contact'
import Contents from '../sections/Contents'
import TimelineEntry from '../sections/Experience'
import Volume from '../sections/Projects'
import { ReadingCard, SkillEntry } from '../sections/Skills'
import { profile } from '../../data/profile'
import { projects } from '../../data/project'
import type { ChapterId } from '../../data/navigation'
import type { TimelineItem } from '../../types/profile'

export type Block = {
  id: string
  chapter: 'cover' | 'contents' | ChapterId
  content: ReactNode
  plate?: boolean
}

const timeline = (heading: string, items: TimelineItem[] = []): Block[] =>
  items.map((item, i) => ({
    id: `${heading}-${i}`,
    chapter: 'journey',
    content: <TimelineEntry item={item} heading={i === 0 ? heading : undefined} />,
  }))

export const cover: Block = { id: 'cover', chapter: 'cover', content: <FrontCover /> }

export const blocks: Block[] = [
  { id: 'contents', chapter: 'contents', content: <Contents />, plate: true },
  { id: 'about', chapter: 'about', content: <About />, plate: true },

  { id: 'skills', chapter: 'skills', content: <ChapterHead id="skills" subtitle="Tech stack and tools" />, plate: true },
  ...profile.skills.map(
    (group): Block => ({ id: group.category, chapter: 'skills', content: <SkillEntry group={group} /> }),
  ),
  ...(profile.exploring?.length ? [{ id: 'exploring', chapter: 'skills', content: <ReadingCard /> } as const] : []),

  {
    id: 'journey',
    chapter: 'journey',
    content: <ChapterHead id="journey" subtitle="Experience, Education & Organization" />,
    plate: true,
  },
  ...timeline('Experience', profile.experiences),
  ...timeline('Education', profile.education),
  ...timeline('Organization', profile.organizations),

  {
    id: 'projects',
    chapter: 'projects',
    content: <ChapterHead id="projects" subtitle="Featured projects" />,
    plate: true,
  },
  ...projects.map(
    (project, i): Block => ({
      id: project.slug,
      chapter: 'projects',
      content: <Volume project={project} index={i} />,
    }),
  ),

  { id: 'contact', chapter: 'contact', content: <Contact />, plate: true },
]

export const isChapter = (id: string) => blocks.some((block) => block.chapter === id)
