import { useRef } from 'react'
import FaultReport, { type Fault } from './FaultReport'
import ParkingTable from './ParkingTable'
import StatCard from './StatCard'
import type { View } from './Sidebar'

type DashboardContentProps = {
  active: View
  faults: Fault[]
  onResolve: (id: number) => void
}

export default function DashboardContent({ active, faults, onResolve }: DashboardContentProps) {
  const issuesHeading = useRef<HTMLHeadingElement>(null)

  function handleResolve(id: number) {
    // The trigger disappears when the report is removed.
    issuesHeading.current?.focus()
    onResolve(id)
  }

  return (
    <>
      <section id="overview" aria-labelledby="overview-tab" hidden={active !== 'overview'}>
        <h2 className="text-xl font-semibold">Overview</h2>
        {/* Stack the cards until there is room for three columns. */}
        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          <StatCard title="Revenue today" value="4 500 kr" />
          <StatCard title="Current occupancy" value="87%" />
          <StatCard
            title="Reported spaces"
            value={String(faults.length)}
            badge={faults.length > 0 ? 'Action required' : undefined}
          />
        </div>
        <ParkingTable />
        <section className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
          <h3 ref={issuesHeading} tabIndex={-1} className="text-lg font-semibold">Open issues</h3>
          <div aria-live="polite">
            {faults.length === 0 ? (
              <p className="mt-2 text-slate-600">No open issues.</p>
            ) : (
              <ul className="divide-y divide-slate-200">
                {faults.map(fault => (
                  <FaultReport key={fault.id} fault={fault} onResolve={handleResolve} />
                ))}
              </ul>
            )}
          </div>
        </section>
      </section>
      <section id="camera" aria-labelledby="camera-tab" hidden={active !== 'camera'}>
        <h2 className="text-xl font-semibold">Camera views</h2>
        <p className="mt-2 text-slate-600">No cameras are connected.</p>
      </section>
      <section id="price" aria-labelledby="price-tab" hidden={active !== 'price'}>
        <h2 className="text-xl font-semibold">Pricing settings</h2>
        <p className="mt-2 text-slate-600">No rates have been set.</p>
      </section>
    </>
  )
}
