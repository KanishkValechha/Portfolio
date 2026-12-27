import type { ReactNode } from 'react'

export interface ExternalLink {
  label: string
  url: string
}

export interface Internship {
  company: string
  role: string
  shortRole: string
  period: string
  summary: string
  link: ExternalLink
}

export interface Fact {
  title: string
  detail: string
  /** The measured result, shown in bold after the detail. */
  figure?: string
  /** A smaller line under the detail. */
  note?: ReactNode
  url?: string
}

export interface FactSection {
  title: string
  facts: Fact[]
}

export interface Project {
  id: string
  name: string
  summary: string
  /** A still of the project. It is also the video's poster. */
  image: string
  video?: string
  mediaDescription: string
  links: ExternalLink[]
}

export interface PullRequest {
  title: string
  url: string
  status: 'merged' | 'open' | 'closed'
}
