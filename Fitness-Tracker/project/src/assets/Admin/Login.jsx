import React, { useState } from 'react'
import { login } from '../../api/auth'
import { toast } from 'react-toastify'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [msg, setMsg] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    if (msg) setMsg('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (loading) return

    setLoading(true)
    setMsg('')

    try {
      const res = await login({ ...form, email: form.email.trim() })
      const { token, message, user } = res.data

      localStorage.setItem('token', token)
      localStorage.setItem('role', user.role)
      toast.success(message || 'Login successful')

      const target = user.role === 1 ? '/Admin/Dashboard' : '/'
      setTimeout(() => {
        window.location.href = target
      }, 800)
      } catch (err) {
      setMsg(
        err.response?.data?.message ||
          'Unable to log in. Please check your email and password and try again.'
      )
      setLoading(false)
    }
  }

  return (
    <>
      <style>{`
        .fp-wrap { --fp-primary: #ff4d4d;
          min-height: 80vh; display: flex; align-items: center; justify-content: center; padding: 60px 15px; }
        .fp-card { width: 100%; max-width: 480px; background: #fff; border-radius: 16px;
          padding: 40px 35px; box-shadow: 0 10px 35px rgba(0,0,0,.10); border-top: 5px solid var(--fp-primary); }
        .fp-card .section-tittle span { color: var(--fp-primary); font-weight: 600; letter-spacing: 1px; text-transform: uppercase; font-size: 14px; }
        .fp-card .section-tittle h2 { margin: 8px 0 25px; font-size: 28px; }
        .fp-field { position: relative; margin-bottom: 20px; }
        .fp-input { width: 100%; height: 52px; padding: 0 18px; border: 1px solid #e2e2e2; border-radius: 8px;
          background: #f9f9f9; font-size: 15px; transition: all .25s; outline: none; }
        .fp-input.has-toggle { padding-right: 70px; }
        .fp-input:focus { border-color: var(--fp-primary); background: #fff; box-shadow: 0 0 0 3px rgba(255,77,77,.15); }
        .fp-input:disabled { opacity: .7; cursor: not-allowed; }
        .fp-toggle { position: absolute; right: 14px; top: 50%; transform: translateY(-50%); background: none; border: none;
          color: var(--fp-primary); font-size: 13px; font-weight: 600; cursor: pointer; }
        .fp-alert { padding: 10px 14px; border-radius: 8px; font-size: 14px; font-weight: 600; margin-bottom: 18px;
          background: #fdecec; color: #d93025; }
        .fp-forgot { display: inline-block; margin-bottom: 20px; font-size: 14px; font-weight: 600; color: var(--fp-primary); text-decoration: none; }
        .fp-forgot:hover { text-decoration: underline; }
        .fp-actions { display: flex; gap: 12px; flex-wrap: wrap; }
        .fp-btn { flex: 1; min-width: 150px; height: 50px; display: inline-flex; align-items: center; justify-content: center;
          border-radius: 8px; font-weight: 600; font-size: 15px; cursor: pointer; text-decoration: none;
          transition: all .25s; border: 2px solid var(--fp-primary); }
        .fp-btn.primary { background: var(--fp-primary); color: #fff; }
        .fp-btn.primary:hover:not(:disabled) { filter: brightness(.9); transform: translateY(-2px); }
        .fp-btn.primary:disabled { opacity: .65; cursor: not-allowed; }
        .fp-btn.outline { background: transparent; color: var(--fp-primary); }
        .fp-btn.outline:hover { background: var(--fp-primary); color: #fff; transform: translateY(-2px); }
        @media (max-width: 480px) {
          .fp-card { padding: 30px 20px; }
          .fp-input { font-size: 16px; }
          .fp-actions { flex-direction: column; }
          .fp-btn { width: 100%; }
        }
      `}</style>

      <div className="fp-wrap">
        <div className="fp-card">
          <div className="section-tittle">
            <span>Login Form</span>
            <h2>Login with us!</h2>
          </div>

          <form id="contact-form" onSubmit={handleSubmit}>
            {msg && (
              <div className="fp-alert" role="alert">
                {msg}
              </div>
            )}

            <div className="fp-field">
              <input
                className="fp-input"
                name="email"
                type="email"
                placeholder="Email"
                autoComplete="email"
                aria-label="Email"
                value={form.email}
                onChange={handleChange}
                disabled={loading}
                required
              />
            </div>

            <div className="fp-field">
              <input
                className="fp-input has-toggle"
                name="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                autoComplete="current-password"
                aria-label="Password"
                value={form.password}
                onChange={handleChange}
                disabled={loading}
                required
              />
              <button
                type="button"
                className="fp-toggle"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>

            <a href="/Forgot-Password" className="fp-forgot">
              Forgot password?
            </a>

            <div className="fp-actions">
              <a href="/Signup" className="fp-btn outline">
                Create Account
              </a>
              <button className="fp-btn primary" type="submit" disabled={loading}>
                {loading ? 'Logging in...' : 'Login Account'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}