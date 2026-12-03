import { Bar, Line, Doughnut } from 'react-chartjs-2'
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement, LineElement,
  ArcElement, Tooltip, Legend, Filler,
} from 'chart.js'
import { BarChart3, TrendingUp, PieChart } from 'lucide-react'

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, ArcElement, Tooltip, Legend, Filler)

const commonOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: { backgroundColor: '#101828', padding: 11, titleFont: { family: 'DM Sans' }, bodyFont: { family: 'DM Sans' }, callbacks: { label: context => `${context.dataset.label}: ${new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(context.parsed.y)}` } },
  },
  scales: {
    x: { grid: { display: false }, border: { display: false }, ticks: { color: '#475569', font: { family: 'DM Sans', size: 12 } } },
    y: { beginAtZero: true, border: { display: false, dash: [4, 4] }, grid: { color: '#e9edf5' }, ticks: { color: '#475569', font: { family: 'DM Sans', size: 12 }, callback: value => value === 0 ? '₹0' : value >= 100000 ? `₹${(value/100000).toFixed(value%100000===0?0:1)}L` : `₹${Math.round(value/1000)}k` } },
  },
}

function Panel({ title, icon: Icon, legend, children, className = '' }) {
  return <section className={`panel ${className}`}>
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <h2 className="flex items-center gap-2.5 text-lg font-bold text-slate-900"><Icon className="text-blue-600" size={23}/>{title}</h2>
      {legend && <span className="flex items-center gap-2 text-sm text-slate-600"><i className="h-2.5 w-2.5 rounded-full bg-blue-600"/>{legend}</span>}
    </div>
    {children}
  </section>
}

export function SalesBarChart({ months }) {
  const data = { labels: months.map(m => m.month), datasets: [{ label: 'Sales', data: months.map(m => m.sales), backgroundColor: '#1765e8', hoverBackgroundColor: '#0f55ce', borderRadius: 6, borderSkipped: false, maxBarThickness: 54 }] }
  return <Panel title="Sales Overview" icon={BarChart3} legend="Sales"><div className="chart-wrap"><Bar data={data} options={commonOptions}/></div></Panel>
}

export function RevenueLineChart({ months }) {
  const data = { labels: months.map(m => m.month), datasets: [{ label: 'Revenue', data: months.map(m => m.revenue), borderColor: '#1765e8', backgroundColor: 'rgba(23,101,232,.12)', fill: true, tension: .35, borderWidth: 2.5, pointRadius: 4, pointHoverRadius: 6, pointBackgroundColor: '#fff', pointBorderColor: '#1765e8', pointBorderWidth: 2 }] }
  return <Panel title="Monthly Revenue" icon={TrendingUp} legend="Revenue"><div className="chart-wrap"><Line data={data} options={commonOptions}/></div></Panel>
}

export function CategoryChart({ months }) {
  const keys = ['Electronics', 'Fashion', 'Home & Living', 'Others']
  const totals = keys.map(key => months.reduce((sum, month) => sum + (month.categories[key] || 0), 0))
  const total = totals.reduce((a,b)=>a+b,0) || 1
  const data = { labels: keys, datasets: [{ data: totals.map(v => +(v/total*100).toFixed(1)), backgroundColor: ['#1765e8','#7438d5','#f6a623','#2dcc9a'], borderWidth: 0, hoverOffset: 7 }] }
  return <Panel title="Product Distribution" icon={PieChart}>
    <div className="flex flex-col items-center gap-5 sm:flex-row sm:justify-around">
      <div className="relative h-[205px] w-[205px] shrink-0">
        <Doughnut data={data} options={{ responsive:true, maintainAspectRatio:false, cutout:'68%', plugins:{legend:{display:false},tooltip:{callbacks:{label:ctx=>`${ctx.label}: ${ctx.parsed}%`}}} }}/>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"><strong className="text-2xl text-slate-900">{months.reduce((s,m)=>s+m.orders,0).toLocaleString()}</strong><span className="text-xs text-slate-500">Orders</span></div>
      </div>
      <div className="w-full max-w-[210px] space-y-3">
        {keys.map((key,i)=><div key={key} className="flex items-center justify-between gap-3 text-sm"><span className="flex items-center gap-2 text-slate-600"><i className="h-3 w-3 rounded-full" style={{backgroundColor:data.datasets[0].backgroundColor[i]}}/>{key}</span><b className="text-slate-900">{data.datasets[0].data[i]}%</b></div>)}
      </div>
    </div>
  </Panel>
}