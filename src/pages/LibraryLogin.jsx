import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../utils/supabase';

// sessionStorage — clears on refresh for security

const DOT_COUNT = 26;
function FloatingDots() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
      {Array.from({ length: DOT_COUNT }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute block rounded-full bg-white"
          style={{
            width: Math.random() * 2.5 + 0.8,
            height: Math.random() * 2.5 + 0.8,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -(Math.random() * 40 + 15), 0],
            opacity: [0, Math.random() * 0.18 + 0.04, 0],
          }}
          transition={{
            duration: Math.random() * 7 + 5,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

function EyeIcon({ open }) {
  return open ? (
    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  ) : (
    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function LoginField({ label, icon, type, value, onChange, placeholder, autoComplete, children }) {
  return (
    <div>
      <label className="block text-white/35 text-[10px] font-bold mb-2 uppercase tracking-[0.18em]">{label}</label>
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-white/20 group-focus-within:text-white/50 transition-colors duration-200">
          {icon}
        </div>
        <input
          type={type}
          value={value}
          onChange={onChange}
          required
          autoComplete={autoComplete}
          placeholder={placeholder}
          className="w-full bg-white/[0.04] border border-white/[0.07] rounded-xl pl-11 pr-4 py-3.5 text-white text-sm placeholder-white/[0.14] focus:outline-none focus:border-white/25 focus:bg-white/[0.07] transition-all duration-200 font-sora"
        />
        {children}
      </div>
    </div>
  );
}

export default function LibraryLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { data, error: fetchError } = await supabase
        .from('site_settings')
        .select('library_username, library_password')
        .eq('id', 1)
        .single();

      if (fetchError || !data) { setError('Configuration error. Contact the administrator.'); return; }
      if (!data.library_username || !data.library_password) { setError('Library access has not been configured yet.'); return; }

      if (data.library_username === username && data.library_password === password) {
        sessionStorage.setItem('library_auth', 'true');
        // Store fixed expiry: 30 minutes from now — persists across refreshes
        sessionStorage.setItem('library_expiry', String(Date.now() + 30 * 60 * 1000));
        navigate('/library/browse');
      } else {
        setError('Invalid credentials. Access denied.');
      }
    } catch {
      setError('Connection error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center relative overflow-hidden font-sora p-4">

      {/* Grid texture */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.022) 1px, transparent 1px), linear-gradient(90deg,rgba(255,255,255,0.022) 1px,transparent 1px)',
          backgroundSize: '52px 52px',
        }}
      />

      {/* Ambient glow blobs */}
      <div className="absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.025) 0%, transparent 65%)' }} />
      <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.018) 0%, transparent 65%)' }} />

      <FloatingDots />

      {/* ── MAIN CARD ── */}
      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-[900px]"
      >
        <div className="grid lg:grid-cols-[1.1fr_1fr] rounded-3xl overflow-hidden border border-white/[0.06] shadow-[0_40px_120px_rgba(0,0,0,0.7)]">

          {/* ── LEFT PANEL (form) ── */}
          <div className="relative bg-[#0a0a0a] flex flex-col justify-center p-8 lg:p-12">

            {/* Mobile logo */}
            <div className="flex items-center gap-2 mb-8 lg:hidden">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
                  fill="none" stroke="black" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                </svg>
              </div>
              <span className="text-white font-extrabold text-sm tracking-tight">Private Library</span>
            </div>

            {/* Heading */}
            <div className="mb-8">
              <motion.h2
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.45 }}
                className="text-white text-3xl font-extrabold tracking-tight leading-tight"
              >
                Enter credentials
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
                className="text-white/30 text-sm mt-2"
              >
                Access requires an invitation
              </motion.p>
            </div>

            {/* Form */}
            <motion.form
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.45 }}
              onSubmit={handleLogin}
              className="space-y-4"
            >
              <LoginField
                label="Username"
                autoComplete="username"
                type="text"
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="Enter your username"
                icon={
                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24"
                    fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                }
              />

              <LoginField
                label="Password"
                autoComplete="current-password"
                type={showPw ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter your password"
                icon={
                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24"
                    fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                }
              >
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={() => setShowPw(v => !v)}
                  className="absolute inset-y-0 right-0 px-4 flex items-center text-white/25 hover:text-white/60 transition-colors"
                >
                  <EyeIcon open={showPw} />
                </button>
              </LoginField>

              {/* Error */}
              <AnimatePresence>
                {error && (
                  <motion.div
                    key="err"
                    initial={{ opacity: 0, y: -6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-start gap-3 bg-red-500/[0.08] border border-red-500/20 text-red-400 text-xs rounded-xl px-4 py-3 font-medium"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"
                      fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                      className="shrink-0 mt-0.5">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    {error}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: loading ? 1 : 1.012 }}
                whileTap={{ scale: loading ? 1 : 0.988 }}
                className="w-full rounded-xl py-3.5 font-bold text-sm tracking-wide disabled:opacity-40 transition-all mt-2"
                style={{ background: 'white', color: 'black', boxShadow: '0 0 40px rgba(255,255,255,0.22), 0 4px 20px rgba(0,0,0,0.4)' }}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    Verifying...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    Enter Library
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"
                      fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </span>
                )}
              </motion.button>
            </motion.form>

            {/* Back link */}
            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex items-center justify-center gap-1.5 text-white/[0.18] text-xs font-medium hover:text-white/45 transition-colors mt-5"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
              Back to Portfolio
            </button>

            <p className="text-center text-white/[0.07] text-[9px] tracking-[0.2em] uppercase mt-5">
              Private access only · Auth expires on refresh
            </p>
          </div>

          {/* ── RIGHT PANEL (decorative) ── */}
          <div className="relative hidden lg:flex flex-col justify-between p-10 bg-white overflow-hidden">
            {/* Black angled slash on left */}
            <div className="absolute -left-20 top-0 bottom-0 w-40 bg-[#050505] skew-x-[-6deg] origin-top-left z-10" />

            {/* Top wordmark */}
            <div className="relative z-20 flex justify-end">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="flex items-center gap-2"
              >
                <div className="w-7 h-7 bg-black rounded-lg flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"
                    fill="none" stroke="white" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                  </svg>
                </div>
                <span className="text-black font-extrabold text-sm tracking-tight">Private Library</span>
              </motion.div>
            </div>

            {/* Hero text */}
            <div className="relative z-20 flex-1 flex flex-col justify-center py-10 text-right">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.55 }}
                className="text-black/40 text-xs font-bold uppercase tracking-[0.2em] mb-4"
              >
                Curated Collection
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.55 }}
                className="text-black text-5xl font-extrabold leading-[1.08] tracking-tighter"
              >
                Personal
                <br />
                Digital
                <br />
                Library.
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="text-black/40 text-sm mt-6 leading-relaxed ml-auto max-w-[220px]"
              >
                A private curated collection of books and knowledge resources.
              </motion.p>
            </div>

            {/* Bottom tags */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65 }}
              className="relative z-20 flex flex-col items-end gap-2"
            >
              {[
                { icon: '📚', label: 'Curated book collection' },
                { icon: '🔒', label: 'Invite-only access' },
                { icon: '🔄', label: 'Session expires on refresh' },
              ].map(({ icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-black/40 text-xs font-medium">
                  <span>{label}</span>
                  <span>{icon}</span>
                </div>
              ))}
            </motion.div>
          </div>

        </div>
      </motion.div>
    </div>
  );
}
