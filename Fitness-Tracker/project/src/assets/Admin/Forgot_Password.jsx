import React, { useState } from 'react'
import { Forgot_Pass } from '../../api/auth'
import { useNavigate, Link } from 'react-router'

export default function ForgotPass() {
  const [form, setForm] = useState({ email: '' });
  const [msg, setMsg] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg({ type: '', text: '' });
    try {
      const res = await Forgot_Pass(form);
      setMsg({ type: 'success', text: res.data.message || 'OTP sent to your email' });
      // thora sa ruk kar OTP page par bhej do taake user message dekh le
      setTimeout(() => navigate('/Check-Otp'), 1200);
    } catch (err) {
      setMsg({
        type: 'error',
        text: err.response?.data?.message || 'Something went wrong, please try again',
      });
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        .fp-wrap { --fp-primary: #ff4d4d; /* apni theme ka main color yahan set karein */
          min-height: 80vh; display: flex; align-items: center; justify-content: center; padding: 60px 15px; }
        .fp-card { width: 100%; max-width: 480px; background: #fff; border-radius: 16px;
          padding: 40px 35px; box-shadow: 0 10px 35px rgba(0,0,0,.10); border-top: 5px solid var(--fp-primary); }
        .fp-card .section-tittle span { color: var(--fp-primary); font-weight: 600; letter-spacing: 1px; text-transform: uppercase; font-size: 14px; }
        .fp-card .section-tittle h2 { margin: 8px 0 6px; font-size: 28px; }
        .fp-sub { color: #777; font-size: 14px; margin-bottom: 25px; }
        .fp-input { width: 100%; height: 52px; padding: 0 18px; border: 1px solid #e2e2e2; border-radius: 8px;
          background: #f9f9f9; font-size: 15px; transition: all .25s; outline: none; }
        .fp-input:focus { border-color: var(--fp-primary); background: #fff; box-shadow: 0 0 0 3px rgba(255,77,77,.15); }
        .fp-alert { padding: 10px 14px; border-radius: 8px; font-size: 14px; font-weight: 600; margin-bottom: 18px; }
        .fp-alert.error { background: #fdecec; color: #d93025; }
        .fp-alert.success { background: #e8f6ec; color: #1e8e3e; }
        .fp-actions { display: flex; gap: 12px; flex-wrap: wrap; }
        .fp-btn { flex: 1; min-width: 150px; height: 50px; display: inline-flex; align-items: center; justify-content: center;
          border-radius: 8px; font-weight: 600; font-size: 15px; cursor: pointer; text-decoration: none;
          transition: all .25s; border: 2px solid var(--fp-primary); }
        .fp-btn.primary { background: var(--fp-primary); color: #fff; }
        .fp-btn.primary:hover:not(:disabled) { filter: brightness(.9); transform: translateY(-2px); }
        .fp-btn.primary:disabled { opacity: .65; cursor: not-allowed; }
        .fp-btn.outline { background: transparent; color: var(--fp-primary); }
        .fp-btn.outline:hover { background: var(--fp-primary); color: #fff; transform: translateY(-2px); }
        .fp-back { display: block; text-align: center; margin-top: 20px; font-size: 14px; color: #777; text-decoration: none; }
        .fp-back:hover { color: var(--fp-primary); }
        @media (max-width: 480px) { .fp-card { padding: 30px 20px; } }
      `}</style>

      <div className="fp-wrap">
        <div className="fp-card">
          <div className="section-tittle">
            <span>Forgot Password</span>
            <h2>Enter E-Mail with us!</h2>
          </div>
          <p className="fp-sub">
            Apna registered email likhein, hum aap ko OTP bhej denge.
          </p>

          <form id="contact-form" onSubmit={handleSubmit}>
            {msg.text && (
              <div className={`fp-alert ${msg.type}`}>{msg.text}</div>
            )}

            <div className="form-box subject-icon mb-30">
              <input
                className="fp-input"
                name="email"
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="fp-actions">
              <Link to="/Signup" className="fp-btn outline">
                Create Account
              </Link>
              <button className="fp-btn primary" type="submit" disabled={loading}>
                {loading ? 'Sending...' : 'Send E-Mail'}
              </button>
            </div>
          </form>

          <Link to="/Login" className="fp-back">← Back to Login</Link>
        </div>
      </div>
    </>
  )
}