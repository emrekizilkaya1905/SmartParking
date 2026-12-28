import type { View } from './Sidebar'

type DashboardContentProps = {
  active: View
}

export default function DashboardContent({ active }: DashboardContentProps) {
  return (
    <>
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
    </>
  )
}
