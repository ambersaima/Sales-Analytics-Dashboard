import { useMemo, useState } from 'react'
import html2canvas from 'html2canvas'
import { jsPDF } from 'jspdf'
import * as XLSX from 'xlsx'
import { Search, Bell, ChevronDown, CalendarDays, Download, Moon, Sun, X, Check, SlidersHorizontal, LogOut, IndianRupee, UserPlus, Trash2, FileDown, FileImage, FileSpreadsheet, FileText } from 'lucide-react'
import Sidebar, { MobileMenuButton } from './components/Sidebar'
import StatCard from './components/StatCard'
import { SalesBarChart, RevenueLineChart, CategoryChart } from './components/Charts'
import Transactions from './components/Transactions'
import Login from './components/Login'
import data from './data/dashboardData.json'

const products = [
  { id:'PR-101', name:'boAt Airdopes 141', category:'Electronics', price:1299, stock:42, sold:186 },
  { id:'PR-102', name:'Noise ColorFit Smartwatch', category:'Electronics', price:2499, stock:28, sold:154 },
  { id:'PR-103', name:'Portronics SoundDrum Speaker', category:'Electronics', price:1899, stock:16, sold:121 },
  { id:'PR-104', name:'Portronics Laptop Stand', category:'Home & Living', price:799, stock:63, sold:98 },
  { id:'PR-105', name:'Campus Casual Sneakers', category:'Fashion', price:1599, stock:31, sold:87 },
  { id:'PR-106', name:'Philips LED Desk Lamp', category:'Home & Living', price:999, stock:9, sold:76 },
  { id:'PR-107', name:'Skybags Canvas Backpack', category:'Fashion', price:1899, stock:0, sold:64 },
]
const seedCustomers = [
  { initials:'PS', name:'Priya Sharma', email:'priya.sharma@example.com', orders:18, spent:12400, joined:'Jan 12, 2026' },
  { initials:'RK', name:'Rahul Kulkarni', email:'rahul.kulkarni@example.com', orders:14, spent:9800, joined:'Feb 03, 2026' },
  { initials:'AD', name:'Anjali Deshmukh', email:'anjali.deshmukh@example.com', orders:11, spent:7600, joined:'Mar 21, 2026' },
  { initials:'VP', name:'Vikram Patil', email:'vikram.patil@example.com', orders:9, spent:6400, joined:'Apr 08, 2026' },
  { initials:'MN', name:'Meera Nair', email:'meera.nair@example.com', orders:8, spent:5900, joined:'May 14, 2026' },
  { initials:'AS', name:'Arjun Singh', email:'arjun.singh@example.com', orders:6, spent:4200, joined:'Jun 02, 2026' },
  { initials:'FK', name:'Fatima Khan', email:'fatima.khan@example.com', orders:7, spent:5100, joined:'Jun 15, 2026' },
  { initials:'RG', name:'Rohan Gupta', email:'rohan.gupta@example.com', orders:5, spent:3700, joined:'Jul 09, 2026' },
]
const money = value => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Math.round(value))

