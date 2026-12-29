import { useState } from 'react';

const tabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'camera', label: 'Camera views' },
  { id: 'price', label: 'Pricing settings' },
] as const;

export type View = (typeof tabs)[number]['id'];

type SidebarProps = {
  active: View;
  onSelect: (view: View) => void;
};

export default function Sidebar({ active, onSelect }: SidebarProps) {
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="flex flex-col bg-slate-950 p-4 text-white md:sticky md:top-0 md:h-dvh md:overflow-y-auto md:py-8"
      aria-label="Main navigation"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <img src="/parkora.svg" alt="" width="40" height="40" />
          <div>
            <span className="block text-xl font-bold tracking-tight">Parkora AB</span>
            <span className="block text-xs text-slate-300">SmartParking Admin</span>
          </div>
        </div>
        <button
          type="button"
          className="cursor-pointer rounded-lg border border-slate-500 px-3 py-2 hover:bg-slate-800 md:hidden"
          aria-controls="menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          Menu
        </button>
      </div>

      {/* Always show the sidebar on desktop. */}
      <div
        id="menu"
        className={`mt-5 md:flex md:flex-1 md:flex-col ${open ? 'block' : 'hidden'}`}
      >
        <div className="space-y-2">
          {tabs.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              id={`${id}-tab`}
              aria-controls={id}
              aria-pressed={active === id}
              onClick={() => onSelect(id)}
              className="block w-full cursor-pointer rounded-lg px-4 py-3 text-left font-medium text-slate-200 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 aria-pressed:bg-blue-700 aria-pressed:text-white"
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-auto px-2 pt-8">
          <p className="text-sm font-semibold">Parkora AB</p>
          <p className="mt-1 text-xs leading-5 text-slate-300">
            Smarter Parking.<br />
            Simpler Management.
          </p>
          <div className="mt-5 flex items-center gap-3 border-t border-slate-700 pt-5">
            <span aria-hidden="true" className="grid size-10 place-items-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-800">
              EK
            </span>
            <div>
              <p className="text-sm font-semibold">Emre K.</p>
              <p className="text-xs text-slate-300">Administrator</p>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
