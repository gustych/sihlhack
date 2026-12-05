import type { Participant } from '@/lib/db/schema'

export type ParticipantStatus = 'pending' | 'paid' | 'registered' | 'confirmed' | 'refunded'

export interface SessionUser {
  id: string
  email: string
  firstName: string | null
  lastName: string | null
  registrationStatus: string
}

export interface ParticipantProfile {
  id: string
  email: string
  firstName: string | null
  lastName: string | null
  company: string | null
  primaryRole: string | null
  secondaryRole: string | null
  skills: string[] | null
  lookingForTeam: boolean | null
  teamName: string | null
  bio: string | null
  linkedinUrl: string | null
  githubUrl: string | null
  registrationStatus: string
  createdAt: string
  updatedAt: string
}

export interface SessionData {
  user: SessionUser | null
  isLoading: boolean
  isAuthenticated: boolean
}

export type { Participant }
