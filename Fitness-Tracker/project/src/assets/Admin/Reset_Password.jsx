import React, { useState, useEffect } from 'react'
import { reset_password } from '../../api/auth'
import { useNavigate, Link } from 'react-router'

export default function Reset_Password() {
  const [form, setForm] = useState({ password: '', confirm: '' });
  const [show, setShow] = useState(false);
  const [msg, setMsg] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const email = localStorage.getItem('resetEmail') || '';

  // Agar email nahi hai to wapas Forgot Password par bhej do
  useEffect(() => {
    if (!email) navigate('/Forgot-Password');
  }, [email, navigate]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password.length < 6) {
      return setMsg({ type: 'error', text: 'Password kam az kam 6 characters ka hona chahiye' });
    }
    if (form.password !== form.confirm) {
      return setMsg({ type: 'error', text: 'Dono passwords match nahi kar rahe' });
    }

    setLoading(true);
    setMsg({ type: '', text: '' });
    try {
      const res = await reset_password({ email, password: form.password });
      localStorage.removeItem('resetEmail');
      setMsg({ type: 'success', text: res.data.message || 'Password changed successfully' });
      setTimeout(() => navigate('/Login'), 1200);
    } catch (err) {
      setMsg({
        type: 'error',
        text: err.response?.data?.message || 'Could not reset password, please try again',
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
        .fp-field { position: relative; margin-bottom: 20px; }
        .fp-input { width: 100%; height: 52px; padding: 0 70px 0 18px; border: 1px solid #e2e2e2; border-radius: 8px;
          background: #f9f9f9; font-size: 15px; transition: all .25s; outline: none; }
        .fp-input:focus { border-color: var(--fp-primary); background: #fff; box-shadow: 0 0 0 3px rgba(255,77,77,.15); }
        .fp-toggle { position: absolute; right: 14px; top: 50%; transform: translateY(-50%); background: none; border: none;
          color: var(--fp-primary); font-size: 13px; font-weight: 600; cursor: pointer; }
        .fp-alert { padding: 10px 14px; border-radius: 8px; font-size: 14px; font-weight: 600; margin-bottom: 18px; }
        .fp-alert.error { background: #fdecec; color: #d93025; }
        .fp-alert.success { background: #e8f6ec; color: #1e8e3e; }
        .fp-btn { width: 100%; height: 50px; display: inline-flex; align-items: center; justify-content: center;
          border-radius: 8px; font-weight: 600; font-size: 15px; cursor: pointer; text-decoration: none;
          transition: all .25s; border: 2px solid var(--fp-primary); background: var(--fp-primary); color: #fff; }
        .fp-btn:hover:not(:disabled) { filter: brightness(.9); transform: translateY(-2px); }
        .fp-btn:disabled { opacity: .65; cursor: not-allowed; }
        .fp-back { display: block; text-align: center; margin-top: 20px; font-size: 14px; color: #777; text-decoration: none; }
        .fp-back:hover { color: var(--fp-primary); }
        @media (max-width: 480px) { .fp-card { padding: 30px 20px; } }
      `}</style>

      <div className="fp-wrap">
        <div className="fp-card">
          <div className="section-tittle">
            <span>Reset Password</span>
            <h2>Enter the New Password!</h2>
          </div>
          <p className="fp-sub">
            {email ? `${email} ke liye naya password set karein.` : 'Naya password set karein.'}
          </p>

          <form id="contact-form" onSubmit={handleSubmit}>
            {msg.text && (
              <div className={`fp-alert ${msg.type}`}>{msg.text}</div>
            )}

            <div className="fp-field">
              <input
                className="fp-input"
                name="password"
                type={show ? 'text' : 'password'}
                placeholder="Enter the New Password"
                autoComplete="new-password"
                value={form.password}
                onChange={handleChange}
                required
              />
              <button type="button" className="fp-toggle" onClick={() => setShow(!show)}>
                {show ? 'Hide' : 'Show'}
              </button>
            </div>

            <div className="fp-field">
              <input
                className="fp-input"
                name="confirm"
                type={show ? 'text' : 'password'}
                placeholder="Confirm New Password"
                autoComplete="new-password"
                value={form.confirm}
                onChange={handleChange}
                required
              />
            </div>

            <button className="fp-btn" type="submit" disabled={loading}>
              {loading ? 'Saving...' : 'New Password'}
            </button>
          </form>

          <Link to="/Login" className="fp-back">← Back to Login</Link>
        </div>
      </div>
    </>
  )
}