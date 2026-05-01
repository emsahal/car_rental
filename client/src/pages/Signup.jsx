import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signup } from '../api/auth';
import './AuthPage.css';
import { useToast } from '../components/useToast';
import { useAuth } from '../context/useAuth';

const Signup = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '', role: 'customer' });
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
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (message) setMessage(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      name: form.name.trim().replace(/\s+/g, ' '),
      email: form.email.trim().toLowerCase(),
      password: form.password,
      role: form.role,
    };

    if (!payload.name || !payload.email || !payload.password) {
      setMessage('Name, email, and password are required');
      return;
    }
    if (payload.password.length < 6) {
      setMessage('Password must be at least 6 characters');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setMessage('Passwords do not match');
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      const response = await signup(payload);
      auth.login(response.token);
      toast.success('Account created and signed in.', { title: 'Welcome aboard' });
      navigate(response.user?.role === 'dealer' ? '/dealer-dashboard' : '/dashboard', { replace: true });
    } catch (error) {
      setMessage(error.message);
      toast.error(error.message || 'Unable to create account.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page signup-page">
      <div
        className="auth-bg"
        style={{ backgroundImage: 'url(https://lh3.googleusercontent.com/aida-public/AB6AXuDIGGrnTGzaODIr_tkjZ0aeEYyD9kyP7XX2THKoGVwtfYNYwNkV39jaxEgDZIPd9jlXfjHMNkJkqa6IZ79PILaeSk3BD5U9gqZNteDqgfrrIE7tLjMI9yD7JSY5u6E9aGJkcSj80daam12izIdl-xKLATGHPAio9SXxWiiS9K-uBnCJqJTc6f0du-yjlKA-FKdSeoiI1wN9xEnirhAcR4DI1VirG1joUtGXi1nV-2P_OkJRcmEA3FzTsgxHPOisRY2AX2j7EnPgrow)' }}
      />
      <div className="auth-panel">
        <div className="auth-brand">MERCEDES-BENZ</div>
        <h1>Join the Elite.</h1>
        <p className="auth-sub">
          Create your account and step into the world of Mercedes-Benz excellence. Whether you're a customer or dealer,
          your digital experience starts here.
        </p>

        <div className="auth-form-box">
          <h2>Create Account</h2>
          <p>Sign up as a customer or dealer to join the platform.</p>
          <form onSubmit={handleSubmit}>
            <label className="auth-field">
              Full Name
              <input name="name" type="text" value={form.name} onChange={handleChange} placeholder="Your full name" required />
            </label>
            <label className="auth-field">
              Email Address
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required />
            </label>
            <label className="auth-field">
              Password
              <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Min. 6 characters" required minLength={6} />
            </label>
            <label className="auth-field">
              Confirm Password
              <input name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} placeholder="Repeat your password" required minLength={6} />
            </label>
            <div className="auth-role-picker">
              <button
                type="button"
                className={`auth-role-btn ${form.role === 'customer' ? 'active' : ''}`}
                onClick={() => setForm((prev) => ({ ...prev, role: 'customer' }))}
              >
                <span className="material-symbols-outlined">person</span>
                Customer
              </button>
              <button
                type="button"
                className={`auth-role-btn ${form.role === 'dealer' ? 'active' : ''}`}
                onClick={() => setForm((prev) => ({ ...prev, role: 'dealer' }))}
              >
                <span className="material-symbols-outlined">storefront</span>
                Dealer
              </button>
            </div>
            {message && <p className="auth-message error">{message}</p>}
            <button type="submit" className="btn primary auth-submit" disabled={loading}>
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>
          <p className="auth-switch">
            Already have an account? <Link to="/login">Sign In</Link>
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

export default Signup;
