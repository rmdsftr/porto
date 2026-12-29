export type ProjectStatus = 'In Production' | 'On Going' | 'On Maintenance' | 'Finished'

export type Repo = {
  name: string
  tech: string[]
  architecture: string
  url?: string
}

export type Preview = { type: 'image'; src: string } | { type: 'clip'; src: string; poster: string }

export type ProjectDetail = {
  appName?: string
  overview?: string
  repos: Repo[]
  features: string[]
  previews?: Preview[]
  sourceNote?: string
}

export type Project = {
  slug: string
  title: string
  description: string
  tags: string[]
  status?: ProjectStatus
  detail?: ProjectDetail
}
