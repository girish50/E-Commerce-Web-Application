import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { LogIn, UserPlus, Mail, Lock, User, ShieldAlert, Sparkles, ArrowRight, Terminal } from 'lucide-react';

export const Auth = () => {
  const { login, register } = useApp();
  const [isLoginView, setIsLoginView] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (isLoginView) {
      const res = await login(email, password);
      setLoading(false);
      if (!res.success) {
        setError(res.message || 'Invalid email or password.');
      }
    } else {
      if (!name.trim()) {
        setError('Please enter your name.');
        setLoading(false);
        return;
      }
      if (!email.trim() || !password.trim()) {
        setError('Please fill in all fields.');
        setLoading(false);
        return;
      }
      const res = await register(name, email, password);
      setLoading(false);
      if (!res.success) {
        setError(res.message || 'Registration failed.');
      }
    }
  };

  const handleQuickLogin = async (role) => {
    setError('');
    setLoading(true);
    const emailAddress = role === 'admin' ? 'admin@aura.com' : 'customer@aura.com';
    const passVal = role === 'admin' ? 'admin123' : 'customer123';
    
    // Set the inputs so the morph transitions immediately
    setEmail(emailAddress);
    setPassword(passVal);
    setIsLoginView(true);
    
    const res = await login(emailAddress, passVal);
    setLoading(false);
    if (!res.success) {
      setError(res.message || 'Quick login failed.');
    }
  };

  const isAdminTerminalActive = isLoginView && email.trim().toLowerCase() === 'admin@aura.com';

  return (
    <div className={`min-h-[85vh] flex items-center justify-center px-4 py-12 transition-colors duration-700 ${
      isAdminTerminalActive 
        ? 'bg-zinc-950 text-zinc-200' 
        : 'bg-slate-50/50 dark:bg-zinc-950/30'
    } animate-fade-in`}>
      <div className="relative w-full max-w-md">
        
        {/* Ambient background glows */}
        <div className={`absolute -top-10 -left-10 w-40 h-40 rounded-full blur-3xl transition-all duration-700 ${
          isAdminTerminalActive ? 'bg-violet-500/20' : 'bg-indigo-500/10 dark:bg-indigo-500/5'
        }`}></div>
        <div className={`absolute -bottom-10 -right-10 w-40 h-40 rounded-full blur-3xl transition-all duration-700 ${
          isAdminTerminalActive ? 'bg-fuchsia-500/20' : 'bg-violet-500/10 dark:bg-violet-500/5'
        }`}></div>
        
        {/* Main Card */}
        <div className={`relative backdrop-blur-xl shadow-2xl rounded-3xl p-8 overflow-hidden transition-all duration-500 border ${
          isAdminTerminalActive 
            ? 'bg-zinc-900/90 border-violet-500/70 shadow-violet-500/10 text-zinc-300 font-mono scale-[1.02]' 
            : 'bg-white/75 dark:bg-zinc-900/80 border-slate-200/60 dark:border-zinc-800/60'
        }`}>
          
          {/* Scanning Scanline overlay for admin terminal */}
          {isAdminTerminalActive && (
            <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,3px_100%] animate-pulse"></div>
          )}

          {/* Header */}
          <div className="text-center mb-8 flex flex-col items-center">
            <div className={`inline-flex p-3 rounded-2xl shadow-lg transition-all duration-500 ${
              isAdminTerminalActive 
                ? 'bg-violet-950/80 border border-violet-500 text-violet-400 shadow-violet-500/20 animate-pulse' 
                : 'bg-gradient-to-tr from-indigo-500 to-violet-500 text-white shadow-indigo-500/20'
            }`}>
              {isAdminTerminalActive ? <Terminal className="w-6 h-6" /> : <Sparkles className="w-6 h-6" />}
            </div>
            
            <h2 className={`text-2xl font-extrabold tracking-tight mt-4 transition-all duration-300 ${
              isAdminTerminalActive ? 'text-violet-400 uppercase tracking-widest' : 'text-slate-900 dark:text-white'
            }`}>
              {isAdminTerminalActive ? 'Aura Security Console' : isLoginView ? 'Welcome Back to AURA' : 'Create an Account'}
            </h2>
            
            <p className={`text-xs mt-1.5 max-w-[280px] mx-auto transition-all duration-300 ${
              isAdminTerminalActive ? 'text-rose-500 font-bold uppercase tracking-wider animate-pulse' : 'text-slate-500 dark:text-zinc-400'
            }`}>
              {isAdminTerminalActive 
                ? '🔒 restricted administrative terminal' 
                : isLoginView 
                  ? 'Sign in to access your dashboard' 
                  : 'Join AURA today for a curated shopping experience'
              }
            </p>
          </div>

          {/* Terminal Warning Advisory */}
          {isAdminTerminalActive && (
            <div className="mb-6 p-3 rounded-xl bg-violet-950/40 border border-violet-800/40 text-[10px] text-violet-400 leading-normal text-left font-mono">
              <span className="text-red-400 font-bold uppercase block mb-0.5">⚠️ Security Advisory:</span>
              Connection origin logged. Unauthorized operations are prosecuted. System diagnostics active.
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className={`mb-6 p-4 rounded-xl border flex items-start gap-2.5 text-xs ${
              isAdminTerminalActive 
                ? 'bg-red-950/20 border-red-900/40 text-red-400'
                : 'bg-rose-50 dark:bg-rose-950/20 border-rose-200/50 dark:border-rose-900/30 text-rose-600 dark:text-rose-400'
            }`}>
              <ShieldAlert className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLoginView && (
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600 dark:text-zinc-300">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-zinc-500" />
                  <input
                    type="text"
                    required
                    placeholder="Jane Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-950/50 outline-none text-slate-800 dark:text-zinc-200 text-sm focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/25 transition-all"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label className={`text-xs font-semibold ${
                isAdminTerminalActive ? 'text-violet-400 uppercase tracking-wider text-[10px]' : 'text-slate-600 dark:text-zinc-300'
              }`}>
                Email Address
              </label>
              <div className="relative">
                <Mail className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${
                  isAdminTerminalActive ? 'text-violet-500' : 'text-slate-400 dark:text-zinc-555'
                }`} />
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl outline-none text-sm transition-all ${
                    isAdminTerminalActive
                      ? 'bg-black border border-violet-500/40 text-violet-400 placeholder-zinc-800 focus:border-violet-400 focus:ring-1 focus:ring-violet-500/25'
                      : 'border border-slate-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-950/50 text-slate-800 dark:text-zinc-200 focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/25'
                  }`}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className={`text-xs font-semibold ${
                isAdminTerminalActive ? 'text-violet-400 uppercase tracking-wider text-[10px]' : 'text-slate-600 dark:text-zinc-300'
              }`}>
                Password
              </label>
              <div className="relative">
                <Lock className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${
                  isAdminTerminalActive ? 'text-violet-500' : 'text-slate-400 dark:text-zinc-555'
                }`} />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl outline-none text-sm transition-all ${
                    isAdminTerminalActive
                      ? 'bg-black border border-violet-500/40 text-violet-400 placeholder-zinc-800 focus:border-violet-400 focus:ring-1 focus:ring-violet-500/25'
                      : 'border border-slate-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-950/50 text-slate-800 dark:text-zinc-200 focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/25'
                  }`}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-2.5 mt-2 rounded-xl text-sm font-semibold shadow-lg transition-all flex items-center justify-center gap-2 group disabled:opacity-50 ${
                isAdminTerminalActive
                  ? 'bg-violet-650 hover:bg-violet-600 text-white shadow-violet-500/25 border border-violet-500/60 active:scale-95'
                  : 'bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-600 hover:to-violet-600 text-white shadow-indigo-500/25'
              }`}
            >
              {loading ? (
                <div className={`w-5 h-5 border-2 rounded-full animate-spin ${
                  isAdminTerminalActive ? 'border-violet-400 border-t-transparent' : 'border-white border-t-transparent'
                }`}></div>
              ) : (
                <>
                  <span>{isAdminTerminalActive ? 'ESTABLISH SECURE LINK' : isLoginView ? 'Sign In' : 'Sign Up'}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Toggle View Link */}
          <div className="mt-6 text-center">
            {isAdminTerminalActive ? (
              <span className="text-[10px] text-zinc-550 uppercase tracking-widest animate-pulse font-mono">
                CONSOLE SHIELD ACTIVE: ADMIN ONLY
              </span>
            ) : (
              <p className="text-xs text-slate-500 dark:text-zinc-500">
                {isLoginView ? "Don't have an account? " : 'Already have an account? '}
                <button
                  onClick={() => {
                    setIsLoginView(!isLoginView);
                    setError('');
                  }}
                  className="font-semibold text-indigo-500 hover:text-indigo-650 transition-colors"
                >
                  {isLoginView ? 'Sign Up' : 'Sign In'}
                </button>
              </p>
            )}
          </div>

          <div className={`relative my-6 border-t ${
            isAdminTerminalActive ? 'border-violet-900/30' : 'border-slate-100 dark:border-zinc-800'
          }`}>
            <span className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-3 text-[10px] font-bold uppercase tracking-wider ${
              isAdminTerminalActive ? 'bg-zinc-900 text-violet-500' : 'bg-white dark:bg-zinc-900 text-slate-400 dark:text-zinc-550'
            }`}>
              Testing Bypass Keys
            </span>
          </div>

          {/* 1-Click Demo Shortcut Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleQuickLogin('customer')}
              className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all hover:scale-[1.02] ${
                isAdminTerminalActive
                  ? 'bg-zinc-950 border-violet-900/40 text-zinc-500 hover:text-indigo-400 hover:border-indigo-900/60'
                  : 'border-slate-200 dark:border-zinc-800 bg-slate-50 hover:bg-slate-100 dark:bg-zinc-950/20 dark:hover:bg-zinc-850/50 text-slate-700 dark:text-zinc-300'
              }`}
            >
              <User className="w-5 h-5 text-indigo-500 mb-1" />
              <span className="text-[11px] font-bold">Demo Customer</span>
              <span className="text-[9px] opacity-70">1-Click Login</span>
            </button>
            
            <button
              type="button"
              onClick={() => handleQuickLogin('admin')}
              className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all hover:scale-[1.02] ${
                isAdminTerminalActive
                  ? 'bg-zinc-950 border-violet-500 text-violet-400 shadow-sm shadow-violet-500/10'
                  : 'border-slate-200 dark:border-zinc-800 bg-slate-50 hover:bg-slate-100 dark:bg-zinc-950/20 dark:hover:bg-zinc-850/50 text-slate-700 dark:text-zinc-300'
              }`}
            >
              <ShieldAlert className="w-5 h-5 text-violet-550 mb-1 animate-pulse" />
              <span className="text-[11px] font-bold">Demo Admin</span>
              <span className="text-[9px] opacity-70">Terminal Secure</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
