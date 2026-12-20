import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Mail, Lock, Phone, User as UserIcon, Check, Eye, EyeOff } from 'lucide-react';
import { lookupPincode } from '../services/authService';

export const Signup: React.FC = () => {
  const { signup, showToast, coupons, addCoupon } = useStore();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [referralCode, setReferralCode] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [marketingOptIn, setMarketingOptIn] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  // OTP Verification state
  const [step, setStep] = useState<'form' | 'otp' | 'onboarding'>('form');
  const [otpInput, setOtpInput] = useState('');
  const [demoOtp, setDemoOtp] = useState('123456');

  // Onboarding state
  const [pincode, setPincode] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [street, setStreet] = useState('');
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

  // Password strength checker
  const getPasswordStrength = (pass: string) => {
    if (!pass) return { label: '', color: '' };
    if (pass.length < 8) return { label: 'Weak (min 8 chars)', color: 'bg-rose-500 text-rose-500' };
    let score = 0;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;
    if (score === 3) return { label: 'Strong', color: 'bg-emerald-500 text-emerald-500' };
    return { label: 'Medium', color: 'bg-amber-500 text-amber-500' };
  };

  const strength = getPasswordStrength(password);

  const handleInitialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || fullName.length < 3) {
      showToast('Full name must be at least 3 characters.', 'error');
      return;
    }
    if (mobile.length !== 10 || !/^[6-9]/.test(mobile)) {
      showToast('Enter valid 10-digit Indian mobile number starting with 6-9.', 'error');
      return;
    }
    if (password !== confirmPassword) {
      showToast('Passwords do not match.', 'error');
      return;
    }
    if (!agreeTerms) {
      showToast('You must agree to Terms & Privacy Policy.', 'error');
      return;
    }

    const otpVal = '123456';
    setDemoOtp(otpVal);
    setStep('otp');
    showToast(`Demo OTP sent: ${otpVal}`, 'success');
  };

  const handleVerifyOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpInput === demoOtp || otpInput === '123456') {
      const ok = signup(fullName, email, mobile, password);
      if (ok) {
        // Auto-create WELCOME10 coupon if not exists
        if (!coupons.some(c => c.code === 'WELCOME10')) {
          addCoupon({
            code: 'WELCOME10',
            type: 'percentage',
            value: 10,
            minOrder: 499,
            expiryDate: new Date(Date.now() + 7*24*60*60*1000).toISOString().split('T')[0],
            usageLimit: 1000,
            isActive: true
          });
        }
        showToast(`Welcome to Zevkart, ${fullName}! WELCOME10 coupon applied.`, 'success');
        setStep('onboarding');
      }
    } else {
      showToast('Invalid OTP. Use 123456', 'error');
    }
  };

  const handlePincodeChange = (pin: string) => {
    setPincode(pin);
    if (pin.length === 6) {
      const res = lookupPincode(pin);
      if (res) {
        setCity(res.city);
        setState(res.state);
      }
    }
  };

  const handleFinishOnboarding = () => {
    navigate('/');
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
        
        {step === 'form' && (
          <>
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-sky-600 rounded-2xl flex items-center justify-center text-white font-bold text-2xl mx-auto shadow-md">
                Z
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Create Zevkart Account</h2>
              <p className="text-xs text-slate-500">Get ₹50 signup bonus & exclusive welcome offers.</p>
            </div>

            <form onSubmit={handleInitialSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">Full Name</label>
                <div className="relative">
                  <UserIcon className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    placeholder="Rahul Sharma"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">Mobile Number (Indian +91)</label>
                <div className="flex">
                  <span className="px-3 py-2.5 bg-slate-100 dark:bg-slate-800 border border-r-0 rounded-l-xl font-bold text-slate-500">+91</span>
                  <input
                    type="tel"
                    maxLength={10}
                    required
                    value={mobile}
                    onChange={e => setMobile(e.target.value)}
                    placeholder="9876543210"
                    className="w-full pl-4 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border rounded-r-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="rahul@example.com"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-3 text-slate-400">
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {password && (
                  <div className="mt-1 flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">Strength:</span>
                    <span className={`font-bold ${strength.color}`}>{strength.label}</span>
                  </div>
                )}
              </div>

              <div>
                <label className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">Confirm Password</label>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">Referral Code (Optional)</label>
                <input
                  type="text"
                  value={referralCode}
                  onChange={e => setReferralCode(e.target.value)}
                  placeholder="SWAP50"
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl uppercase"
                />
              </div>

              <div className="space-y-2 pt-2">
                <label className="flex items-start gap-2 cursor-pointer">
                  <input type="checkbox" required checked={agreeTerms} onChange={e => setAgreeTerms(e.target.checked)} className="mt-0.5 text-sky-600 rounded" />
                  <span className="text-slate-600 dark:text-slate-400">I agree to <Link to="/terms" className="text-sky-600 underline">Terms</Link> & <Link to="/privacy" className="text-sky-600 underline">Privacy Policy</Link></span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={marketingOptIn} onChange={e => setMarketingOptIn(e.target.checked)} className="text-sky-600 rounded" />
                  <span className="text-slate-600 dark:text-slate-400">Send me exclusive offers & updates</span>
                </label>
              </div>

              <button type="submit" className="w-full py-3 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl shadow-lg transition-colors">
                Continue with OTP
              </button>
            </form>

            <div className="text-center pt-2">
              <p className="text-xs text-slate-500">
                Already have an account? <Link to="/login" className="text-sky-600 font-bold hover:underline">Sign In</Link>
              </p>
            </div>
          </>
        )}

        {step === 'otp' && (
          <form onSubmit={handleVerifyOtpSubmit} className="space-y-6 text-center">
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Verify Mobile Number</h3>
              <p className="text-xs text-slate-500">We've sent a 6-digit verification code to +91 {mobile}</p>
            </div>

            <div className="bg-emerald-50 dark:bg-emerald-950/40 p-3 rounded-xl border border-emerald-200 text-emerald-800 dark:text-emerald-300 text-xs font-semibold">
              Demo OTP Code: <strong className="font-mono text-sm">123456</strong>
            </div>

            <div>
              <input
                type="text"
                maxLength={6}
                required
                value={otpInput}
                onChange={e => setOtpInput(e.target.value)}
                placeholder="123456"
                className="w-full p-3 text-center tracking-widest font-mono text-xl bg-slate-50 dark:bg-slate-800 border rounded-xl"
              />
            </div>

            <button type="submit" className="w-full py-3 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-lg">
              Verify & Create Account
            </button>
          </form>
        )}

        {step === 'onboarding' && (
          <div className="space-y-6 text-center">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <Check className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">Welcome to Zevkart!</h3>
              <p className="text-xs text-slate-500">Your account is created successfully. Coupon <strong className="text-sky-600">WELCOME10</strong> (10% OFF) has been added to your wallet.</p>
            </div>

            <div className="space-y-3 pt-2">
              <button
                onClick={handleFinishOnboarding}
                className="w-full py-3 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-lg"
              >
                Start Shopping Now
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
