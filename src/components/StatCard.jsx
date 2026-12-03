import { ArrowUpRight, ShoppingCart, ReceiptText, Users, CircleDollarSign } from 'lucide-react'

const icons = {
  sales: ShoppingCart,
  orders: ReceiptText,
  customers: Users,
  revenue: CircleDollarSign,
}
const styles = {
  sales: 'bg-blue-50 text-blue-600',
  orders: 'bg-violet-50 text-violet-600',
  customers: 'bg-emerald-50 text-emerald-600',
  revenue: 'bg-amber-50 text-amber-600',
}

export default function StatCard({ type, title, value, growth }) {
  const Icon = icons[type]
  return (
    <article className="stat-card">
      <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${styles[type]}`}><Icon size={27} strokeWidth={2.2}/></div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <p className="mt-1 truncate text-[25px] font-extrabold tracking-tight text-slate-900">{value}</p>
        <p className="mt-1 flex items-center gap-1 text-sm font-semibold text-emerald-600"><ArrowUpRight size={16}/> {growth} <span className="font-normal text-slate-400">vs previous period</span></p>
      </div>
      <div className="hidden h-12 w-20 items-end gap-1 sm:flex" aria-hidden="true">
        {[30,42,35,55,48,68,60,85].map((h,i)=><span key={i} className={`w-2 rounded-t-full ${type==='orders'?'bg-violet-300':type==='customers'?'bg-emerald-300':type==='revenue'?'bg-amber-300':'bg-blue-300'}`} style={{height:`${h}%`}}/>)}
      </div>
    </article>
  )
}