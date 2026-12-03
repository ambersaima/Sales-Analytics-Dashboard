import { Clock3, ArrowRight, Download } from 'lucide-react'

export default function Transactions({ transactions, onViewAll, onExport, expanded }) {
  return <section className="panel min-w-0">
    <div className="mb-4 flex items-center justify-between gap-3">
      <h2 className="flex items-center gap-2.5 text-lg font-bold text-slate-900"><Clock3 className="text-blue-600" size={22}/>Recent Transactions</h2>
      <div className="flex items-center gap-3"><button onClick={onExport} className="flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-blue-700"><Download size={15}/> CSV</button><button onClick={onViewAll} className="flex shrink-0 items-center gap-1 text-sm font-semibold text-blue-700 hover:text-blue-900">{expanded ? 'Show Less' : 'View All'} <ArrowRight size={17}/></button></div>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full min-w-[600px] text-left text-sm">
        <thead><tr className="bg-slate-50 text-slate-600"><th className="rounded-l-lg px-3 py-3 font-semibold">Customer</th><th className="px-3 py-3 font-semibold">Product</th><th className="px-3 py-3 font-semibold">Amount</th><th className="px-3 py-3 font-semibold">Status</th><th className="rounded-r-lg px-3 py-3 font-semibold">Date</th></tr></thead>
        <tbody>{transactions.map((t,i)=><tr key={`${t.customer}-${i}`} className="border-b border-slate-100 last:border-0">
          <td className="whitespace-nowrap px-3 py-3"><div className="flex items-center gap-3"><span className={`avatar avatar-${i%4}`}>{t.initials}</span><span className="font-medium text-slate-800">{t.customer}</span></div></td>
          <td className="whitespace-nowrap px-3 py-3 text-slate-700">{t.product}</td>
          <td className="px-3 py-3 font-semibold text-slate-800">{new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(t.amount)}</td>
          <td className="px-3 py-3"><span className={`status status-${t.status.toLowerCase()}`}>{t.status}</span></td>
          <td className="whitespace-nowrap px-3 py-3 text-slate-600">{t.date}</td>
        </tr>)}</tbody>
      </table>
      {transactions.length === 0 && <p className="py-8 text-center text-sm text-slate-500">No transactions available for this period.</p>}
    </div>
  </section>
}