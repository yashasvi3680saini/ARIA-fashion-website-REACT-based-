import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

export default function LoginPage() {
  const [tab, setTab] = useState('login');
  const [captcha, setCaptcha] = useState('');
  const [captchaInput, setCaptchaInput] = useState('');
  const { showToast, theme, toggleTheme } = useShop();
  const navigate = useNavigate();

  const generateCaptcha = useCallback(() => {
    const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptcha(code);
  }, []);

  useEffect(() => {
    generateCaptcha();
  }, [generateCaptcha]);

  function handleLogin(e) {
    e.preventDefault();
    if (captchaInput.trim().toUpperCase() === captcha) {
      showToast('Login successful!');
      navigate('/');
    } else {
      showToast('Invalid Captcha code! Please try again.');
      setCaptchaInput('');
      generateCaptcha();
    }
  }

  function handleSignup(e) {
    e.preventDefault();
    showToast('Account created successfully!');
    navigate('/');
  }

  return (
    <div className="auth-page">
      <button
        type="button"
        className="theme-switch theme-switch--floating"
        onClick={toggleTheme}
        aria-pressed={theme === 'dark'}
        aria-label="Toggle theme"
      >
        <span className="theme-switch__thumb">
          {theme === 'light' ? '☀' : '☾'}
        </span>
      </button>

      <div className="auth-visual" />

      <div className="auth-panel">
        <div className="auth-container">
          <div className="auth-header">
            <Link to="/" className="auth-logo">ARIA</Link>
            <p style={{ fontSize: '0.85rem', color: '#666' }}>Welcome back to luxury fashion</p>
          </div>

          <div className="auth-tabs">
            <button
              type="button"
              className={`tab-btn${tab === 'login' ? ' active' : ''}`}
              onClick={() => setTab('login')}
            >
              Login
            </button>
            <button
              type="button"
              className={`tab-btn${tab === 'signup' ? ' active' : ''}`}
              onClick={() => setTab('signup')}
            >
              Sign Up
            </button>
          </div>

          {tab === 'login' ? (
            <form className="form-panel active" onSubmit={handleLogin}>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" className="form-control" required placeholder="name@domain.com" />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input type="password" className="form-control" required placeholder="••••••••" />
              </div>
              <div className="form-group">
                <label>Security Captcha</label>
                <div className="captcha-wrap">
                  <div className="captcha-box">{captcha}</div>
                  <button type="button" className="btn-refresh" onClick={generateCaptcha} title="Refresh Captcha">
                    🔄
                  </button>
                </div>
                <input
                  type="text"
                  className="form-control"
                  required
                  placeholder="Enter captcha string"
                  value={captchaInput}
                  onChange={(e) => setCaptchaInput(e.target.value)}
                />
              </div>
              <button type="submit" className="btn-submit">Sign In</button>
            </form>
          ) : (
            <form className="form-panel active" onSubmit={handleSignup}>
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" className="form-control" required placeholder="Your Name" />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" className="form-control" required placeholder="name@domain.com" />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input type="password" className="form-control" required placeholder="••••••••" />
              </div>
              <button type="submit" className="btn-submit">Create Account</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
