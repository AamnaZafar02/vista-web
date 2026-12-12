import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, User, Eye, EyeOff, LogIn } from 'lucide-react';

const Login = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const { signInWithGoogle, signInWithEmail, signUpWithEmail, isAdmin } = useAuth();
  const navigate = useNavigate();

  // Handle successful login redirect
  const handleRedirect = (adminStatus) => {
    if (adminStatus) {
      navigate('/admin');
    } else {
      navigate('/');
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    setLoading(true);
    try {
      await signInWithGoogle();
      // Auth state change will handle redirect or we can check isAdmin after a short delay
      // For OAuth, we usually rely on onAuthStateChange in App/Navbar
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      if (isRegister) {
        await signUpWithEmail(email, password, fullName);
        setSuccess('Account created! Please check your email to confirm your account.');
      } else {
        const { user: loggedInUser } = await signInWithEmail(email, password);
        // We check admin status manually here for immediate redirect
        const ADMIN_EMAILS = ['admin-vista@gmail.com', 'muhammad.asif2@riphah.edu.pk'];
        const isUserAdmin = loggedInUser && ADMIN_EMAILS.includes(loggedInUser.email);
        handleRedirect(isUserAdmin);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: 'calc(100vh - 150px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 'clamp(1.25rem, 3vw, 2.5rem) clamp(1rem, 3vw, 2rem)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background blobs */}
      <div style={{ position: 'absolute', top: '-10%', left: '-10%', width: 'min(500px, 80vw)', height: 'min(500px, 80vw)', background: 'radial-gradient(circle, rgba(0,0,128,0.10) 0%, transparent 70%)', borderRadius: '50%', zIndex: 0 }} />
      <div style={{ position: 'absolute', bottom: '-10%', right: '-10%', width: 'min(500px, 80vw)', height: 'min(500px, 80vw)', background: 'radial-gradient(circle, rgba(255,179,0,0.12) 0%, transparent 70%)', borderRadius: '50%', zIndex: 0 }} />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="glass"
        style={{ width: '100%', maxWidth: '460px', padding: 'clamp(1.5rem, 4vw, 2.85rem)', position: 'relative', zIndex: 1, borderTop: '4px solid var(--color-primary)' }}
      >
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
          <img src="/logo3.png" alt="VISTA" style={{ height: '58px', marginBottom: '1rem' }} />
          <h1 style={{ fontSize: 'clamp(1.45rem, 1.3rem + 0.8vw, 1.85rem)', marginBottom: '0.45rem' }}>
            {isRegister ? 'Create Account' : 'Welcome Back'}
          </h1>
          <p style={{ color: 'var(--color-text-light)', marginBottom: 0 }}>
            {isRegister ? 'Join the VISTA research community' : 'Sign in to your VISTA account'}
          </p>
        </div>

        {/* Google Button */}
        <button
          onClick={handleGoogleLogin}
          disabled={loading}
          style={{
            width: '100%', minHeight: '46px', padding: '0.8rem 1rem', borderRadius: 'var(--radius-md)',
            border: '1px solid var(--glass-border)', backgroundColor: 'var(--color-bg)',
            color: 'var(--color-text)', cursor: 'pointer', display: 'flex',
            alignItems: 'center', justifyContent: 'center', gap: '0.75rem',
            fontSize: '0.98rem', fontWeight: '600', marginBottom: '1.35rem',
            transition: 'all 0.25s ease'
          }}
          onMouseOver={e => e.currentTarget.style.borderColor = 'var(--color-primary)'}
          onMouseOut={e => e.currentTarget.style.borderColor = 'var(--glass-border)'}
        >
          <svg width="20" height="20" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Continue with Google
        </button>

        {/* Divider */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.35rem' }}>
          <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--glass-border)' }} />
          <span style={{ color: 'var(--color-text-light)', fontSize: '0.85rem' }}>or</span>
          <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--glass-border)' }} />
        </div>

        {/* Email Form */}
        <form onSubmit={handleEmailSubmit}>
          {isRegister && (
            <div style={{ marginBottom: '1rem', position: 'relative' }}>
              <User size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-light)' }} />
              <input
                className="vista-input"
                type="text" placeholder="Full Name" value={fullName}
                onChange={e => setFullName(e.target.value)} required
                style={{ paddingLeft: '3rem' }}
              />
            </div>
          )}

          <div style={{ marginBottom: '1rem', position: 'relative' }}>
            <Mail size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-light)' }} />
            <input
              className="vista-input"
              type="email" placeholder="Email Address" value={email}
              onChange={e => setEmail(e.target.value)} required
              style={{ paddingLeft: '3rem' }}
            />
          </div>

          <div style={{ marginBottom: '1.4rem', position: 'relative' }}>
            <Lock size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-light)' }} />
            <input
              className="vista-input"
              type={showPassword ? 'text' : 'password'} placeholder="Password" value={password}
              onChange={e => setPassword(e.target.value)} required minLength={6}
              style={{ paddingLeft: '3rem', paddingRight: '3rem' }}
            />
            <button type="button" onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              style={{ position: 'absolute', right: '0.85rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-light)', padding: '0.25rem' }}>
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {error && (
            <div style={{ padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', backgroundColor: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#EF4444', marginBottom: '1rem', fontSize: '0.9rem' }}>
              {error}
            </div>
          )}

          {success && (
            <div style={{ padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', backgroundColor: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)', color: '#22C55E', marginBottom: '1rem', fontSize: '0.9rem' }}>
              {success}
            </div>
          )}

          <button
            type="submit" disabled={loading}
            className="btn btn-primary"
            style={{ width: '100%', minHeight: '46px', borderRadius: 'var(--radius-md)', fontSize: '1rem', fontWeight: '600' }}
          >
            <LogIn size={18} />
            {loading ? 'Please wait...' : (isRegister ? 'Create Account' : 'Sign In')}
          </button>
        </form>

        {/* Toggle */}
        <p style={{ textAlign: 'center', marginTop: '1.4rem', marginBottom: 0, color: 'var(--color-text-light)' }}>
          {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button onClick={() => { setIsRegister(!isRegister); setError(''); setSuccess(''); }}
            style={{ background: 'none', border: 'none', color: 'var(--color-primary)', cursor: 'pointer', fontWeight: '600', fontSize: '1rem' }}>
            {isRegister ? 'Sign In' : 'Register'}
          </button>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
