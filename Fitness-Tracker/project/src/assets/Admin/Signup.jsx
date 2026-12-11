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

  // Preview the selected image and release the old URL from memory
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
        .fp-wrap { --fp-primary: #ff4d4d;
          min-height: 80vh; display: flex; align-items: center; justify-content: center; padding: 60px 15px; }
        .fp-card { width: 100%; max-width: 720px; background: #fff; border-radius: 16px;
          padding: 40px 35px; box-shadow: 0 10px 35px rgba(0,0,0,.10); border-top: 5px solid var(--fp-primary); }
        .fp-card .section-tittle span { color: var(--fp-primary); font-weight: 600; letter-spacing: 1px; text-transform: uppercase; font-size: 14px; }
        .fp-card .section-tittle h2 { margin: 8px 0 25px; font-size: 28px; }

        .fp-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px 18px; }
        .fp-full { grid-column: 1 / -1; }
        .fp-field { position: relative; min-width: 0; }

        .fp-input, .fp-select { width: 100%; height: 52px; padding: 0 18px; border: 1px solid #e2e2e2; border-radius: 8px;
          background: #f9f9f9; color: #111; font-size: 15px; transition: all .25s; outline: none; }
        .fp-input.has-toggle { padding-right: 70px; }
        .fp-input:focus, .fp-select:focus { border-color: var(--fp-primary); background: #fff; box-shadow: 0 0 0 3px rgba(255,77,77,.15); }
        .fp-input:disabled, .fp-select:disabled { opacity: .7; cursor: not-allowed; }

        .fp-select { appearance: none; -webkit-appearance: none; cursor: pointer; padding-right: 44px;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1.5l5 5 5-5' fill='none' stroke='%23555' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
          background-repeat: no-repeat; background-position: right 18px center; }
        .fp-select:invalid { color: #757575; }
        .fp-select option { color: #111; }

        .fp-toggle { position: absolute; right: 14px; top: 26px; transform: translateY(-50%); background: none; border: none;
          color: var(--fp-primary); font-size: 13px; font-weight: 600; cursor: pointer; }

        .fp-file { display: flex; align-items: center; gap: 12px; min-height: 52px; padding: 6px 14px;
          border: 1px solid #e2e2e2; border-radius: 8px; background: #f9f9f9; }
        .fp-file:focus-within { border-color: var(--fp-primary); background: #fff; box-shadow: 0 0 0 3px rgba(255,77,77,.15); }
        .fp-file input[type="file"] { flex: 1; min-width: 0; font-size: 14px; color: #555; }
        .fp-file input[type="file"]::file-selector-button { margin-right: 12px; padding: 7px 14px; border: 1px solid var(--fp-primary);
          border-radius: 6px; background: transparent; color: var(--fp-primary); font-size: 13px; font-weight: 600; cursor: pointer; }
        .fp-preview { width: 38px; height: 38px; flex-shrink: 0; border-radius: 50%; object-fit: cover; }

        .fp-alert { padding: 10px 14px; border-radius: 8px; font-size: 14px; font-weight: 600; margin-bottom: 18px;
          background: #fdecec; color: #d93025; }

        .fp-actions { display: flex; gap: 12px; flex-wrap: wrap; }
        .fp-btn { flex: 1; min-width: 150px; height: 50px; display: inline-flex; align-items: center; justify-content: center;
          border-radius: 8px; font-weight: 600; font-size: 15px; cursor: pointer; text-decoration: none;
          transition: all .25s; border: 2px solid var(--fp-primary); }
        .fp-btn.primary { background: var(--fp-primary); color: #fff; }
        .fp-btn.primary:hover:not(:disabled) { filter: brightness(.9); transform: translateY(-2px); }
        .fp-btn.primary:disabled { opacity: .65; cursor: not-allowed; }
        .fp-btn.outline { background: transparent; color: var(--fp-primary); }
        .fp-btn.outline:hover { background: var(--fp-primary); color: #fff; transform: translateY(-2px); }

        .fp-spinner { display: inline-block; width: 14px; height: 14px; margin-right: 8px; border: 2px solid currentColor;
          border-right-color: transparent; border-radius: 50%; animation: fp-spin .7s linear infinite; }
        @keyframes fp-spin { to { transform: rotate(360deg); } }

        @media (max-width: 640px) {
          .fp-card { padding: 30px 20px; }
          .fp-grid { grid-template-columns: 1fr; gap: 16px; }
          .fp-input, .fp-select { font-size: 16px; }
          .fp-actions { flex-direction: column; }
          .fp-btn { width: 100%; }
        }
      `}</style>

      <div className="fp-wrap">
        <div className="fp-card">
          <div className="section-tittle">
            <span>Registration Form</span>
            <h2>Feel free to register with us!</h2>
          </div>

          <form id="contact-form" onSubmit={handleSubmit} encType="multipart/form-data">
            <div className="fp-grid">
              <div className="fp-field">
                <input
                  className="fp-input"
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

              <div className="fp-field">
                <input
                  className="fp-input"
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

              <div className="fp-field">
                <input
                  className="fp-input"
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

              <div className="fp-field">
                <input
                  className="fp-input has-toggle"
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
                  className="fp-toggle"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>

              <div className="fp-field">
                <input
                  className="fp-input"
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

              <div className="fp-field">
                <input
                  className="fp-input"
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

              <div className="fp-field">
                <select
                  className="fp-select"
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

              <div className="fp-field">
                <select
                  className="fp-select"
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

              <div className="fp-field">
                <select
                  className="fp-select"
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

              <div className="fp-field">
                <div className="fp-file">
                  {preview && (
                    <img src={preview} alt="Selected profile preview" className="fp-preview" />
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

              <div className="fp-full">
                {msg && (
                  <div className="fp-alert" role="alert">
                    {msg}
                  </div>
                )}

                <div className="fp-actions">
                  <a href="/Login" className="fp-btn outline">
                    Already Registered?
                  </a>
                  <button className="fp-btn primary" type="submit" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <span className="fp-spinner" aria-hidden="true" />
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
    </>
  )
}