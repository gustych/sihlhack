import { Card, CardContent } from '@/components/ui/Card'
import { Logo } from '@/components/ui/Logo'

export const metadata = {
  title: 'Anmeldung | sihlhack',
  description: 'Die Anmeldung für sihlhack ist geschlossen',
}

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-off-white py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <Logo size="xl" hackColor="black" />
          <h1 className="mt-4 font-display text-3xl font-bold text-brand-black">
            Anmeldung geschlossen
          </h1>
        </div>

        <Card>
          <CardContent className="pt-8 pb-8 text-center">
            <p className="font-mono text-historic-sepia">
              Für sihlhack nehmen wir derzeit keine Anmeldungen an.
            </p>
          </CardContent>
        </Card>

        <div className="mt-8 text-center">
          <p className="text-sm font-mono text-historic-sepia">
            Bereits registriert?{' '}
            <a href="/auth/login" className="text-sihl-red hover:underline">
              Hier anmelden
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
