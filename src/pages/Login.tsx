import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, MessageCircle, Bot, FileText, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { api } from '../services/api';
import './Login.css';

const features = [
  {
    icon: MessageCircle,
    title: 'WhatsApp Campaigns',
    desc: 'Reach 1000s of parents instantly with automated WhatsApp messages',
  },
  {
    icon: Bot,
    title: 'AI Admission Bot',
    desc: 'AI-powered bot answers parent queries 24/7 in local languages',
  },
  {
    icon: FileText,
    title: 'Digital Forms',
    desc: 'Paperless admission forms with instant document collection',
  },
];

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError('Please enter your email and password.');
      return;
    }
    setLoading(true);
    try {
      const data = await api.request('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
      });
      api.setAuthToken(data.token, data.schoolId || 'fallback-id');
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      {/* Left — Brand Panel */}
      <div className="login-brand">
        <div className="login-brand-content">
          <div className="login-brand-logo">
            <GraduationCap size={32} />
          </div>
          <h1 className="login-brand-name">AdmitEase</h1>
          <p className="login-brand-tagline">Automate School Admissions</p>
          <p className="login-brand-subtitle">
            The smartest platform for modern schools to manage admissions end-to-end.
          </p>

          <div className="login-features">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="login-feature-card">
                <div className="login-feature-icon">
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="login-feature-title">{title}</h3>
                  <p className="login-feature-desc">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="login-brand-stats">
            <div className="login-stat">
              <span className="login-stat-num">500+</span>
              <span className="login-stat-label">Schools</span>
            </div>
            <div className="login-stat-divider" />
            <div className="login-stat">
              <span className="login-stat-num">2L+</span>
              <span className="login-stat-label">Admissions</span>
            </div>
            <div className="login-stat-divider" />
            <div className="login-stat">
              <span className="login-stat-num">98%</span>
              <span className="login-stat-label">Satisfaction</span>
            </div>
          </div>
        </div>

        <div className="login-brand-pattern" />
      </div>

      {/* Right — Form Panel */}
      <div className="login-form-panel">
        <div className="login-form-container">
          <div className="login-form-header">
            <h2 className="login-form-title">Welcome back 👋</h2>
            <p className="login-form-subtitle">Sign in to your AdmitEase account</p>
          </div>

          {error && (
            <div className="login-error-alert">
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="login-form" noValidate>
            <div className="form-group">
              <label htmlFor="login-email" className="form-label">Email Address</label>
              <input
                id="login-email"
                type="email"
                className="form-input"
                placeholder="admin@srividya.school"
                value={email}
                onChange={e => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>

            <div className="form-group">
              <div className="login-pwd-header">
                <label htmlFor="login-password" className="form-label">Password</label>
                <button
                  type="button"
                  className="login-forgot-link"
                  onClick={() => {}}
                  id="forgot-password-btn"
                >
                  Forgot password?
                </button>
              </div>
              <div className="login-pwd-input-wrap">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  className="form-input"
                  placeholder="Enter your password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="login-eye-btn"
                  onClick={() => setShowPassword(v => !v)}
                  id="toggle-password-btn"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              id="login-submit-btn"
              className={`btn btn-primary btn-lg login-submit-btn ${loading ? 'loading' : ''}`}
              disabled={loading}
            >
              {loading ? (
                <><span className="login-spinner" /> Signing in...</>
              ) : (
                <>Login <ArrowRight size={18} /></>
              )}
            </button>
          </form>

          <p className="login-form-footer">
            Need help?{' '}
            <a href="mailto:support@admitease.in" className="login-support-link">
              Contact support
            </a>
          </p>
        </div>

        <p className="login-copyright">© 2025 AdmitEase. All rights reserved.</p>
      </div>
    </div>
  );
}
