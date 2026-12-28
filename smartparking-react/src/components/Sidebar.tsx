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
      className="bg-slate-950 p-4 text-white md:py-8"
      aria-label="Main navigation"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-lg font-bold tracking-tight">
          SmartParking Admin
        </span>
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
        className={`mt-5 space-y-2 md:block ${open ? 'block' : 'hidden'}`}
      >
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
    </nav>
  );
}
