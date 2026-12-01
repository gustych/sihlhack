'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { useSession } from '@/hooks/useSession'

const SNACKATHONS = [
  {
    id: 'april-2026',
    name: 'April 2026',
    subtitle: 'Sihl-Sim API (Pilot #1)',
    date: 'April 2026',
    duration: '18h',
    location: 'Zürich (Ort folgt)',
    seats: '10-20 Plätze',
  },
  {
    id: 'mai-2026',
    name: 'Mai 2026',
    subtitle: 'Sihl-Sim API (Pilot #2)',
    date: 'Mai 2026',
    duration: '18h',
    location: 'Zürich (Ort folgt)',
    seats: '10-20 Plätze',
  },
  {
    id: 'historik-hack',
    name: 'Historik Hack',
    subtitle: 'Historisches Archiv (Online)',
    date: '2-4 Wochen vor Event',
    duration: 'Asynchron',
    location: 'Online',
    seats: 'Offen',
  },
] as const

export default function SnackathonsPage() {
  const { isAuthenticated, user } = useSession()

  return (
    <div className="min-h-screen bg-off-white flex flex-col">
      <Header />

      <main className="flex-1">
        <section className="relative bg-brand-black text-white py-16 overflow-hidden">
          <Image
            src="/images/snackathon_night_action.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-40"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-brand-black/60" />
          <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="inline-block px-4 py-2 bg-thermal-orange/20 border border-thermal-orange/40 rounded-full mb-6">
              <span className="font-mono text-sm text-thermal-orange uppercase tracking-wide">
                Anmeldung geschlossen
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold">Snackathons</h1>
            <p className="mt-4 text-lg font-mono text-gray-300">
              3 Events: 2 Pilot-Events (Sihl-Sim API) + 1 Online Historik Hack (Archiv).
            </p>
            <div className="mt-6 flex items-center gap-4 flex-wrap">
              <Link href="/dashboard" className="text-sm font-mono text-grid-green hover:underline">
                {isAuthenticated ? 'Zum Dashboard' : 'Login / Dashboard'}
              </Link>
              {user?.email && (
                <span className="text-xs font-mono text-gray-400">
                  Eingeloggt als {user.email}
                </span>
              )}
            </div>
          </div>
        </section>

        <section className="py-10">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Snackathons</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {SNACKATHONS.map((s) => (
                    <div key={s.id} className="border border-historic-sepia/20 rounded-lg p-4 bg-white">
                      <div className="font-display font-semibold text-brand-black">
                        {s.name}: {s.subtitle}
                      </div>
                      <div className="mt-1 text-sm font-mono text-historic-sepia">
                        {s.date} · {s.duration} · {s.location} · {s.seats}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="text-sm font-mono text-historic-sepia">
                  Für die Snackathons nehmen wir derzeit keine Anmeldungen an.
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
