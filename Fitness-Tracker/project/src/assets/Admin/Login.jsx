import React, { useState } from 'react'
import hero1 from './img/hero/h1_hero.png'
import { login } from '../../api/auth'
import { toast } from 'react-toastify'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [msg, setMsg] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    if (msg) setMsg('') // typing shuru karte hi purana error hata do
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

      // Role-based redirection (full reload taake navbar bhi update ho jaye)
      const target = user.role === 1 ? '/Admin/Dashboard' : '/'
      setTimeout(() => {
        window.location.href = target
      }, 800)
    } catch (err) {
      setMsg(
        err.response?.data?.message ||
          'Login nahi ho saka. Email aur password check karke dobara try karein.'
      )
      setLoading(false)
    }
  }

  return (
    <>
      <style>{`
        .login-card {
          background: #fff;
          border-radius: 12px;
          padding: 40px 36px;
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.08);
        }
        .login-card .form-box input {
          width: 100%;
          border-radius: 8px;
          transition: border-color .2s ease, box-shadow .2s ease;
        }
        .login-card .form-box input:focus {
          outline: none;
          box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.08);
        }
        .login-card .password-wrap { position: relative; }
        .login-card .password-wrap input { padding-right: 70px; }
        .login-card .toggle-password {
          position: absolute;
          top: 50%;
          right: 14px;
          transform: translateY(-50%);
          background: none;
          border: 0;
          padding: 4px;
          font-size: 13px;
          font-weight: 600;
          color: #555;
          cursor: pointer;
        }
        .login-card .toggle-password:hover { color: #000; }
        .login-card .toggle-password:focus-visible {
          outline: 2px solid currentColor;
          outline-offset: 2px;
        }
        .login-card .login-error {
          width: 100%;
          margin: 0 12px 24px;
          padding: 10px 14px;
          border-radius: 8px;
          background: #fdecec;
          border-left: 4px solid #dc3545;
          color: #b02a37;
          font-size: 14px;
          font-weight: 600;
        }
        /* Buttons: dono barabar size ke aur bade */
        .login-card .login-actions {
          gap: 16px;
          flex-wrap: wrap;
          margin-top: 8px;
        }
        .login-card .login-actions .boxed-btn,
        .login-card .login-actions .btn {
          flex: 1 1 200px;
          display: inline-flex !important;
          align-items: center;
          justify-content: center;
          min-height: 58px !important;
          padding: 0 32px !important;
          margin: 0 !important;
          border-radius: 8px;
          font-size: 16px !important;
          font-weight: 700;
          line-height: 1.2;
          text-align: center;
          cursor: pointer;
        }
        .login-card .login-actions .btn:disabled {
          opacity: .7;
          cursor: not-allowed;
        }
        .login-card .forgot-link {
          display: inline-block;
          padding: 0;
          margin-bottom: 14px;
          font-size: 15px;
          font-weight: 600;
          color: #000;
        }
        .login-card .forgot-link:hover { text-decoration: underline; }
        .login-section { margin-bottom: 10%; }
        .login-hero-img {
          height: 580px;
          max-width: 100%;
          object-fit: contain;
        }

        /* Laptop / small desktop: image ko chota karo taake form se na takraye */
        @media (max-width: 1199px) {
          .login-hero-img { height: 440px; max-width: 38vw; }
        }

        /* Tablet aur neeche: side image hata do, form center mein */
        @media (max-width: 991px) {
          .login-section { margin-bottom: 60px; }
          .login-section .contact-form-main.mt-100 { margin-top: 60px !important; }
          .login-section .contact-form-main.mb-100 { margin-bottom: 0 !important; }
          .login-section .from-left { display: none; }
          .login-card { padding: 32px 28px; }
        }

        /* Mobile */
        @media (max-width: 575px) {
          .login-section { margin-bottom: 32px; }
          .login-section .contact-form-main.mt-100 { margin-top: 32px !important; }
          .login-card { padding: 24px 18px; border-radius: 10px; }
          .login-card .section-tittle h2 { font-size: 26px; line-height: 1.3; }
          /* 16px se iPhone input par zoom nahi karta */
          .login-card .form-box input { font-size: 16px; }
          .login-card .login-error { margin: 0 12px 20px; font-size: 13px; }
          .login-card .login-actions { flex-direction: column; }
          .login-card .login-actions .boxed-btn,
          .login-card .login-actions .btn {
            flex: 0 0 auto;
            width: 100%;
          }
          .slider-height2 .hero-cap2 h2 { font-size: 32px; }
        }
      `}</style>

      <main>
        {/* Hero Start */}
        <div className="slider-area2">
          <div className="slider-height2 d-flex align-items-center">
            <div className="container">
              <div className="row">
                <div className="col-xl-12">
                  <div className="hero-cap hero-cap2 text-center pt-70">
                    <h2>Login Page</h2>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Hero End */}

        {/* Login form Start */}
        <div className="container login-section">
          <div className="contact-form-main mt-100 mb-100">
            <div className="container">
              <div className="row justify-content-center justify-content-lg-end">
                <div className="col-12 col-md-10 col-lg-7 col-xl-7">
                  <div className="form-wrapper login-card">
                    {/* Section Title */}
                    <div className="form-tittle">
                      <div className="row">
                        <div className="col-lg-11 col-md-10 col-sm-10">
                          <div className="section-tittle">
                            <span>Login Form</span>
                            <h2>Login with us!</h2>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* End Section Title */}

                    <form id="contact-form" onSubmit={handleSubmit} noValidate={false}>
                      <div className="row">
                        {msg && (
                          <p className="login-error" role="alert">
                            {msg}
                          </p>
                        )}

                        <div className="col-lg-12">
                          <div className="form-box subject-icon mb-30">
                            <input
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
                        </div>

                        <div className="col-lg-12">
                          <div className="form-box subject-icon mb-30 password-wrap">
                            <input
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
                              className="toggle-password"
                              onClick={() => setShowPassword((s) => !s)}
                              aria-label={showPassword ? 'Hide password' : 'Show password'}
                            >
                              {showPassword ? 'Hide' : 'Show'}
                            </button>
                          </div>
                        </div>

                        <div className="col-lg-12">
                          <a href="Forgot-Password" className="forgot-link">
                            Forgot password?
                          </a>

                          <div className="submit-info justify-content-start d-flex login-actions my-2">
                            <a href="Signup" className="button button-contactForm boxed-btn">
                              Create Account
                            </a>
                            <button className="btn" type="submit" disabled={loading}>
                              {loading ? 'Logging in...' : 'Login Account'}
                            </button>
                          </div>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>

            {/* Left image */}
            <div className="from-left">
              <img src={hero1} alt="" className="login-hero-img" />
            </div>
          </div>
        </div>
        {/* Login form End */}
      </main>
    </>
  )
}