import React, { useState } from 'react'
import { reset_password } from '../../api/auth'

export default function Reset_Password() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg('');
    try {
      const res = await reset_password(form);

      alert(res.data.message);
      window.location.href = '/login';
    } catch (err) {
      setMsg(err.response?.data?.message || 'Reset Password error');
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        .fp-wrap { --fp-primary: #ff4d4d;
          min-height: 80vh; display: flex; align-items: center; justify-content: center; padding: 60px 15px; }
        .fp-card { width: 100%; max-width: 480px; background: #fff; border-radius: 16px;
          padding: 40px 35px; box-shadow: 0 10px 35px rgba(0,0,0,.10); border-top: 5px solid var(--fp-primary); }
        .fp-card .section-tittle span { color: var(--fp-primary); font-weight: 600; letter-spacing: 1px; text-transform: uppercase; font-size: 14px; }
        .fp-card .section-tittle h2 { margin: 8px 0 20px; font-size: 28px; }
        .fp-input { width: 100%; height: 52px; padding: 0 18px; border: 1px solid #e2e2e2; border-radius: 8px;
          background: #f9f9f9; font-size: 15px; transition: all .25s; outline: none; }
        .fp-input:focus { border-color: var(--fp-primary); background: #fff; box-shadow: 0 0 0 3px rgba(255,77,77,.15); }
        .fp-error { color: #d93025; font-weight: 600; font-size: 14px; margin-bottom: 15px; }
        .fp-btn { width: 100%; height: 50px; border-radius: 8px; font-weight: 600; font-size: 15px; cursor: pointer;
          transition: all .25s; border: 2px solid var(--fp-primary); background: var(--fp-primary); color: #fff; }
        .fp-btn:hover:not(:disabled) { filter: brightness(.9); transform: translateY(-2px); }
        .fp-btn:disabled { opacity: .65; cursor: not-allowed; }
        @media (max-width: 480px) { .fp-card { padding: 30px 20px; } }
      `}</style>

      <div className="fp-wrap">
        <div className="fp-card">
          <div className="section-tittle">
            <span>Reset Password</span>
            <h2>Enter the New Password!</h2>
          </div>

          <form id="contact-form" onSubmit={handleSubmit}>
            {msg && <p className="fp-error">{msg}</p>}

            <div className="form-box subject-icon mb-30">
              <input
                className="fp-input"
                name="email"
                type="email"
                placeholder="Enter Your Email"
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-box subject-icon mb-30">
              <input
                className="fp-input"
                name="password"
                type="password"
                placeholder="Enter the New Password"
                onChange={handleChange}
                required
              />
            </div>

            <button className="fp-btn" type="submit" disabled={loading}>
              {loading ? 'Saving...' : 'New Password'}
            </button>
          </form>
        </div>
      </div>
    </>
  )
}