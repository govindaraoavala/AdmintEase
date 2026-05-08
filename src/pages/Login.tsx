import { useState } from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, MessageCircle, Bot, FileText, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { useLogin } from '../hooks/useLogin';
import { formatError } from '../utils/errorFormatter';
import './Login.css';

const features = [
  { icon: MessageCircle, title: 'WhatsApp Campaigns', desc: 'Reach 1000s of parents instantly with automated WhatsApp messages' },
  { icon: Bot,           title: 'AI Admission Bot',   desc: 'AI-powered bot answers parent queries 24/7 in local languages' },
  { icon: FileText,      title: 'Digital Forms',       desc: 'Paperless admission forms with instant document collection' },
];

export default function Login() {
  const [email, setEmail]               = useState('');
  const [password, setPassword]         = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const { mutate: login, isPending, error } = useLogin();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    login({ email, password });
  };

  return (
    <div className="login-page">
      {/* Left — Brand Panel */}
      <div className="login-brand">
        <div className="login-brand-content">
          <div className="login-brand-logo"><GraduationCap size={32} /></div>
          <h1 className="login-brand-name">AdmitEase</h1>
          <p className="login-brand-tagline">Automate School Admissions</p>
          <p className="login-brand-subtitle">
            The smartest platform for modern schools to manage admissions end-to-end.
          </p>

          <div className="login-features">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="login-feature-card">
                <div className="login-feature-icon"><Icon size={20} /></div>
                <div>
                  <h3 className="login-feature-title">{title}</h3>
                  <p className="login-feature-desc">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="login-brand-stats">
            <div className="login-stat"><span className="login-stat-num">500+</span><span className="login-stat-label">Schools</span></div>
            <div className="login-stat-divider" />
            <div className="login-stat"><span className="login-stat-num">2L+</span><span className="login-stat-label">Admissions</span></div>
            <div className="login-stat-divider" />
            <div className="login-stat"><span className="login-stat-num">98%</span><span className="login-stat-label">Satisfaction</span></div>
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
              <span>{formatError(error, 'Login failed. Please check your credentials.')}</span>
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
                <button type="button" className="login-forgot-link" id="forgot-password-btn">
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
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              id="login-submit-btn"
              className={`btn btn-primary btn-lg login-submit-btn ${isPending ? 'loading' : ''}`}
              disabled={isPending || !email || !password}
            >
              {isPending ? (
                <><span className="login-spinner" /> Signing in...</>
              ) : (
                <>Login <ArrowRight size={18} /></>
              )}
            </button>
          </form>

          <p className="login-form-footer">
            New to AdmitEase?{' '}
            <Link to="/signup" className="login-support-link">Create a free account</Link>
          </p>
          <p className="login-form-footer" style={{ marginTop: 8 }}>
            Need help?{' '}
            <a href="mailto:support@admitease.in" className="login-support-link">Contact support</a>
          </p>
        </div>

        <p className="login-copyright">© 2025 AdmitEase. All rights reserved.</p>
      </div>
    </div>
  );
}
