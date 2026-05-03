import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, Loader2, User, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ActionButton from '../components/ActionButton';

export default function SignUp() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const navigate = useNavigate();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords don't match";
    }
    if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      navigate('/login');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#f8f8f8] relative overflow-hidden flex items-center justify-center pt-28 pb-20 px-4">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-[15%] right-[5%] w-64 h-64 bg-brand-yellow/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-[15%] left-[5%] w-80 h-80 bg-brand-yellow/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.03]" 
             style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      </div>

      <div className="w-full max-w-2xl relative">
        {/* Decorative Shapes */}
        <motion.div 
          animate={{ scale: [1, 1.1, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute -top-12 -right-12 w-28 h-28 bg-brand-yellow border-4 border-brand-black -z-10 rounded-full hidden lg:block"
        />
        <motion.div 
          animate={{ x: [0, 20, 0] }}
          transition={{ duration: 7, repeat: Infinity }}
          className="absolute -bottom-8 -left-8 w-20 h-20 bg-brand-black border-4 border-brand-yellow -z-10 rounded-2xl hidden lg:block rotate-45"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border border-gray-100 rounded-[3rem] p-8 md:p-14 shadow-2xl relative overflow-hidden"
        >
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-black font-display text-brand-black mb-4 tracking-tighter leading-none">
              Create <br className="md:hidden" /> Account
            </h1>
            <p className="text-gray-500 font-bold text-lg max-w-sm mx-auto">
              Already have an account? <Link to="/login" className="text-brand-black hover:text-brand-yellow transition-colors font-black underline decoration-4 underline-offset-4 decoration-brand-yellow">Login</Link>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-brand-black uppercase tracking-[0.2em] ml-1">Username</label>
                <div className="relative group">
                  <div className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-black transition-colors">
                    <User size={18} />
                  </div>
                  <input 
                    name="username"
                    value={formData.username}
                    onChange={handleInputChange}
                    type="text" 
                    placeholder="Enter username" 
                    required
                    className="w-full h-16 pl-14 pr-6 bg-[#f8f8f8] border-2 border-transparent rounded-2xl font-bold focus:border-brand-black focus:bg-white outline-none transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-brand-black uppercase tracking-[0.2em] ml-1">Email</label>
                <div className="relative group">
                  <div className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-black transition-colors">
                    <Mail size={18} />
                  </div>
                  <input 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    type="email" 
                    placeholder="Enter email" 
                    required
                    className="w-full h-16 pl-14 pr-6 bg-[#f8f8f8] border-2 border-transparent rounded-2xl font-bold focus:border-brand-black focus:bg-white outline-none transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-brand-black uppercase tracking-[0.2em] ml-1">Password</label>
                <div className="relative group">
                  <div className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-black transition-colors">
                    <Lock size={18} />
                  </div>
                  <input 
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    type={showPassword ? 'text' : 'password'} 
                    placeholder="••••••••" 
                    required
                    className={`w-full h-16 pl-14 pr-12 bg-[#f8f8f8] border-2 rounded-2xl font-bold outline-none transition-all ${
                      errors.password ? 'border-red-500' : 'border-transparent focus:border-brand-black focus:bg-white'
                    }`}
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-brand-black transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.password && <p className="text-[10px] font-black text-red-500 uppercase ml-1">{errors.password}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-brand-black uppercase tracking-[0.2em] ml-1">Confirm</label>
                <div className="relative group">
                  <div className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-black transition-colors">
                    <Lock size={18} />
                  </div>
                  <input 
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    type="password" 
                    placeholder="••••••••" 
                    required
                    className={`w-full h-16 pl-14 pr-6 bg-[#f8f8f8] border-2 rounded-2xl font-bold outline-none transition-all ${
                      errors.confirmPassword ? 'border-red-500' : 'border-transparent focus:border-brand-black focus:bg-white'
                    }`}
                  />
                </div>
                {errors.confirmPassword && <p className="text-[10px] font-black text-red-500 uppercase ml-1">{errors.confirmPassword}</p>}
              </div>
            </div>

            <div className="flex items-center gap-3 px-1 py-1 group cursor-pointer">
              <div className="w-6 h-6 rounded-lg border-2 border-brand-black flex items-center justify-center transition-colors group-hover:bg-brand-yellow mt-0.5">
                 <CheckCircle2 size={14} className="text-brand-black opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <span className="text-xs font-bold text-gray-500 leading-snug">
                I agree to the <span className="text-brand-black font-black underline">Terms of Service</span> and <span className="text-brand-black font-black underline">Privacy Policy</span>.
              </span>
            </div>

            <ActionButton 
              disabled={isLoading}
              className="w-full h-16 bg-brand-black text-white rounded-2xl font-black text-xl uppercase tracking-[0.1em] hover:bg-brand-yellow hover:text-brand-black transition-all shadow-xl disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3 group mt-4"
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin" /> 
                  Signup Now
                </>
              ) : 'Signup Now'}
            </ActionButton>

            {/* Social Login */}
            <div className="text-center py-4">
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-6">Or Login With</span>
              <div className="flex justify-center gap-6">
                {['Facebook', 'Twitter', 'Google'].map((social, i) => (
                  <button 
                    key={i} 
                    type="button"
                    className="w-12 h-12 rounded-full border border-gray-100 bg-brand-yellow flex items-center justify-center font-black text-base shadow-sm hover:translate-y-px hover:shadow-md transition-all group/social"
                  >
                    <span className="transform group-hover/social:scale-110 group-hover/social:rotate-6 transition-transform">
                      {social === 'Twitter' ? '𝕏' : social[0]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </form>
        </motion.div>

        {/* Floating circles decoration */}
        <div className="absolute top-[40%] -left-16 space-y-4 hidden xl:block">
           <div className="w-3 h-3 bg-brand-yellow rounded-full" />
           <div className="w-3 h-3 bg-brand-black/10 rounded-full" />
           <div className="w-3 h-3 bg-brand-yellow rounded-full" />
        </div>
      </div>
    </div>
  );
}
