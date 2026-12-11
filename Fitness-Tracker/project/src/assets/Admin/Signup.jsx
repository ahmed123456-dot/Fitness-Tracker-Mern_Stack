import React, { useEffect, useState } from 'react'
import { register } from '../../api/auth.js'
import { toast } from 'react-toastify'

const initialForm = {
  name: '',
  email: '',
  password: '',
  age: '',
  height: '',
  weight: '',
  gender: '',
  goal: '',
  activityLevel: '',
}

export default function Signup() {
  const [form, setForm] = useState(initialForm)
  const [profilePicture, setProfilePicture] = useState(null)
  const [preview, setPreview] = useState('')
  const [msg, setMsg] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Selected image ka preview, aur purana URL memory se hata do
  useEffect(() => {
    if (!profilePicture) {
      setPreview('')
      return
    }
    const url = URL.createObjectURL(profilePicture)
    setPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [profilePicture])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (msg) setMsg('')
  }

  const handleFileChange = (e) => {
    setProfilePicture(e.target.files[0] || null)
  }

  const validate = () => {
    const values = Object.values(form).map((v) => String(v).trim())
    if (values.some((v) => v === '')) return 'Please fill in all required fields.'
    if (form.password.length < 6) return 'Password must be at least 6 characters.'
    if (Number(form.age) < 10 || Number(form.age) > 100) return 'Enter an age between 10 and 100.'
    if (Number(form.height) < 50 || Number(form.height) > 260) return 'Enter a height between 50 and 260 cm.'
    if (Number(form.weight) < 20 || Number(form.weight) > 400) return 'Enter a weight between 20 and 400 kg.'
    return ''
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (isSubmitting) return

    const error = validate()
    if (error) {
      setMsg(error)
      return
    }

    setIsSubmitting(true)
    setMsg('')

    const formData = new FormData()
    Object.entries(form).forEach(([key, value]) => {
      formData.append(key, String(value).trim())
    })
    if (profilePicture) {
      formData.append('profilePicture', profilePicture)
    }

    try {
      const res = await register(formData)
      toast.success(res.data.message || 'Account created')
      setTimeout(() => {
        window.location.href = '/Login'
      }, 900)
    } catch (err) {
      setMsg(err.response?.data?.message || 'Registration failed. Please try again.')
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <style>{`
        .signup-card {
          background: #fff;
          border-radius: 12px;
          padding: 44px 40px;
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.08);
        }

        /* Inputs, selects aur file field ek jaisi dikhein */
        .signup-card .form-box input:not([type="file"]),
        .signup-card .form-box select {
          width: 100%;
          height: 56px;
          padding: 0 50px 0 20px;
          border: 1px solid #e3e9ec;
          border-radius: 8px;
          background-color: #fff;
          color: #111;
          font-size: 16px;
          transition: border-color .2s ease, box-shadow .2s ease;
        }
        .signup-card .form-box input:focus,
        .signup-card .form-box select:focus {
          outline: none;
          border-color: #9aa5ab;
          box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.08);
        }
        .signup-card .form-box select {
          appearance: none;
          -webkit-appearance: none;
          cursor: pointer;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1.5l5 5 5-5' fill='none' stroke='%23555' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 20px center;
        }
        .signup-card .form-box select:invalid { color: #757575; }
        .signup-card .form-box select option { color: #111; }

        /* Password show/hide */
        .signup-card .password-wrap { position: relative; }
        .signup-card .password-wrap input { padding-right: 70px; }
        .signup-card .toggle-password {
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
          z-index: 2;
        }
        .signup-card .toggle-password:hover { color: #000; }
        .signup-card .toggle-password:focus-visible {
          outline: 2px solid currentColor;
          outline-offset: 2px;
        }

        /* Profile picture */
        .signup-card .file-field {
          display: flex;
          align-items: center;
          gap: 12px;
          min-height: 56px;
          padding: 8px 14px;
          border: 1px solid #e3e9ec;
          border-radius: 8px;
          background: #fff;
        }
        .signup-card .file-field:focus-within {
          border-color: #9aa5ab;
          box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.08);
        }
        .signup-card .file-field input[type="file"] {
          flex: 1;
          min-width: 0;
          width: auto;
          height: auto;
          padding: 0;
          border: 0;
          background: transparent;
          font-size: 14px;
          color: #555;
        }
        .signup-card .file-field input[type="file"]::file-selector-button {
          margin-right: 12px;
          padding: 8px 14px;
          border: 1px solid #d5dce0;
          border-radius: 6px;
          background: #f4f7f8;
          color: #222;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
        }
        .signup-card .file-preview {
          width: 40px;
          height: 40px;
          flex-shrink: 0;
          border-radius: 50%;
          object-fit: cover;
        }

        /* Form grid: fields ke beech khula spacing */
        .signup-card .form-tittle { margin-bottom: 32px; }
        .signup-card .signup-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 28px 24px;
        }
        .signup-card .signup-field,
        .signup-card .signup-full { min-width: 0; }
        .signup-card .signup-full { grid-column: 1 / -1; }
        .signup-card .signup-field .form-box { margin: 0 !important; }

        /* Error */
        .signup-card .signup-error {
          margin: 0 0 20px;
          padding: 10px 14px;
          border-radius: 8px;
          background: #fdecec;
          border-left: 4px solid #dc3545;
          color: #b02a37;
          font-size: 14px;
          font-weight: 600;
        }

        /* Buttons: dono barabar size ke aur bade */
        .signup-card .signup-actions {
          gap: 16px;
          flex-wrap: wrap;
          margin-top: 8px;
        }
        .signup-card .signup-actions .boxed-btn,
        .signup-card .signup-actions .btn {
          flex: 1 1 220px;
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
        .signup-card .signup-actions .btn:disabled {
          opacity: .7;
          cursor: not-allowed;
        }
        .signup-card .btn-spinner {
          display: inline-block;
          width: 14px;
          height: 14px;
          margin-right: 8px;
          vertical-align: -2px;
          border: 2px solid currentColor;
          border-right-color: transparent;
          border-radius: 50%;
          animation: signup-spin .7s linear infinite;
        }
        @keyframes signup-spin { to { transform: rotate(360deg); } }
        @media (prefers-reduced-motion: reduce) {
          .signup-card .btn-spinner { animation-duration: 2s; }
        }

        /* Layout */
        .signup-section { margin-bottom: 10%; }

        @media (max-width: 767px) {
          .signup-card .signup-grid {
            grid-template-columns: 1fr;
            gap: 22px;
          }
        }

        @media (max-width: 991px) {
          .signup-section { margin-bottom: 60px; }
          .signup-section .contact-form-main.mt-100 { margin-top: 60px !important; }
          .signup-section .contact-form-main.mb-100 { margin-bottom: 0 !important; }
          .signup-card { padding: 32px 28px; }
        }

        @media (max-width: 575px) {
          .signup-section { margin-bottom: 32px; }
          .signup-section .contact-form-main.mt-100 { margin-top: 32px !important; }
          .signup-card { padding: 24px 18px; border-radius: 10px; }
          .signup-card .section-tittle h2 { font-size: 26px; line-height: 1.3; }
          .signup-card .signup-error { font-size: 13px; }
          .signup-card .signup-actions { flex-direction: column; }
          .signup-card .signup-actions .boxed-btn,
          .signup-card .signup-actions .btn {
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
                    <h2>New Members</h2>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Hero End */}

        {/* Signup form Start */}
        <div className="container signup-section">
          <div className="contact-form-main mt-100 mb-100">
            <div className="container">
              <div className="row justify-content-center">
                <div className="col-12 col-md-10 col-lg-8 col-xl-7">
                  <div className="form-wrapper signup-card">
                    {/* Section Title */}
                    <div className="form-tittle">
                      <div className="row">
                        <div className="col-lg-11 col-md-10 col-sm-10">
                          <div className="section-tittle">
                            <span>Registration Form</span>
                            <h2>Feel free to register with us!</h2>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* End Section Title */}

                    <form id="contact-form" onSubmit={handleSubmit} encType="multipart/form-data">
                      <div className="signup-grid">
                        <div className="signup-field">
                          <div className="form-box user-icon">
                            <input
                              type="text"
                              name="name"
                              placeholder="Name"
                              aria-label="Name"
                              autoComplete="name"
                              value={form.name}
                              onChange={handleChange}
                              disabled={isSubmitting}
                              required
                            />
                          </div>
                        </div>

                        <div className="signup-field">
                          <div className="form-box subject-icon">
                            <input
                              type="number"
                              name="age"
                              placeholder="Age"
                              aria-label="Age"
                              min="10"
                              max="100"
                              inputMode="numeric"
                              value={form.age}
                              onChange={handleChange}
                              disabled={isSubmitting}
                              required
                            />
                          </div>
                        </div>

                        <div className="signup-field">
                          <div className="form-box email-icon">
                            <input
                              type="email"
                              name="email"
                              placeholder="Email"
                              aria-label="Email"
                              autoComplete="email"
                              value={form.email}
                              onChange={handleChange}
                              disabled={isSubmitting}
                              required
                            />
                          </div>
                        </div>

                        <div className="signup-field">
                          <div className="form-box subject-icon password-wrap">
                            <input
                              type={showPassword ? 'text' : 'password'}
                              name="password"
                              placeholder="Password (min 6 characters)"
                              aria-label="Password"
                              autoComplete="new-password"
                              minLength={6}
                              value={form.password}
                              onChange={handleChange}
                              disabled={isSubmitting}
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

                        <div className="signup-field">
                          <div className="form-box subject-icon">
                            <input
                              type="number"
                              name="height"
                              placeholder="Height (cm)"
                              aria-label="Height in centimeters"
                              min="50"
                              max="260"
                              inputMode="decimal"
                              value={form.height}
                              onChange={handleChange}
                              disabled={isSubmitting}
                              required
                            />
                          </div>
                        </div>

                        <div className="signup-field">
                          <div className="form-box subject-icon">
                            <input
                              type="number"
                              name="weight"
                              placeholder="Weight (kg)"
                              aria-label="Weight in kilograms"
                              min="20"
                              max="400"
                              inputMode="decimal"
                              value={form.weight}
                              onChange={handleChange}
                              disabled={isSubmitting}
                              required
                            />
                          </div>
                        </div>

                        <div className="signup-field">
                          <div className="form-box subject-icon">
                            <select
                              name="gender"
                              aria-label="Gender"
                              value={form.gender}
                              onChange={handleChange}
                              disabled={isSubmitting}
                              required
                            >
                              <option value="">Gender</option>
                              <option value="male">Male</option>
                              <option value="female">Female</option>
                              <option value="other">Other</option>
                            </select>
                          </div>
                        </div>

                        <div className="signup-field">
                          <div className="form-box subject-icon">
                            <select
                              name="goal"
                              aria-label="Fitness goal"
                              value={form.goal}
                              onChange={handleChange}
                              disabled={isSubmitting}
                              required
                            >
                              <option value="">Fitness Goal</option>
                              <option value="lose_weight">Lose Weight</option>
                              <option value="gain_muscle">Gain Muscle</option>
                              <option value="maintain">Maintain</option>
                              <option value="other">Other</option>
                            </select>
                          </div>
                        </div>

                        <div className="signup-field">
                          <div className="form-box subject-icon">
                            <select
                              name="activityLevel"
                              aria-label="Activity level"
                              value={form.activityLevel}
                              onChange={handleChange}
                              disabled={isSubmitting}
                              required
                            >
                              <option value="">Activity Level</option>
                              <option value="sedentary">Sedentary</option>
                              <option value="light">Light</option>
                              <option value="moderate">Moderate</option>
                              <option value="active">Active</option>
                              <option value="very_active">Very Active</option>
                            </select>
                          </div>
                        </div>

                        <div className="signup-field">
                          <div className="form-box file-field">
                            {preview && (
                              <img
                                src={preview}
                                alt="Selected profile preview"
                                className="file-preview"
                              />
                            )}
                            <input
                              name="profilePicture"
                              type="file"
                              accept="image/*"
                              aria-label="Profile picture (optional)"
                              onChange={handleFileChange}
                              disabled={isSubmitting}
                            />
                          </div>
                        </div>

                        <div className="signup-full">
                          {msg && (
                            <p className="signup-error" role="alert">
                              {msg}
                            </p>
                          )}

                          <div className="submit-info justify-content-start d-flex align-items-center signup-actions">
                            <a href="/Login" className="button button-contactForm boxed-btn">
                              Already Registered?
                            </a>
                            <button className="btn" type="submit" disabled={isSubmitting}>
                              {isSubmitting ? (
                                <>
                                  <span className="btn-spinner" aria-hidden="true" />
                                  Registering...
                                </>
                              ) : (
                                'Create Account'
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Signup form End */}
      </main>
    </>
  )
}