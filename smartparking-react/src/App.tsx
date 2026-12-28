import { useState } from 'react'
import Sidebar, { type View } from './components/Sidebar'

export default function App() {
  const [active, setActive] = useState<View>('overview')

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 md:grid md:grid-cols-[16rem_1fr]">
      <Sidebar active={active} onSelect={setActive} />
      <main className="min-w-0 p-5 md:p-8 lg:p-12">
        <header className="mb-6 border-b border-slate-200 pb-5">
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Level A – Status</h1>
        </header>

        <section id="overview" aria-labelledby="overview-tab" hidden={active !== 'overview'}>
          <h2 className="text-xl font-semibold">Overview</h2>
        </section>
        <section id="camera" aria-labelledby="camera-tab" hidden={active !== 'camera'}>
          <h2 className="text-xl font-semibold">Camera views</h2>
          <p className="mt-2 text-slate-600">No cameras are connected.</p>
        </section>
        <section id="price" aria-labelledby="price-tab" hidden={active !== 'price'}>
          <h2 className="text-xl font-semibold">Pricing settings</h2>
          <p className="mt-2 text-slate-600">No rates have been set.</p>
        </section>
      </main>
    </div>
  )
}
