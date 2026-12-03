import { useState } from 'react'
import { LockKeyhole, Mail, Eye, EyeOff, ArrowRight, ChartNoAxesCombined } from 'lucide-react'

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  function submit(event) {
    event.preventDefault()
    const cleanEmail = email.trim().toLowerCase()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address.')
      return
    }
    if (password.trim().length < 6) {
      setError('Password must contain at least 6 characters.')
      return
    }
    setError('')
    const displayName = cleanEmail.split('@')[0]
      .replace(/[._-]+/g, ' ')
      .replace(/\b\w/g, letter => letter.toUpperCase())
    onLogin({ name: displayName || 'User', email: cleanEmail })
  }

  return <main className="login-shell">
    <section className="login-visual hidden lg:flex">
      <div className="login-brand"><span className="brand-mark">N</span><span>Nexolabs</span></div>
      <div className="login-visual-copy">
        <span className="login-eyebrow">SALES INTELLIGENCE PLATFORM</span>
        <h1>Know your numbers.<br/><span>Grow your business.</span></h1>
        <p>One clear view of your sales, customers, revenue and product performance.</p>
        <div className="login-mini-stats"><div><b>₹18.4L</b><small>Monthly revenue</small></div><div><b>1,248</b><small>Orders tracked</small></div><div><b>892</b><small>Happy customers</small></div></div>
      </div>
      <div className="login-visual-foot">© 2026 Nexolabs · Sales Analytics Dashboard</div>
    </section>
    <section className="login-form-side">
      <div className="login-card">
        <div className="login-mobile-brand lg:hidden"><span className="brand-mark">N</span><span>Nexolabs</span></div>
        <div className="login-icon"><ChartNoAxesCombined size={25}/></div>
        <p className="login-eyebrow-light">WELCOME BACK</p>
        <h2>Sign in to your account</h2>
        <p className="login-subtitle">Enter your details to access your sales dashboard.</p>
        <form onSubmit={submit} className="mt-7 space-y-4">
          <label className="login-label">Email address
            <span className="login-input-wrap"><Mail size={18}/><input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Enter your email" required autoComplete="username"/></span>
          </label>
          <label className="login-label">Password
            <span className="login-input-wrap"><LockKeyhole size={18}/><input type={showPassword?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter a password (minimum 6 characters)" required autoComplete="current-password"/><button type="button" className="password-toggle" onClick={()=>setShowPassword(v=>!v)} aria-label={showPassword?'Hide password':'Show password'}>{showPassword?<EyeOff size={18}/>:<Eye size={18}/>}</button></span>
          </label>
          {error && <p role="alert" className="login-error">{error}</p>}
          <button className="login-submit" type="submit">Sign in <ArrowRight size={18}/></button>
        </form>
        <p className="login-disclaimer">Enter your own email and password to open the dashboard. This is a frontend-only demo sign-in: it checks the input format but does not verify an account with a server. Do not use a real or reused password.</p>
      </div>
    </section>
  </main>
}
