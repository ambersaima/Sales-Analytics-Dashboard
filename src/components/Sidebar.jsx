import { LayoutDashboard, BarChart3, Package, Users, Settings, TrendingUp, Menu, X } from 'lucide-react'

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard },
  { label: 'Analytics', icon: BarChart3 },
  { label: 'Products', icon: Package },
  { label: 'Customers', icon: Users },
  { label: 'Settings', icon: Settings },
]

export default function Sidebar({ active, setActive, open, setOpen, onUpgrade }) {
  return (
    <>
      {open && <button aria-label="Close menu overlay" className="fixed inset-0 z-30 bg-slate-900/30 lg:hidden" onClick={() => setOpen(false)} />}
      <aside className={`sidebar fixed inset-y-0 left-0 z-40 flex w-[248px] flex-col border-r border-slate-100 bg-white px-5 py-6 transition-transform lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="mb-12 flex items-center justify-between px-2">
          <div className="flex items-center gap-2.5">
            <div className="brand-mark">N</div>
            <span className="text-[21px] font-extrabold tracking-tight text-slate-900">Nexolabs</span>
          </div>
          <button className="lg:hidden" onClick={() => setOpen(false)} aria-label="Close navigation"><X size={20}/></button>
        </div>
        <nav className="space-y-2">
          {navItems.map(({ label, icon: Icon }) => (
            <button key={label} onClick={() => { setActive(label); setOpen(false) }} className={`nav-link ${active === label ? 'nav-link-active' : ''}`}>
              <Icon size={21} strokeWidth={2.2}/><span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="mt-auto">
          <div className="promo-card">
            <TrendingUp size={30} className="mb-4 text-blue-600"/>
            <h3 className="font-bold text-slate-900">Grow Your Business</h3>
            <p className="mt-2 text-sm leading-5 text-slate-600">Track performance and boost sales.</p>
            <button onClick={onUpgrade} className="mt-4 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700">Upgrade Plan</button>
          </div>
          <p className="mt-8 px-1 text-xs text-slate-500">© 2026 Nexolabs</p>
        </div>
      </aside>
    </>
  )
}

export function MobileMenuButton({ onClick }) {
  return <button onClick={onClick} className="rounded-xl border border-slate-200 bg-white p-2 lg:hidden" aria-label="Open menu"><Menu size={20}/></button>
}