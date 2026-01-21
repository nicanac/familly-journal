import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function Home() {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start text-center sm:text-left">
        <h1 className="text-4xl font-bold tracking-tight">Family Journal</h1>
        <p className="text-xl text-muted-foreground">Keep your family memories, plans, and dreams in one place.</p>

        <div className="flex gap-4 items-center flex-col sm:flex-row">
          <Link href="/login">
            <Button size="lg">Get Started</Button>
          </Link>
          <Button variant="outline" size="lg">Learn More</Button>
        </div>
      </main>
      <footer className="row-start-3 flex gap-6 flex-wrap items-center justify-center">
        <span className="text-sm text-muted-foreground">© 2026 Personal Journal</span>
      </footer>
    </div>
  )
}
