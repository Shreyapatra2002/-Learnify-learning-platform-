import { Link } from 'react-router-dom';
import { Search, ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white relative overflow-hidden flex flex-col items-center justify-center px-4 py-32">
      {/* Background Decorations */}
      <div className="absolute top-20 right-20 w-12 h-12 bg-brand-yellow/20 rotate-45 flex items-center justify-center">
         <div className="w-8 h-8 bg-brand-yellow"></div>
      </div>
      <div className="absolute bottom-40 left-20 w-12 h-12 bg-brand-yellow/20 rotate-45 flex items-center justify-center">
         <div className="w-8 h-8 bg-brand-yellow"></div>
      </div>
      
      {/* Top Left Geometric Line */}
      <div className="absolute top-0 left-0 w-80 h-32 border-l-2 border-t-2 border-gray-100 -translate-x-16 -translate-y-16 rotate-45"></div>
      
      {/* Bottom Right Geometric Shape */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-brand-yellow/10 rounded-full translate-x-1/2 translate-y-1/2 -z-10"></div>
      <div className="absolute bottom-0 right-0 w-32 h-32 border-r-2 border-b-2 border-gray-100 translate-x-8 translate-y-8 rotate-45"></div>

      <div className="relative z-10 max-w-4xl w-full text-center">
        {/* Illustration */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12 flex justify-center"
        >
          <div className="neo-image-shadow bg-white overflow-hidden max-w-[600px] w-full">
            <img 
              src="/images/error_image.png"
            />
          </div>
        </motion.div>

        <h1 className="text-5xl md:text-7xl font-black font-display text-brand-black mb-8 leading-tight tracking-tight">
          Page Not Found
        </h1>

        <p className="text-lg md:text-xl text-gray-500 font-medium leading-relaxed max-w-2xl mx-auto mb-12">
          Egestas sed tempus urna et pharetra. Leo integer malesuada nunc vel. 
          Libero id faucibus nisl tincidunt eget nullam non nisi. Faucibus turpis 
          in eu mi bibendum neque egestas
        </p>

        <div className="flex flex-col md:flex-row gap-0 w-full max-w-xl mx-auto border-2 border-brand-black rounded-2xl overflow-hidden shadow-[-12px_12px_0px_0px_#1a1914]">
          <input 
            type="text" 
            placeholder="What do you want to learn ?" 
            className="flex-1 h-16 md:h-20 px-10 bg-white outline-none font-bold text-brand-black placeholder:text-gray-400"
          />
          <button className="h-16 md:h-20 px-12 bg-[#1a1914] text-white font-black uppercase tracking-widest hover:bg-brand-yellow hover:text-brand-black transition-all">
            Search
          </button>
        </div>

        <div className="mt-16">
          <Link to="/" className="text-sm font-black uppercase tracking-widest text-brand-black border-b-4 border-brand-yellow hover:border-brand-black transition-all pb-1">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
