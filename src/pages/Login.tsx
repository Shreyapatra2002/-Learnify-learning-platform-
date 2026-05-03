import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ActionButton from '../components/ActionButton';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulate API call
    setTimeout(() => {
      if (email === 'admin@example.com' && password === 'password') {
        navigate('/');
      } else {
        setError('Invalid email or password. Try admin@example.com / password');
        setIsLoading(false);
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#f8f8f8] relative overflow-hidden flex items-center justify-center pt-28 pb-20 px-4">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-[10%] left-[5%] w-64 h-64 bg-brand-yellow/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-[10%] right-[5%] w-96 h-96 bg-brand-yellow/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.03]" 
             style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      </div>

      <div className="w-full max-w-xl relative">
        {/* Decorative Shapes */}
        <motion.div 
          animate={{ y: [0, -10, 0], rotate: [45, 55, 45] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute -top-12 -left-12 w-24 h-24 bg-brand-yellow border-4 border-brand-black -z-10 rounded-2xl hidden md:block"
        />
        <motion.div 
          animate={{ y: [0, 10, 0], rotate: [0, 15, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute -bottom-8 -right-8 w-16 h-16 bg-brand-black border-4 border-brand-yellow -z-10 rounded-full hidden md:block"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border border-gray-100 rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative overflow-hidden"
        >
          {/* Header */}
          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-black font-display text-brand-black mb-4 tracking-tight">
              Login
            </h1>
            <p className="text-gray-500 font-bold text-lg">
              Don't have an account? <Link to="/signup" className="text-brand-black hover:text-brand-yellow transition-colors font-black underline decoration-4 underline-offset-4 decoration-brand-yellow">Sign Up</Link>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <AnimatePresence>
              {error && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-red-50 border-2 border-red-200 text-red-600 p-4 rounded-xl text-sm font-black text-center"
                >
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-2">
              <label className="text-xs font-black text-brand-black uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative group">
                <div className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-black transition-colors">
                  <Mail size={20} />
                </div>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email" 
                  required
                  className="w-full h-16 pl-14 pr-6 bg-[#f8f8f8] border-2 border-transparent rounded-2xl font-bold focus:border-brand-black focus:bg-white outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-xs font-black text-brand-black uppercase tracking-widest">Password</label>
                <Link to="#" className="text-[10px] font-black text-brand-black uppercase tracking-widest hover:text-brand-yellow transition-colors underline decoration-2 underline-offset-4 decoration-brand-yellow">Forgot Password?</Link>
              </div>
              <div className="relative group">
                <div className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-black transition-colors">
                  <Lock size={20} />
                </div>
                <input 
                  type={showPassword ? 'text' : 'password'} 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  required
                  className="w-full h-16 pl-14 pr-14 bg-[#f8f8f8] border-2 border-transparent rounded-2xl font-bold focus:border-brand-black focus:bg-white outline-none transition-all"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 hover:text-brand-black transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <ActionButton 
              disabled={isLoading}
              className="w-full h-16 bg-brand-black text-white rounded-2xl font-black text-xl uppercase tracking-widest hover:bg-brand-yellow hover:text-brand-black transition-all shadow-xl disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3 group"
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin" /> 
                  Logging in...
                </>
              ) : 'Login Now'}
            </ActionButton>

            <div className="relative py-4 flex items-center gap-4">
              <div className="flex-1 h-px bg-gray-100"></div>
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Or Continue With</span>
              <div className="flex-1 h-px bg-gray-100"></div>
            </div>

            <div className="flex justify-center gap-6">
              {[
                { icon: 'Facebook', color: 'hover:bg-brand-black hover:text-white' },
                { icon: 'Twitter', color: 'hover:bg-brand-black hover:text-white' },
                { icon: 'Google', color: 'hover:bg-brand-yellow hover:text-brand-black hover:shadow-[0_0_20px_rgba(255,214,0,0.6)]' }
              ].map((social, i) => (
                <button 
                  key={i} 
                  type="button"
                  className={`w-14 h-14 rounded-2xl border-2 border-gray-100 flex items-center justify-center text-xl font-black shadow-sm transition-all ${social.color} group relative`}
                >
                  <span className="transform transition-transform group-hover:scale-110">
                    {social.icon === 'Google' ? 'G' : social.icon[0]}
                  </span>
                </button>
              ))}
            </div>
          </form>
        </motion.div>

        {/* Decorative elements */}
        <div className="absolute top-1/2 -right-8 w-6 h-6 bg-brand-yellow border-2 border-brand-black rounded-full hidden lg:block" />
        {/* Removed black dot element */}
      </div>
    </div>
  );
}
