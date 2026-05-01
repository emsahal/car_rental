import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../api/auth';
import './AuthPage.css';
import { useToast } from '../components/useToast';
import { useAuth } from '../context/useAuth';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const toast = useToast();
  const auth = useAuth();

  useEffect(() => {
    if (!auth.isAuthenticated) return;
    navigate(auth.isDealer ? '/dealer-dashboard' : '/dashboard', { replace: true });
  }, [auth.isAuthenticated, auth.isDealer, navigate]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (message) setMessage(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      email: form.email.trim().toLowerCase(),
      password: form.password,
    };

    if (!payload.email || !payload.password) {
      setMessage('Email and password are required');
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      const response = await login(payload);
      auth.login(response.token);
      toast.success('Signed in successfully.', { title: 'Welcome back' });
      navigate(response.user?.role === 'dealer' ? '/dealer-dashboard' : '/dashboard', { replace: true });
    } catch (error) {
      setMessage(error.message);
      toast.error(error.message || 'Unable to sign in.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-bg" style={{ backgroundImage: 'url(https://lh3.googleusercontent.com/aida-public/AB6AXuChEiV_wJl6RZ5lNEJZrvuV0OR65bRzRevb75pJVPnFsOPo3Y_7Pw8Fhujri57BKCLxR7kxhFTEq5q_mNsab5hlspxjTdzs827yp-p_1KYg_njN9hfRcPyuUcoxlbp2h5rtC2iq99l7tfZx0dyvMryqrafD9Xr5O0Psk94VanSaE31AcqQAu7cJfN-U-U4ikwbo_U8WprsWcXmltKwXws7kSwoPqifPjTLv5yYVnc2mxHLM3AZ7f8493H8oLsMEW9WqMOLOvcNc9K0)' }} />
      <div className="auth-panel">
        <div className="auth-brand">MERCEDES-BENZ</div>
        <h1>Excellence Unlocked.</h1>
        <p className="auth-sub">
          Access your personalized Mercedes-Benz ecosystem. From remote vehicle management to exclusive member services,
          every detail is engineered for perfection.
        </p>

        <div className="auth-form-box">
          <h2>Member Access</h2>
          <p>Enter your credentials to manage your digital garage.</p>
          <form onSubmit={handleSubmit}>
            <label className="auth-field">
              Email Address
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required />
            </label>
            <label className="auth-field">
              Password
              <div className="auth-field-row">
                <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="********" required minLength={6} />
                <a href="#forgot" className="auth-forgot">Forgot?</a>
              </div>
            </label>
            {message && <p className="auth-message error">{message}</p>}
            <button type="submit" className="btn primary auth-submit" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
          <p className="auth-switch">
            New to Mercedes-Benz?{' '}
            <Link to="/signup">Create an Account</Link>
          </p>
        </div>

        <div className="auth-footer-links">
          <a href="#privacy">Privacy Policy</a>
          <a href="#legal">Legal Notice</a>
          <a href="#cookies">Cookies</a>
          <a href="#sustainability">Sustainability</a>
        </div>
      </div>
    </div>
  );
};

export default Login;
