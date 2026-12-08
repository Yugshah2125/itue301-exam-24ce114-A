import { useState } from 'react';

export default function LoginPage() {
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
  });
  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleToggleMode = () => {
    setIsRegister((prev) => !prev);
    setStatusMessage('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatusMessage(
      isRegister
        ? 'Registration form submitted (ready for API wiring).'
        : 'Login form submitted (ready for API wiring).'
    );
  };

  return (
    <section className="page-container auth-page">
      <div className="card form-card">
        <div className="auth-header">
          <h1>{isRegister ? 'Create Account' : 'Sign In to SwiftParcel'}</h1>
          <p className="subtitle">
            {isRegister
              ? 'Register as a customer to book and track parcels.'
              : 'Enter your credentials to manage your shipments.'}
          </p>
        </div>

        <div className="auth-toggle" role="tablist" aria-label="Authentication mode">
          <button
            type="button"
            role="tab"
            aria-selected={!isRegister}
            className={`toggle-btn ${!isRegister ? 'active' : ''}`}
            onClick={() => {
              setIsRegister(false);
              setStatusMessage('');
            }}
          >
            Login
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={isRegister}
            className={`toggle-btn ${isRegister ? 'active' : ''}`}
            onClick={() => {
              setIsRegister(true);
              setStatusMessage('');
            }}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="form-stack">
          {isRegister && (
            <>
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Aarav Mehta"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  required
                />
              </div>
            </>
          )}

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
            />
          </div>

          {statusMessage && (
            <p className="info-banner" role="status">
              {statusMessage}
            </p>
          )}

          <button type="submit" className="btn btn-primary btn-full">
            {isRegister ? 'Register' : 'Login'}
          </button>
        </form>

        <p className="auth-switch-text">
          {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button
            type="button"
            className="btn-link"
            onClick={handleToggleMode}
          >
            {isRegister ? 'Login here' : 'Register here'}
          </button>
        </p>
      </div>
    </section>
  );
}