function PageHeading({ title, subtitle, children }) {
  return <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><div className="mb-1 text-xs font-semibold uppercase tracking-[.14em] text-blue-700">Business intelligence</div><h1 className="text-[26px] font-extrabold tracking-tight text-slate-950 sm:text-[30px]">{title}</h1><p className="mt-1 text-sm text-slate-500 sm:text-base">{subtitle}</p></div>{children}</div>
}
function DataTable({ headers, rows, empty }) {
  return <div className="panel overflow-hidden"><div className="overflow-x-auto"><table className="w-full min-w-[620px] text-left text-sm"><thead><tr className="bg-slate-50 text-slate-600">{headers.map(h=><th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr></thead><tbody>{rows.length ? rows : <tr><td colSpan={headers.length} className="px-4 py-12 text-center text-slate-500">{empty}</td></tr>}</tbody></table></div></div>
}


function AddCustomerModal({ onClose, onAdd }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', city: '' })
  const [error, setError] = useState('')

  function submit(event) {
    event.preventDefault()
    const name = form.name.trim()
    const email = form.email.trim().toLowerCase()
    const phone = form.phone.trim()
    const city = form.city.trim()

    if (name.length < 2) return setError('Please enter a valid customer name.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError('Please enter a valid email address.')
    if (phone && !/^[+]?[\d\s()-]{8,16}$/.test(phone)) return setError('Please enter a valid phone number.')
    const result = onAdd({ name, email, phone, city })
    if (result) setError(result)
  }

  return <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/45 p-4" onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}>
    <div role="dialog" aria-modal="true" aria-labelledby="add-customer-title" className="w-full max-w-lg rounded-2xl bg-white p-5 shadow-2xl sm:p-7">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div><div className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600"><UserPlus size={22}/></div><h2 id="add-customer-title" className="text-xl font-extrabold text-slate-900">Add New Customer</h2><p className="mt-1 text-sm text-slate-500">Enter the customer's details below.</p></div>
        <button type="button" onClick={onClose} aria-label="Close add customer form" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"><X size={20}/></button>
      </div>
      <form onSubmit={submit} className="space-y-4">
        <label className="block"><span className="mb-1.5 block text-sm font-semibold text-slate-700">Full name <span className="text-rose-500">*</span></span><input autoFocus required minLength={2} maxLength={70} value={form.name} onChange={e=>{setForm({...form,name:e.target.value});setError('')}} placeholder="e.g. Aditi Joshi" className="h-11 w-full rounded-xl border border-slate-200 px-3 text-sm text-slate-900 outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50"/></label>
        <label className="block"><span className="mb-1.5 block text-sm font-semibold text-slate-700">Email address <span className="text-rose-500">*</span></span><input required type="email" maxLength={120} value={form.email} onChange={e=>{setForm({...form,email:e.target.value});setError('')}} placeholder="name@example.com" className="h-11 w-full rounded-xl border border-slate-200 px-3 text-sm text-slate-900 outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50"/></label>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block"><span className="mb-1.5 block text-sm font-semibold text-slate-700">Phone number</span><input type="tel" maxLength={16} value={form.phone} onChange={e=>{setForm({...form,phone:e.target.value});setError('')}} placeholder="+91 98765 43210" className="h-11 w-full rounded-xl border border-slate-200 px-3 text-sm text-slate-900 outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50"/></label>
          <label className="block"><span className="mb-1.5 block text-sm font-semibold text-slate-700">City</span><input maxLength={60} value={form.city} onChange={e=>setForm({...form,city:e.target.value})} placeholder="e.g. Pune" className="h-11 w-full rounded-xl border border-slate-200 px-3 text-sm text-slate-900 outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50"/></label>
        </div>
        {error && <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>}
        <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end"><button type="button" onClick={onClose} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50">Cancel</button><button type="submit" className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"><UserPlus size={16}/> Add Customer</button></div>
      </form>
    </div>
  </div>
}

export default function App() {
  const [user, setUser] = useState(() => { try { return JSON.parse(localStorage.getItem('nexolabs-user') || 'null') } catch { return null } })
  const [active, setActive] = useState('Dashboard')
  const [range, setRange] = useState('6')
  const [customStart, setCustomStart] = useState('2026-06')
  const [customEnd, setCustomEnd] = useState('2026-11')
  const [search, setSearch] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [showAll, setShowAll] = useState(false)
  const [notice, setNotice] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [upgradeOpen, setUpgradeOpen] = useState(false)
  const [dark, setDark] = useState(false)
  const [saved, setSaved] = useState(false)
  const [customerRecords, setCustomerRecords] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('nexolabs-customers') || 'null')
      return Array.isArray(stored) ? stored : seedCustomers
    } catch { return seedCustomers }
  })
  const [addCustomerOpen, setAddCustomerOpen] = useState(false)
  const [customerNotice, setCustomerNotice] = useState('')
  const [exportOpen, setExportOpen] = useState(false)
  const [exportNotice, setExportNotice] = useState('')

  const filteredMonths = useMemo(() => {
    if (range === 'custom') {
      return data.months.filter(m => {
        const monthKey = `${m.year}-${String(new Date(`${m.month} 1, ${m.year}`).getMonth()+1).padStart(2,'0')}`
        return monthKey >= customStart && monthKey <= customEnd
      })
    }
    return data.months.slice(-Number(range))
  }, [range, customStart, customEnd])
  const totals = useMemo(() => ({
    sales: filteredMonths.reduce((s,m)=>s+m.sales,0),
    revenue: filteredMonths.reduce((s,m)=>s+m.revenue,0),
    orders: filteredMonths.reduce((s,m)=>s+m.orders,0),
    customers: filteredMonths.reduce((s,m)=>s+m.customers,0) + customerRecords.filter(c => c.id).length,
  }), [filteredMonths, customerRecords])
  const monthNames = filteredMonths.map(m=>m.month)
  const filteredTransactions = useMemo(() => data.transactions
    .filter(t => monthNames.some(m => t.date.startsWith(m)))
    .filter(t => `${t.customer} ${t.product} ${t.status} ${t.category}`.toLowerCase().includes(search.toLowerCase())), [monthNames.join(','), search])
  const filteredProducts = useMemo(() => products.filter(p => `${p.name} ${p.category} ${p.id}`.toLowerCase().includes(search.toLowerCase())), [search])
  const filteredCustomers = useMemo(() => customerRecords.filter(c => `${c.name} ${c.email} ${c.phone || ''} ${c.city || ''}`.toLowerCase().includes(search.toLowerCase())), [customerRecords, search])
  const visibleTransactions = showAll ? filteredTransactions : filteredTransactions.slice(0,4)
  const periodLabel = range === 'custom' ? 'Custom Range' : `Last ${range} Months`

  function addCustomer(details) {
    const duplicate = customerRecords.some(customer => customer.email.toLowerCase() === details.email)
    if (duplicate) return 'A customer with this email address already exists.'
    const initials = details.name.split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0]).join('').toUpperCase()
    const nextCustomer = {
      id: `CUS-${Date.now()}`,
      initials,
      name: details.name,
      email: details.email,
      phone: details.phone,
      city: details.city,
      orders: 0,
      spent: 0,
      joined: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    }
    const updated = [nextCustomer, ...customerRecords]
    setCustomerRecords(updated)
    localStorage.setItem('nexolabs-customers', JSON.stringify(updated))
    setCustomerNotice(`${details.name} was added successfully.`)
    setAddCustomerOpen(false)
    return ''
  }

  function removeCustomer(customerId) {
    const updated = customerRecords.filter(customer => customer.id !== customerId)
    setCustomerRecords(updated)
    localStorage.setItem('nexolabs-customers', JSON.stringify(updated))
    setCustomerNotice('Customer removed.')
  }

  function handleLogin(nextUser) {
    setUser(nextUser)
    localStorage.setItem('nexolabs-user', JSON.stringify(nextUser))
  }
  function handleLogout() {
    localStorage.removeItem('nexolabs-user')
    setUser(null)
    setProfileOpen(false)
  }

  if (!user) return <Login onLogin={handleLogin} />

  function exportCSV() {
    const rows = [['Customer','Product','Category','Amount','Status','Date'], ...filteredTransactions.map(t=>[t.customer,t.product,t.category,t.amount,t.status,t.date])]
    const csv = rows.map(row=>row.map(value=>`"${String(value).replaceAll('"','""')}"`).join(',')).join('\n')
    const url = URL.createObjectURL(new Blob([csv], {type:'text/csv;charset=utf-8;'}))
    const link = document.createElement('a'); link.href=url; link.download='sales-transactions.csv'; link.click(); URL.revokeObjectURL(url)
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
  }

  async function exportDashboardPDF() {
    const target = document.getElementById('report-content')
    if (!target) return
    setExportNotice('Preparing dashboard PDF…')
    try {
      const canvas = await html2canvas(target, { scale: 2, useCORS: true, backgroundColor: dark ? '#0f172a' : '#f4f6fc', windowWidth: Math.max(document.documentElement.clientWidth, target.scrollWidth) })
      const image = canvas.toDataURL('image/png')
      const pdf = new jsPDF({ orientation: canvas.width > canvas.height ? 'landscape' : 'portrait', unit: 'mm', format: 'a4' })
      const pageWidth = pdf.internal.pageSize.getWidth()
      const pageHeight = pdf.internal.pageSize.getHeight()
      const imageHeight = canvas.height * pageWidth / canvas.width
      let remaining = imageHeight
      let position = 0
      pdf.addImage(image, 'PNG', 0, position, pageWidth, imageHeight)
      remaining -= pageHeight
      while (remaining > 0) {
        position = remaining - imageHeight
        pdf.addPage()
        pdf.addImage(image, 'PNG', 0, position, pageWidth, imageHeight)
        remaining -= pageHeight
      }
      pdf.save('nexolabs-sales-dashboard-report.pdf')
      setExportNotice('Dashboard PDF exported successfully.')
    } catch (error) {
      console.error('PDF export failed:', error)
      setExportNotice('PDF export failed. Please try again.')
    }
  }

  function exportChartPNG(chartIndex, filename) {
    const canvases = document.querySelectorAll('#report-content canvas')
    const chartCanvas = canvases[chartIndex]
    if (!chartCanvas) {
      setExportNotice('Chart is not available on this page. Open Dashboard or Analytics first.')
      return
    }
    chartCanvas.toBlob(blob => {
      if (blob) {
        downloadBlob(blob, filename)
        setExportNotice(`${filename} exported successfully.`)
      } else {
        setExportNotice('Could not export this chart. Please try again.')
      }
    }, 'image/png')
  }

  function exportSalesCSV() {
    const rows = [
      ['Month', 'Year', 'Sales (INR)', 'Revenue (INR)', 'Orders', 'Customers'],
      ...filteredMonths.map(m => [m.month, m.year, m.sales, m.revenue, m.orders, m.customers]),
    ]
    const csv = rows.map(row => row.map(value => `"${String(value).replaceAll('"','""')}"`).join(',')).join('\n')
    downloadBlob(new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' }), 'monthly-sales-data.csv')
    setExportNotice('Monthly sales CSV exported successfully.')
  }

  function exportExcel() {
    const workbook = XLSX.utils.book_new()
    const monthly = filteredMonths.map(m => ({
      Month: `${m.month} ${m.year}`,
      'Sales (INR)': m.sales,
      'Revenue (INR)': m.revenue,
      Orders: m.orders,
      Customers: m.customers,
    }))
    const transactions = filteredTransactions.map(t => ({
      Customer: t.customer, Product: t.product, Category: t.category,
      'Amount (INR)': t.amount, Status: t.status, Date: t.date,
    }))
    const customersSheet = customerRecords.map(c => ({
      Name: c.name, Email: c.email, Phone: c.phone || '',
      City: c.city || '', Orders: c.orders, 'Total Spent (INR)': c.spent, Joined: c.joined,
    }))
    XLSX.utils.book_append_sheet(workbook, XLSX.utils.json_to_sheet(monthly), 'Monthly Sales')
    XLSX.utils.book_append_sheet(workbook, XLSX.utils.json_to_sheet(transactions), 'Transactions')
    XLSX.utils.book_append_sheet(workbook, XLSX.utils.json_to_sheet(customersSheet), 'Customers')
    XLSX.writeFile(workbook, 'nexolabs-sales-report.xlsx')
    setExportNotice('Excel report exported successfully.')
  }


  return <div className={`min-h-screen ${dark ? 'dark-mode bg-slate-950' : 'bg-[#f4f6fc]'} text-slate-900`}>
    <Sidebar active={active} setActive={setActive} open={menuOpen} setOpen={setMenuOpen} onUpgrade={()=>setUpgradeOpen(true)}/>
    <main className="min-h-screen lg:pl-[248px]">
      <header className="sticky top-0 z-20 flex h-[78px] items-center justify-between gap-4 border-b border-slate-100/80 bg-[#f4f6fc]/95 px-4 backdrop-blur sm:px-7 xl:px-8">
        <div className="flex min-w-0 flex-1 items-center gap-3"><MobileMenuButton onClick={()=>setMenuOpen(true)}/><div className="relative w-full max-w-[510px]"><Search size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search customers, products or transactions..." className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm outline-none shadow-sm focus:border-blue-400 focus:ring-4 focus:ring-blue-100"/></div></div>
        <div className="relative flex shrink-0 items-center gap-2 sm:gap-4"><button onClick={()=>setNotice(v=>!v)} className="relative rounded-full p-2 text-slate-700 hover:bg-white" aria-label="Notifications"><Bell size={21}/><i className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-rose-500"/></button>{notice && <div className="absolute right-20 top-12 z-50 w-64 rounded-xl border border-slate-200 bg-white p-4 text-sm shadow-xl"><b>Notifications</b><p className="mt-2 text-slate-500">You're all caught up! No new notifications.</p></div>}<button onClick={()=>setDark(v=>!v)} className="rounded-full p-2 text-slate-700 hover:bg-white" aria-label="Toggle theme">{dark?<Sun size={19}/>:<Moon size={19}/>}</button><div className="h-8 w-px bg-slate-200"/><div className="relative"><button onClick={()=>setProfileOpen(v=>!v)} className="flex items-center gap-2"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-700 text-sm font-bold text-white">{user.name.split(' ').map(part=>part[0]).join('').slice(0,2).toUpperCase()}</span><span className="hidden text-sm font-semibold sm:block">{user.name}</span><ChevronDown size={15} className="hidden text-slate-500 sm:block"/></button>{profileOpen && <div className="absolute right-0 top-12 z-50 w-48 rounded-xl border border-slate-200 bg-white p-2 shadow-xl"><p className="px-3 py-2 text-xs text-slate-500">Signed in as</p><p className="px-3 pb-2 text-sm font-semibold">{user.email}</p><button onClick={()=>{setActive('Settings');setProfileOpen(false)}} className="w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-slate-50">Account settings</button><button onClick={handleLogout} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-rose-600 hover:bg-rose-50"><LogOut size={15}/> Sign out</button></div>}</div></div>
      </header>
      <div id="report-content" className="mx-auto max-w-[1600px] px-4 pb-8 pt-6 sm:px-7 xl:px-8">
        <PageHeading title={`${active === 'Dashboard' ? 'Sales Analytics Dashboard' : active + ' Overview'}`} subtitle={active==='Dashboard'?'Get insights into your business performance':`Manage and review your ${active.toLowerCase()} data.`}>
          <div className="relative flex flex-wrap items-center gap-2">
            <button onClick={()=>{setExportOpen(v=>!v);setExportNotice('')}} className="flex h-11 items-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"><FileDown size={17}/> Export Report <ChevronDown size={15}/></button>
            {exportOpen && <div className="absolute right-0 top-12 z-50 w-64 overflow-hidden rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
              <button onClick={()=>{setExportOpen(false);exportDashboardPDF()}} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-700 hover:bg-blue-50"><FileText size={17} className="text-rose-600"/> Complete Dashboard PDF</button>
              <button onClick={()=>{setExportOpen(false);exportChartPNG(0,'sales-bar-chart.png')}} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-700 hover:bg-blue-50"><FileImage size={17} className="text-blue-600"/> Sales Bar Chart (PNG)</button>
              <button onClick={()=>{setExportOpen(false);exportChartPNG(1,'monthly-revenue-chart.png')}} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-700 hover:bg-blue-50"><FileImage size={17} className="text-violet-600"/> Revenue Line Chart (PNG)</button>
              <button onClick={()=>{setExportOpen(false);exportChartPNG(2,'category-distribution-chart.png')}} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-700 hover:bg-blue-50"><FileImage size={17} className="text-amber-600"/> Category Chart (PNG)</button>
              <button onClick={()=>{setExportOpen(false);exportSalesCSV()}} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-700 hover:bg-blue-50"><FileDown size={17} className="text-emerald-600"/> Monthly Sales CSV</button>
              <button onClick={()=>{setExportOpen(false);exportExcel()}} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-700 hover:bg-blue-50"><FileSpreadsheet size={17} className="text-green-700"/> Complete Excel Report</button>
            </div>}
          </div>
          {exportNotice && <span role="status" className="w-full text-right text-xs font-medium text-emerald-700">{exportNotice}</span>}
          {active !== 'Settings' && <div className="flex flex-wrap items-center gap-2"><label className="flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm shadow-sm"><CalendarDays size={17} className="text-slate-600"/><select aria-label="Select date range" value={range} onChange={e=>setRange(e.target.value)} className="max-w-[145px] bg-transparent font-semibold outline-none"><option value="3">Last 3 Months</option><option value="6">Last 6 Months</option><option value="12">Last 12 Months</option><option value="custom">Custom Range</option></select><ChevronDown size={15} className="text-slate-500"/></label>{range==='custom' && <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-2 shadow-sm"><input aria-label="Start month" type="month" value={customStart} onChange={e=>setCustomStart(e.target.value)} className="w-[125px] text-xs outline-none"/><span className="text-slate-400">–</span><input aria-label="End month" type="month" value={customEnd} onChange={e=>setCustomEnd(e.target.value)} className="w-[125px] text-xs outline-none"/></div>}</div>}
        </PageHeading>

        {active==='Dashboard' && <>
          {filteredMonths.length===0 ? <div className="panel py-12 text-center text-slate-500">No data for this date range. Please select another range.</div> : <>
            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4"><StatCard type="sales" title="Total Sales" value={money(totals.sales)} growth="12.5%"/><StatCard type="orders" title="Total Orders" value={totals.orders.toLocaleString()} growth="8.3%"/><StatCard type="customers" title="Total Customers" value={totals.customers.toLocaleString()} growth="10.1%"/><StatCard type="revenue" title="Revenue" value={money(totals.revenue)} growth="14.7%"/></div>
            <div className="mb-5 grid grid-cols-1 gap-4 xl:grid-cols-2"><SalesBarChart months={filteredMonths}/><RevenueLineChart months={filteredMonths}/></div>
            <div className="grid grid-cols-1 gap-4 2xl:grid-cols-[.9fr_1.55fr]"><CategoryChart months={filteredMonths}/><Transactions transactions={visibleTransactions} onViewAll={()=>setShowAll(v=>!v)} onExport={exportCSV} expanded={showAll}/></div>
            <p className="mt-5 text-center text-xs text-slate-400">Showing {filteredMonths.length} month{filteredMonths.length===1?'':'s'} · {periodLabel} · Sample dashboard data</p>
          </>}
        </>}

        {active==='Analytics' && <>
          <div className="mb-5 grid grid-cols-1 gap-4 xl:grid-cols-2"><SalesBarChart months={filteredMonths}/><RevenueLineChart months={filteredMonths}/></div>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2"><CategoryChart months={filteredMonths}/><section className="panel"><h2 className="mb-4 text-lg font-bold">Period insights</h2><div className="space-y-4">{[['Sales volume',money(totals.sales)],['Revenue generated',money(totals.revenue)],['Orders processed',totals.orders.toLocaleString()],['Average order value',money(totals.orders?totals.revenue/totals.orders:0)]].map(([label,value])=><div key={label} className="flex items-center justify-between border-b border-slate-100 pb-3 last:border-0"><span className="text-sm text-slate-500">{label}</span><b className="text-slate-900">{value}</b></div>)}</div></section></div>
        </>}

        {active==='Products' && <><div className="mb-4 flex flex-wrap items-center justify-between gap-3"><p className="text-sm text-slate-500">{filteredProducts.length} products found · Search above to filter products</p><button onClick={exportCSV} className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"><Download size={16}/> Export transactions</button></div><DataTable headers={['Product ID','Product','Category','Price','Units Sold','Stock Status']} empty="No products match your search." rows={filteredProducts.map(p=><tr key={p.id} className="border-b border-slate-100 last:border-0"><td className="px-4 py-4 text-slate-500">{p.id}</td><td className="px-4 py-4 font-semibold text-slate-800">{p.name}</td><td className="px-4 py-4 text-slate-600">{p.category}</td><td className="px-4 py-4 font-semibold">{money(p.price)}</td><td className="px-4 py-4">{p.sold}</td><td className="px-4 py-4"><span className={`status ${p.stock===0?'status-pending':p.stock<15?'status-processing':'status-completed'}`}>{p.stock===0?'Out of stock':p.stock<15?'Low stock':`${p.stock} in stock`}</span></td></tr>)}/></>}

        {active==='Customers' && <>
          <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div><p className="text-sm text-slate-500">{filteredCustomers.length} customers · Search by name, email, phone or city</p>{customerNotice && <p role="status" className="mt-1 text-xs font-medium text-emerald-600">{customerNotice}</p>}</div>
            <button onClick={()=>{setCustomerNotice('');setAddCustomerOpen(true)}} className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"><UserPlus size={17}/> Add Customer</button>
          </div>
          <DataTable headers={['Customer','Email','Phone','City','Orders','Total Spent','Joined','Action']} empty="No customers match your search." rows={filteredCustomers.map((c,i)=><tr key={c.id || c.email} className="border-b border-slate-100 last:border-0">
            <td className="px-4 py-4"><div className="flex items-center gap-3"><span className={`avatar avatar-${i%4}`}>{c.initials}</span><b className="text-slate-800">{c.name}</b></div></td>
            <td className="px-4 py-4 text-slate-600">{c.email}</td><td className="px-4 py-4 text-slate-600">{c.phone || '—'}</td><td className="px-4 py-4 text-slate-600">{c.city || '—'}</td><td className="px-4 py-4">{c.orders}</td><td className="px-4 py-4 font-semibold">{money(c.spent)}</td><td className="whitespace-nowrap px-4 py-4 text-slate-600">{c.joined}</td>
            <td className="px-4 py-4">{c.id ? <button onClick={()=>removeCustomer(c.id)} title={`Remove ${c.name}`} aria-label={`Remove ${c.name}`} className="rounded-lg p-2 text-rose-500 hover:bg-rose-50"><Trash2 size={16}/></button> : <span className="text-xs text-slate-400">Sample</span>}</td>
          </tr>)}/>
        </>}

        {active==='Settings' && <section className="panel max-w-3xl"><div className="mb-6 flex items-center gap-3"><SlidersHorizontal className="text-blue-600"/><div><h2 className="text-lg font-bold">Dashboard settings</h2><p className="text-sm text-slate-500">Manage your local dashboard preferences.</p></div></div><div className="flex items-center justify-between border-b border-slate-100 py-4"><div><b className="text-sm">Dark appearance</b><p className="mt-1 text-xs text-slate-500">Switch the dashboard's appearance.</p></div><button onClick={()=>setDark(v=>!v)} className={`rounded-full px-4 py-2 text-sm font-semibold ${dark?'bg-blue-600 text-white':'bg-slate-100 text-slate-700'}`}>{dark?'Enabled':'Disabled'}</button></div><div className="flex items-center justify-between border-b border-slate-100 py-4"><div><b className="text-sm">Save preferences</b><p className="mt-1 text-xs text-slate-500">Confirm your current dashboard preferences for this session.</p></div><button onClick={()=>setSaved(true)} className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">Save settings</button></div>{saved&&<p className="mt-4 flex items-center gap-2 text-sm font-medium text-emerald-600"><Check size={16}/> Preferences saved for this session.</p>}</section>}
      </div>
    </main>
    {addCustomerOpen && <AddCustomerModal onClose={()=>setAddCustomerOpen(false)} onAdd={addCustomer}/>}
    {upgradeOpen && <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/40 p-4" onClick={()=>setUpgradeOpen(false)}><div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl" onClick={e=>e.stopPropagation()}><div className="flex items-start justify-between"><div><h2 className="text-xl font-extrabold">Upgrade your plan</h2><p className="mt-1 text-sm text-slate-500">You're viewing a demo dashboard.</p></div><button onClick={()=>setUpgradeOpen(false)} aria-label="Close dialog"><X/></button></div><div className="my-5 rounded-xl bg-blue-50 p-4"><p className="font-bold text-blue-900">Pro analytics</p><p className="mt-1 text-sm text-blue-800">Advanced reports, team insights and automated exports.</p></div><button onClick={()=>setUpgradeOpen(false)} className="w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white hover:bg-blue-700">Got it</button></div></div>}
    <footer className="hidden pb-5 text-center text-xs text-slate-400 lg:block">© 2026 Nexolabs. All Rights Reserved.</footer>
  </div>
}
