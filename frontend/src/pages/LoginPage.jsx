import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import client from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
  });
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const resetMessages = () => {
    setStatusMessage('');
    setErrorMessage('');
  };

  const handleToggleMode = () => {
    setIsRegister((prev) => !prev);
    resetMessages();
  };

  const navigateByRole = (data) => {
    const role = data?.role ?? data?.customer?.role ?? data?.user?.role;
    navigate(role === 'agent' ? '/agent' : '/my-parcels');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    resetMessages();
    setSubmitting(true);

    try {
      if (isRegister) {
        const res = await client.post('/auth/register', {
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          password: formData.password,
        });

        if (res.data?.token) {
          login(res.data);
          navigateByRole(res.data);
          return;
        }

        try {
          const loginRes = await client.post('/auth/login', {
            email: formData.email,
            password: formData.password,
          });
          login(loginRes.data);
          navigateByRole(loginRes.data);
        } catch {
          setIsRegister(false);
          setStatusMessage('Registration successful! Please sign in with your credentials.');
        }
      } else {
        const res = await client.post('/auth/login', {
          email: formData.email,
          password: formData.password,
        });
        login(res.data);
        navigateByRole(res.data);
      }
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.message ||
        'Authentication failed. Please try again.';
      setErrorMessage(msg);
    } finally {
      setSubmitting(false);
    }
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
              resetMessages();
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
              resetMessages();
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

          {errorMessage && (
            <p className="error-banner" role="alert">
              {errorMessage}
            </p>
          )}

          {statusMessage && (
            <p className="info-banner" role="status">
              {statusMessage}
            </p>
          )}

          <button
            type="submit"
            className="btn btn-primary btn-full"
            disabled={submitting}
          >
            {submitting
              ? isRegister
                ? 'Registering...'
                : 'Signing in...'
              : isRegister
              ? 'Register'
              : 'Login'}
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
