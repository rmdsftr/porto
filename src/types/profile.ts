import type { IconName } from '../components/Icon'

export type Social = {
  label: string
  url: string
  icon: IconName
}

export type Status = {
  label: string
  place?: string
  url?: string
}

export type SkillGroup = {
  category: string
  items: string[]
}

export type TimelineItem = {
  title: string
  place: string
  period: string
  description?: string
}

export type ThemeSong = {
  title: string
  artist: string
  previewUrl: string
  trackUrl: string
}

export type Library = {
  label: string
  volume: string
  title: string
  description: string
  topics: string[]
}

export type Profile = {
  name: string
  nickname: string
  role: string
  focus?: string
  tagline: string
  library: Library
  location: string
  locationNote?: string
  photo: string
  cvUrl: string
  email: string
  status?: Status
  socials: Social[]
  skills: SkillGroup[]
  exploring?: string[]
  experiences: TimelineItem[]
  education: TimelineItem[]
  organizations?: TimelineItem[]
  contactText: string
  themeSong?: ThemeSong
}
