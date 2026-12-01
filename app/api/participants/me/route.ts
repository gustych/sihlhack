import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { eq } from 'drizzle-orm'
import { db, participants } from '@/lib/db'
import { getSession } from '@/lib/auth'
import { ensureNameSplitColumns } from '@/lib/db/ensure'

const profilePatchSchema = z.object({
  firstName: z.string().min(1).max(80).optional(),
  lastName: z.string().min(1).max(80).optional(),
  company: z.string().max(120).optional(),
  primaryRole: z.string().max(64).optional(),
  secondaryRole: z.string().max(64).optional(),
  skills: z.array(z.string().min(1).max(40)).max(10).optional(),
  lookingForTeam: z.boolean().optional(),
  teamName: z.string().max(120).optional(),
  bio: z.string().max(800).optional(),
  linkedinUrl: z.string().max(240).optional(),
  githubUrl: z.string().max(240).optional(),
})

function emptyToNull(v: string | undefined): string | null | undefined {
  if (v === undefined) return undefined
  const t = v.trim()
  return t.length ? t : null
}

export async function GET() {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })

  await ensureNameSplitColumns()

  const [participant] = await db
    .select({
      id: participants.id,
      email: participants.email,
      firstName: participants.firstName,
      lastName: participants.lastName,
      company: participants.company,
      primaryRole: participants.primaryRole,
      secondaryRole: participants.secondaryRole,
      skills: participants.skills,
      lookingForTeam: participants.lookingForTeam,
      teamName: participants.teamName,
      bio: participants.bio,
      linkedinUrl: participants.linkedinUrl,
      githubUrl: participants.githubUrl,
      registrationStatus: participants.registrationStatus,
      createdAt: participants.createdAt,
      updatedAt: participants.updatedAt,
    })
    .from(participants)
    .where(eq(participants.id, session.id))
    .limit(1)

  if (!participant) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })

  return NextResponse.json({ participant })
}

export async function PATCH(request: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })

  await ensureNameSplitColumns()

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const parsed = profilePatchSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid request', details: parsed.error.issues }, { status: 400 })
  }

  const p = parsed.data
  const nextFirst = p.firstName === undefined ? undefined : p.firstName.trim()
  const nextLast = p.lastName === undefined ? undefined : p.lastName.trim()
  const nextFullName =
    nextFirst === undefined && nextLast === undefined
      ? undefined
      : [nextFirst, nextLast].filter(Boolean).join(' ').trim() || null

  const nextSkills =
    p.skills === undefined ? undefined : p.skills.length ? Array.from(new Set(p.skills.map((s) => s.trim()).filter(Boolean))) : null

  const [updated] = await db
    .update(participants)
    .set({
      firstName: nextFirst,
      lastName: nextLast,
      name: nextFullName,
      company: emptyToNull(p.company),
      primaryRole: emptyToNull(p.primaryRole),
      secondaryRole: emptyToNull(p.secondaryRole),
      skills: nextSkills as any,
      lookingForTeam: p.lookingForTeam,
      teamName: emptyToNull(p.teamName),
      bio: emptyToNull(p.bio),
      linkedinUrl: emptyToNull(p.linkedinUrl),
      githubUrl: emptyToNull(p.githubUrl),
      updatedAt: new Date(),
    })
    .where(eq(participants.id, session.id))
    .returning({
      id: participants.id,
      email: participants.email,
      firstName: participants.firstName,
      lastName: participants.lastName,
      company: participants.company,
      primaryRole: participants.primaryRole,
      secondaryRole: participants.secondaryRole,
      skills: participants.skills,
      lookingForTeam: participants.lookingForTeam,
      teamName: participants.teamName,
      bio: participants.bio,
      linkedinUrl: participants.linkedinUrl,
      githubUrl: participants.githubUrl,
      registrationStatus: participants.registrationStatus,
      createdAt: participants.createdAt,
      updatedAt: participants.updatedAt,
    })

  return NextResponse.json({ participant: updated })
}
