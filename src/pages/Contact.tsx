import { Link } from 'react-router-dom';
import { ChevronRight, Phone, Mail, MapPin, ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';
import ActionButton from '../components/ActionButton';

export default function Contact() {
  return (
    <div className="min-h-screen bg-white">
      {/* HERO SECTION */}
      <section className="pt-32 pb-20 bg-[#fbfbfb] px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:flex-1">
            {/* Breadcrumbs */}
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-8">
              <Link to="/" className="hover:text-brand-black transition-colors">Home</Link>
              <div className="flex gap-1 items-center">
                <ChevronRight size={10} strokeWidth={4} />
                <ChevronRight size={10} strokeWidth={4} className="-ml-2" />
              </div>
              <span className="text-brand-black">Contact Us</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black font-display text-brand-black mb-8 leading-[0.95] tracking-tight">
              Contacts
            </h1>

            <p className="text-lg md:text-xl text-gray-500 font-medium leading-relaxed max-w-xl mb-12">
              Egestas sed tempus urna et pharetra. Leo integer malesuada nunc vel. 
              Libero id faucibus nisl tincidunt eget nullam non nisi. Faucibus turpis 
              in eu mi bibendum neque egestas
            </p>

            <div className="flex flex-col md:flex-row gap-4 w-full max-w-xl">
              <div className="flex-1 relative">
                <input 
                  type="text" 
                  placeholder="What do you want to learn ?" 
                  className="w-full h-16 px-8 bg-white border border-gray-200 rounded-xl font-bold text-brand-black placeholder:text-gray-400 focus:border-brand-black outline-none transition-colors"
                />
              </div>
              <ActionButton className="h-16 px-10 bg-[#1a1914] text-white rounded-xl font-black uppercase tracking-widest hover:bg-brand-yellow hover:text-brand-black transition-all shadow-xl">
                Search
              </ActionButton>
            </div>
          </div>

          {/* Right illustration */}
          <div className="lg:flex-1 relative flex justify-center lg:justify-end">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative z-10 w-full max-w-[600px]"
            >
              <img 
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800" 
                alt="Contact us illustration" 
                className="w-full h-auto rounded-[2rem] border border-gray-100 shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CONTACT INFO SECTION */}
      <section className="py-32 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20">
          <div className="lg:w-1/3">
            <h2 className="text-4xl md:text-5xl font-black font-display text-brand-black mb-8 leading-tight">
              Contact Us
            </h2>
            <p className="text-gray-500 font-medium text-lg leading-relaxed mb-16">
              Viverra maecenas accumsan lacus vel facilisis volutpat. Faucibus purus in massa tempor nec feugiat nisl
            </p>

            <div className="space-y-12">
              {[
                {
                  icon: Phone,
                  title: "Call Us",
                  lines: ["(101) 222 123 456", "(102) 333 234 674"]
                },
                {
                  icon: Mail,
                  title: "Email Address",
                  lines: ["info-collab@example.com", "collab-support@exampmple.com"]
                },
                {
                  icon: MapPin,
                  title: "Reach Us",
                  lines: ["31 Sunset Road, Gales Ferry,", "6335 United States"]
                }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-6 group">
                  <div className="w-16 h-16 bg-brand-yellow rounded-2xl flex items-center justify-center shrink-0 shadow-lg group-hover:-translate-y-1 transition-transform">
                    <item.icon size={24} className="text-brand-black" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-brand-black mb-2">{item.title}</h3>
                    {item.lines.map((line, j) => (
                      <p key={j} className="text-gray-500 font-bold">{line}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-2/3">
            <div className="w-full h-[500px] rounded-[2.5rem] overflow-hidden border border-gray-100 shadow-2xl relative">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.2528082187!2d-74.11976373946229!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1714390000000!5m2!1sen!2s" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* SUPPORT FORM SECTION */}
      <section className="py-32 px-4 md:px-8 bg-[#fbfbfb] relative overflow-hidden">
         {/* Decorative elements */}
         <div className="absolute top-20 right-20 w-16 h-16 bg-brand-yellow rotate-45 transform-gpu opacity-50 blur-sm"></div>
         <div className="absolute bottom-20 left-20 w-24 h-24 bg-brand-yellow rotate-12 transform-gpu opacity-30 blur-xl"></div>
         
         <div className="max-w-4xl mx-auto relative z-10 text-center">
            <h2 className="text-4xl md:text-5xl font-black font-display text-brand-black mb-20 leading-tight">
              Contact Our Support Team to <br /> Know What You Want
            </h2>

            <form className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              <div className="space-y-2">
                <label className="text-sm font-black text-brand-black uppercase tracking-wider ml-1">Name</label>
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  className="w-full h-16 px-6 bg-white border border-gray-200 rounded-xl font-bold focus:border-brand-black outline-none transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-black text-brand-black uppercase tracking-wider ml-1">Email</label>
                <input 
                  type="email" 
                  placeholder="Your Email" 
                  className="w-full h-16 px-6 bg-white border border-gray-200 rounded-xl font-bold focus:border-brand-black outline-none transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-black text-brand-black uppercase tracking-wider ml-1">Phone</label>
                <input 
                  type="tel" 
                  placeholder="Your Phone" 
                  className="w-full h-16 px-6 bg-white border border-gray-200 rounded-xl font-bold focus:border-brand-black outline-none transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-black text-brand-black uppercase tracking-wider ml-1">Subject</label>
                <div className="relative">
                  <select className="w-full h-16 px-6 bg-white border border-gray-200 rounded-xl font-bold focus:border-brand-black outline-none appearance-none cursor-pointer">
                    <option>Choose Subject</option>
                    <option>General Inquiry</option>
                    <option>Technical Support</option>
                    <option>Course Access</option>
                    <option>Partnership</option>
                  </select>
                  <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={20} />
                </div>
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-sm font-black text-brand-black uppercase tracking-wider ml-1">Message</label>
                <textarea 
                  placeholder="Type Your Message" 
                  rows={6}
                  className="w-full px-6 py-6 bg-white border border-gray-200 rounded-xl font-bold focus:border-brand-black outline-none transition-colors resize-none"
                ></textarea>
              </div>
              
              <div className="md:col-span-2 mt-4">
                <ActionButton className="w-full h-20 bg-brand-black text-white rounded-xl font-black uppercase tracking-[0.2em] hover:bg-brand-yellow hover:text-brand-black hover:shadow-[0_0_30px_rgba(255,214,0,0.6)] transition-all shadow-2xl">
                  Send Your Message
                </ActionButton>
              </div>
            </form>
         </div>
      </section>

      {/* PARTNERS LOGOS */}
      <section className="py-24 px-4 md:px-8 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-center text-3xl md:text-4xl font-black font-display text-brand-black mb-20 leading-tight">
            Employees of These <br /> Companies Study With Us
          </h3>
          
          <div className="flex flex-wrap items-center justify-center gap-12 md:gap-24 opacity-60 hover:opacity-100 transition-opacity">
            {/* Using text representations or simple stylized text for logos as seen in image */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 grid grid-cols-2 gap-0.5">
                <div className="bg-orange-500"></div><div className="bg-green-500"></div>
                <div className="bg-blue-500"></div><div className="bg-yellow-500"></div>
              </div>
              <span className="text-2xl font-bold text-gray-800">Microsoft</span>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-3xl font-black text-blue-600 italic">intel</span>
            </div>
            
            <div className="flex items-center gap-px">
              <span className="text-3xl font-medium text-red-500">Alphabet</span>
            </div>
            
            <div className="text-3xl font-black tracking-tighter text-black">WiX</div>
            
            <div className="flex flex-col items-center gap-0">
               <div className="flex gap-0.5">
                 {[1,2,3,4,5].map(i => <div key={i} className="w-1.5 h-6 bg-blue-700" style={{ height: `${i * 4 + 10}px` }}></div>)}
               </div>
               <span className="text-xl font-bold text-blue-800">cisco</span>
            </div>
            
            <div className="flex flex-col">
              <span className="text-3xl font-black text-black">amazon</span>
              <div className="w-full h-1 bg-brand-yellow rounded-full -mt-1 -rotate-3 translate-x-2"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
