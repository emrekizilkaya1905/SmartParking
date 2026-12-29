import type { Fault } from './components/FaultReport'
import { useState } from 'react'
import DashboardContent from './components/DashboardContent'
import Header from './components/Header'
import Sidebar, { type View } from './components/Sidebar'

export default function App() {
  const [active, setActive] = useState<View>('overview')

  const [faults, setFaults] = useState<Fault[]>([
    { id: 1, space: '14', description: 'Charging station out of order (short circuit).' },
  ])

  function resolveFault(id: number) {
    setFaults(current => current.filter(fault => fault.id !== id))
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 md:grid md:grid-cols-[16rem_1fr]">
      <Sidebar active={active} onSelect={setActive} />
      <main className="min-w-0 p-5 md:p-8 lg:p-12">
        <Header />

        <DashboardContent active={active} faults={faults} onResolve={resolveFault} />
      </main>
    </div>
  )
}
