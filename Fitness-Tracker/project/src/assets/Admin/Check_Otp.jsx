import React, { useState, useEffect } from 'react'
import { Check_otp, Forgot_Pass } from '../../api/auth'
import { useNavigate, Link } from 'react-router'

const Check_Otp = () => {
  const [otp, setOtp] = useState('');
  const [msg, setMsg] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);
  const [cooldown, setCooldown] = useState(30);
  const navigate = useNavigate();

  const email = localStorage.getItem('resetEmail') || '';

  // Resend ka countdown
  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const handleChange = (e) => {
    // sirf digits allow
    setOtp(e.target.value.replace(/\D/g, ''));
  };

  import React, { useState, useEffect } from 'react'
import { Check_otp, Forgot_Pass } from '../../api/auth'
import { useNavigate, Link } from 'react-router'

const Check_Otp = () => {
  const [otp, setOtp] = useState('');
  const [msg, setMsg] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);
  const [cooldown, setCooldown] = useState(30);
  const navigate = useNavigate();

  const email = localStorage.getItem('resetEmail') || '';

  // Resend ka countdown
  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const handleChange = (e) => {
    // sirf digits allow
    setOtp(e.target.value.replace(/\D/g, ''));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg({ type: '', text: '' });
    try {
      const res = await Check_otp({ email, otp });
      setMsg({ type: 'success', text: res.data.message || 'OTP verified' });
      setTimeout(() => navigate('/Reset-Password'), 1000);
    } catch (err) {
      setMsg({
        type: 'error',
        text: err.response?.data?.message || 'Invalid OTP, please try again',
      });
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (cooldown > 0 || !email) return;
    try {
      const res = await Forgot_Pass({ email });
      setMsg({ type: 'success', text: res.data.message || 'OTP sent again' });
      setCooldown(30);
    } catch (err) {
      setMsg({
        type: 'error',
        text: err.response?.data?.message || 'Could not resend OTP',
      });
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
        .fp-input.otp { text-align: center; font-size: 24px; letter-spacing: 12px; font-weight: 600; }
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
        .fp-btn.outline:hover:not(:disabled) { background: var(--fp-primary); color: #fff; transform: translateY(-2px); }
        .fp-btn.outline:disabled { opacity: .5; cursor: not-allowed; }
        .fp-back { display: block; text-align: center; margin-top: 20px; font-size: 14px; color: #777; text-decoration: none; }
        .fp-back:hover { color: var(--fp-primary); }
        @media (max-width: 480px) { .fp-card { padding: 30px 20px; } }
      `}</style>

      <div className="fp-wrap">
        <div className="fp-card">
          <div className="section-tittle">
            <span>Otp Verification</span>
            <h2>Enter Right Otp with us!</h2>
          </div>
          <p className="fp-sub">
            {email
              ? `Humne ${email} par OTP bheja hai.`
              : 'Apne email par aya hua OTP likhein.'}
          </p>

          <form id="contact-form" onSubmit={handleSubmit}>
            {msg.text && (
              <div className={`fp-alert ${msg.type}`}>{msg.text}</div>
            )}

            <div className="form-box subject-icon mb-30">
              <input
                className="fp-input otp"
                name="otp"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                placeholder="------"
                value={otp}
                onChange={handleChange}
                required
              />
            </div>

            <div className="fp-actions">
              <button
                className="fp-btn outline"
                type="button"
                onClick={handleResend}
                disabled={cooldown > 0}
              >
                {cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend OTP'}
              </button>
              <button
                className="fp-btn primary"
                type="submit"
                disabled={loading || otp.length < 4}
              >
                {loading ? 'Checking...' : 'Check Otp'}
              </button>
            </div>
          </form>

          <Link to="/Login" className="fp-back">← Back to Login</Link>
        </div>
      </div>
    </>
  )
}

export default Check_Otp

  const handleResend = async () => {
    if (cooldown > 0 || !email) return;
    try {
      const res = await Forgot_Pass({ email });
      setMsg({ type: 'success', text: res.data.message || 'OTP sent again' });
      setCooldown(30);
    } catch (err) {
      setMsg({
        type: 'error',
        text: err.response?.data?.message || 'Could not resend OTP',
      });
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
        .fp-input.otp { text-align: center; font-size: 24px; letter-spacing: 12px; font-weight: 600; }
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
        .fp-btn.outline:hover:not(:disabled) { background: var(--fp-primary); color: #fff; transform: translateY(-2px); }
        .fp-btn.outline:disabled { opacity: .5; cursor: not-allowed; }
        .fp-back { display: block; text-align: center; margin-top: 20px; font-size: 14px; color: #777; text-decoration: none; }
        .fp-back:hover { color: var(--fp-primary); }
        @media (max-width: 480px) { .fp-card { padding: 30px 20px; } }
      `}</style>

      <div className="fp-wrap">
        <div className="fp-card">
          <div className="section-tittle">
            <span>Otp Verification</span>
            <h2>Enter Right Otp with us!</h2>
          </div>
          <p className="fp-sub">
            {email
              ? `Humne ${email} par OTP bheja hai.`
              : 'Apne email par aya hua OTP likhein.'}
          </p>

          <form id="contact-form" onSubmit={handleSubmit}>
            {msg.text && (
              <div className={`fp-alert ${msg.type}`}>{msg.text}</div>
            )}

            <div className="form-box subject-icon mb-30">
              <input
                className="fp-input otp"
                name="otp"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                placeholder="------"
                value={otp}
                onChange={handleChange}
                required
              />
            </div>

            <div className="fp-actions">
              <button
                className="fp-btn outline"
                type="button"
                onClick={handleResend}
                disabled={cooldown > 0}
              >
                {cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend OTP'}
              </button>
              <button
                className="fp-btn primary"
                type="submit"
                disabled={loading || otp.length < 4}
              >
                {loading ? 'Checking...' : 'Check Otp'}
              </button>
            </div>
          </form>

          <Link to="/Login" className="fp-back">← Back to Login</Link>
        </div>
      </div>
    </>
  )
}

export default Check_Otp