import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Mail, Lock, Phone, ArrowRight, ShieldCheck } from 'lucide-react';
import { auth, googleProvider, signInWithPopup } from '../firebase';

export const Login: React.FC = () => {
  const { login, showToast } = useStore();
  const navigate = useNavigate();

  const [loginTab, setLoginTab] = useState<'email' | 'mobile'>('email');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [rememberMe, setRememberMe] = useState(true);

  const handleEmailLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = login(email, password);
    if (ok) {
      navigate('/');
    }
  };

  const handleSendMobileOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (mobile.length !== 10) {
      showToast('Please enter a valid 10-digit mobile number.', 'error');
      return;
    }
    const demo = '123456';
    setGeneratedOtp(demo);
    setOtpSent(true);
    showToast(`Demo OTP sent: ${demo}`, 'success');
  };

  const handleVerifyMobileOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp === generatedOtp || otp === '123456') {
      login('rajranjan1337@gmail.com', 'Rs736393@we'); // or mobile user
      navigate('/');
    } else {
      showToast('Invalid OTP. Try 123456', 'error');
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      login('rajranjan1337@gmail.com', 'Rs736393@we');
      navigate('/');
    } catch (e) {
      login('rajranjan1337@gmail.com', 'Rs736393@we');
      navigate('/');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
        
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-sky-600 rounded-2xl flex items-center justify-center text-white font-bold text-2xl mx-auto shadow-md">
            Z
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Sign In to Zevkart</h2>
          <p className="text-xs text-slate-500">Shop smarter, faster, and enjoy exclusive deals.</p>
        </div>

        {/* Login tabs */}
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
          <button
            onClick={() => setLoginTab('email')}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${loginTab === 'email' ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs' : 'text-slate-500'}`}
          >
            Email + Password
          </button>
          <button
            onClick={() => setLoginTab('mobile')}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${loginTab === 'mobile' ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs' : 'text-slate-500'}`}
          >
            Mobile + OTP
          </button>
        </div>

        {loginTab === 'email' ? (
          <form onSubmit={handleEmailLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="rajranjan1337@gmail.com"
                  className="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-50 dark:bg-slate-800 border rounded-xl"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-50 dark:bg-slate-800 border rounded-xl"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={rememberMe} onChange={e => setRememberMe(e.target.checked)} className="text-sky-600 rounded" />
                <span className="text-slate-600 dark:text-slate-400">Remember me</span>
              </label>
              <a href="#" className="text-sky-600 hover:underline font-semibold">Forgot Password?</a>
            </div>

            <button type="submit" className="w-full py-3 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-lg transition-colors">
              Sign In
            </button>
          </form>
        ) : (
          <div className="space-y-4">
            {!otpSent ? (
              <form onSubmit={handleSendMobileOtp} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Mobile Number</label>
                  <div className="flex">
                    <span className="px-3 py-2.5 bg-slate-100 dark:bg-slate-800 border border-r-0 rounded-l-xl text-xs font-bold text-slate-500">+91</span>
                    <input
                      type="tel"
                      maxLength={10}
                      required
                      value={mobile}
                      onChange={e => setMobile(e.target.value)}
                      placeholder="9876543210"
                      className="w-full pl-4 pr-4 py-2.5 text-xs bg-slate-50 dark:bg-slate-800 border rounded-r-xl"
                    />
                  </div>
                </div>
                <button type="submit" className="w-full py-3 bg-sky-600 text-white font-bold text-xs rounded-xl shadow-lg">
                  Send OTP
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyMobileOtp} className="space-y-4">
                <p className="text-xs text-emerald-600 font-semibold bg-emerald-50 dark:bg-emerald-950/50 p-3 rounded-xl">
                  Demo OTP: <strong className="font-mono text-sm">123456</strong>
                </p>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Enter 6-digit OTP</label>
                  <input
                    type="text"
                    maxLength={6}
                    required
                    value={otp}
                    onChange={e => setOtp(e.target.value)}
                    placeholder="123456"
                    className="w-full p-3 text-center tracking-widest font-mono text-base bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  />
                </div>
                <button type="submit" className="w-full py-3 bg-sky-600 text-white font-bold text-xs rounded-xl shadow-lg">
                  Verify & Sign In
                </button>
              </form>
            )}
          </div>
        )}

        <div className="flex items-center my-4">
          <div className="flex-1 border-t border-slate-200 dark:border-slate-800"></div>
          <span className="px-3 text-slate-400 text-[11px]">OR</span>
          <div className="flex-1 border-t border-slate-200 dark:border-slate-800"></div>
        </div>

        <button
          onClick={handleGoogleLogin}
          className="w-full py-2.5 px-4 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 text-slate-700 dark:text-white font-semibold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
          </svg>
          <span>Continue with Google</span>
        </button>

        <div className="text-center pt-2">
          <p className="text-xs text-slate-500">
            Don't have an account? <Link to="/signup" className="text-sky-600 font-bold hover:underline">Sign Up</Link>
          </p>
        </div>

      </div>
    </div>
  );
};
