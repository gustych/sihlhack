import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { db, historicalData } from '@/lib/db'
import { eq } from 'drizzle-orm'

// File uploads are closed; this route only lists a company's existing uploads.

// GET /api/upload - List company uploads
export async function GET() {
  const cookieStore = await cookies()
  const session = cookieStore.get('company_session')?.value

  if (!session) {
    return NextResponse.json({ error: 'Nicht authentifiziert' }, { status: 401 })
  }

  let companyId: string
  try {
    const payload = JSON.parse(Buffer.from(session, 'base64url').toString())
    if (payload.exp < Date.now()) {
      return NextResponse.json({ error: 'Sitzung abgelaufen' }, { status: 401 })
    }
    companyId = payload.companyId
  } catch {
    return NextResponse.json({ error: 'Ungültige Sitzung' }, { status: 401 })
  }

  const uploads = await db
    .select()
    .from(historicalData)
    .where(eq(historicalData.companyId, companyId))
    .orderBy(historicalData.createdAt)

  return NextResponse.json({ uploads })
}
