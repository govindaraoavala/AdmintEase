import { useState } from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Eye, EyeOff, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useSignup } from '../hooks/useSignup';
import { formatError } from '../utils/errorFormatter';
import './Signup.css';

const benefits = [
  'Manage unlimited leads from WhatsApp & web forms',
  'AI admission bot answers parents 24/7',
  'Digital fee collection with instant receipts',
  'Detailed analytics & admission reports',
];

export default function Signup() {
  const [form, setForm] = useState({
    schoolName: '',
    adminName: '',
    email: '',
    phone: '',
    city: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword,        setShowPassword]        = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [validationError,     setValidationError]     = useState('');

  const { mutate: signup, isPending, error } = useSignup();

  const set = (field: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm(prev => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    if (form.password.length < 8) {
      setValidationError('Password must be at least 8 characters.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setValidationError('Passwords do not match.');
      return;
    }

    const { confirmPassword: _, ...payload } = form;
    signup(payload);
  };

  const isFormFilled =
    form.schoolName && form.adminName && form.email &&
    form.phone && form.city && form.password && form.confirmPassword;

  const displayError = validationError || (error ? formatError(error, 'Sign-up failed. Please try again.') : '');

  return (
    <div className="signup-page">
      {/* Left — Brand Panel */}
      <div className="signup-brand">
        <div className="signup-brand-content">
          <div className="signup-brand-logo"><GraduationCap size={32} /></div>
          <h1 className="signup-brand-name">AdmitEase</h1>
          <p className="signup-brand-tagline">Start your free trial today</p>
          <p className="signup-brand-subtitle">
            Join 500+ schools already automating their admissions with AdmitEase.
          </p>

          <div className="signup-benefits">
            {benefits.map(b => (
              <div key={b} className="signup-benefit-item">
                <CheckCircle2 size={17} className="signup-benefit-icon" />
                <span>{b}</span>
              </div>
            ))}
          </div>

          <div className="signup-brand-badge">
            <div className="signup-badge-avatar">SV</div>
            <div>
              <p className="signup-badge-quote">"Admissions went up 40% in our first term."</p>
              <p className="signup-badge-author">— Sri Vidya School, Bengaluru</p>
            </div>
          </div>
        </div>
        <div className="signup-brand-pattern" />
      </div>

      {/* Right — Form Panel */}
      <div className="signup-form-panel">
        <div className="signup-form-container">
          <div className="signup-form-header">
            <h2 className="signup-form-title">Create your account</h2>
            <p className="signup-form-subtitle">Set up AdmitEase for your school in 2 minutes</p>
          </div>

          {displayError && (
            <div className="signup-error-alert">
              <span>{displayError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="signup-form" noValidate>
            <div className="signup-row">
              <div className="form-group">
                <label htmlFor="su-school-name" className="form-label">School Name</label>
                <input
                  id="su-school-name"
                  type="text"
                  className="form-input"
                  placeholder="Sri Vidya School"
                  value={form.schoolName}
                  onChange={set('schoolName')}
                  autoComplete="organization"
                />
              </div>
              <div className="form-group">
                <label htmlFor="su-admin-name" className="form-label">Your Name</label>
                <input
                  id="su-admin-name"
                  type="text"
                  className="form-input"
                  placeholder="Admin full name"
                  value={form.adminName}
                  onChange={set('adminName')}
                  autoComplete="name"
                />
              </div>
            </div>

            <div className="signup-row">
              <div className="form-group">
                <label htmlFor="su-email" className="form-label">Work Email</label>
                <input
                  id="su-email"
                  type="email"
                  className="form-input"
                  placeholder="admin@srividya.school"
                  value={form.email}
                  onChange={set('email')}
                  autoComplete="email"
                />
              </div>
              <div className="form-group">
                <label htmlFor="su-phone" className="form-label">Phone Number</label>
                <input
                  id="su-phone"
                  type="tel"
                  className="form-input"
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={set('phone')}
                  autoComplete="tel"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="su-city" className="form-label">City</label>
              <input
                id="su-city"
                type="text"
                className="form-input"
                placeholder="Bengaluru"
                value={form.city}
                onChange={set('city')}
                autoComplete="address-level2"
              />
            </div>

            <div className="signup-row">
              <div className="form-group">
                <label htmlFor="su-password" className="form-label">Password</label>
                <div className="login-pwd-input-wrap">
                  <input
                    id="su-password"
                    type={showPassword ? 'text' : 'password'}
                    className="form-input"
                    placeholder="Min. 8 characters"
                    value={form.password}
                    onChange={set('password')}
                    autoComplete="new-password"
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
              <div className="form-group">
                <label htmlFor="su-confirm-password" className="form-label">Confirm Password</label>
                <div className="login-pwd-input-wrap">
                  <input
                    id="su-confirm-password"
                    type={showConfirmPassword ? 'text' : 'password'}
                    className="form-input"
                    placeholder="Repeat password"
                    value={form.confirmPassword}
                    onChange={set('confirmPassword')}
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    className="login-eye-btn"
                    onClick={() => setShowConfirmPassword(v => !v)}
                    aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                  >
                    {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
            </div>

            <button
              type="submit"
              id="signup-submit-btn"
              className={`btn btn-primary btn-lg signup-submit-btn ${isPending ? 'loading' : ''}`}
              disabled={isPending || !isFormFilled}
            >
              {isPending ? (
                <><span className="login-spinner" /> Creating account...</>
              ) : (
                <>Create Account <ArrowRight size={18} /></>
              )}
            </button>
          </form>

          <p className="signup-signin-prompt">
            Already have an account?{' '}
            <Link to="/login" className="login-support-link">Sign in</Link>
          </p>

          <p className="signup-terms">
            By creating an account you agree to our{' '}
            <a href="#terms" className="login-support-link">Terms of Service</a> and{' '}
            <a href="#privacy" className="login-support-link">Privacy Policy</a>.
          </p>
        </div>

        <p className="login-copyright">© 2025 AdmitEase. All rights reserved.</p>
      </div>
    </div>
  );
}
