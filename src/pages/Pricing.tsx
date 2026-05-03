import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Search, Check, Plus, Minus, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Counter from '../components/Counter';
import TiltCard from '../components/TiltCard';
import ActionButton from '../components/ActionButton';

export default function Pricing() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const plans = [
    {
      name: "BASIC PLAN",
      price: "50",
      duration: "per 3 mounth",
      features: [
        "All Video for 3 Months",
        "Testing for 10 Courses",
        "Checking 5 Homework",
        "Mentor Consultation"
      ],
      recommended: false
    },
    {
      name: "STANDART PLAN",
      price: "150",
      duration: "per 6 mounth",
      features: [
        "All Video for 3 Months",
        "Testing for 10 Courses",
        "Checking 5 Homework",
        "Mentor Consultation"
      ],
      recommended: true
    },
    {
      name: "PREMIUM PLAN",
      price: "250",
      duration: "per 12 mounth",
      features: [
        "All Video for 3 Months",
        "Testing for 10 Courses",
        "Checking 5 Homework",
        "Mentor Consultation"
      ],
      recommended: false
    }
  ];

  const faqs = [
    {
      question: "How Do I Select a Course?",
      answer: "Dictum non consectetur a erat. Odio morbi quis commodo odio aenean. Blandit libero volutpat sed cras ornare arcu. Tempus urna et pharetra pharetra. Enim ut sem viverra aliquet. Nisl vel pretium lectus quam id. Augue eget arcu dictum varius duis at consectetur. Egestas dui id ornare arcu. Nec ullamcorper sit amet risus nullam eget felis eget nunc."
    },
    {
      question: "How Does Online Learning Work?",
      answer: "Dictum non consectetur a erat. Odio morbi quis commodo odio aenean. Blandit libero volutpat sed cras ornare arcu. Tempus urna et pharetra pharetra. Enim ut sem viverra aliquet. Nisl vel pretium lectus quam id. Augue eget arcu dictum varius duis at consectetur. Egestas dui id ornare arcu. Nec ullamcorper sit amet risus nullam eget felis eget nunc."
    },
    {
      question: "How Do I Access My Course?",
      answer: "Dictum non consectetur a erat. Odio morbi quis commodo odio aenean. Blandit libero volutpat sed cras ornare arcu. Tempus urna et pharetra pharetra. Enim ut sem viverra aliquet. Nisl vel pretium lectus quam id."
    },
    {
      question: "Can I Take More Than One Course at a Time?",
      answer: "Dictum non consectetur a erat. Odio morbi quis commodo odio aenean. Blandit libero volutpat sed cras ornare arcu."
    },
    {
      question: "Do I Receive Anything After I Complete a Course?",
      answer: "Dictum non consectetur a erat. Odio morbi quis commodo odio aenean. Blandit libero volutpat sed cras ornare arcu."
    },
    {
      question: "Where can I go for help?",
      answer: "Dictum non consectetur a erat. Odio morbi quis commodo odio aenean. Blandit libero volutpat sed cras ornare arcu."
    },
    {
      question: "When should I register?",
      answer: "Dictum non consectetur a erat. Odio morbi quis commodo odio aenean. Blandit libero volutpat sed cras ornare arcu."
    },
    {
      question: "Convallis posuere morbi leo urna ?",
      answer: "Dictum non consectetur a erat. Odio morbi quis commodo odio aenean. Blandit libero volutpat sed cras ornare arcu."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* HERO SECTION */}
      <section className="pt-40 pb-20 px-4 md:px-8 bg-[#f8f8f8]">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:flex-1">
            {/* Breadcrumbs */}
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-12">
              <Link to="/" className="hover:text-brand-black transition-colors">Home</Link>
              <div className="flex gap-1 items-center">
                <ChevronRight size={10} strokeWidth={4} />
                <ChevronRight size={10} strokeWidth={4} className="-ml-2" />
              </div>
              <span className="text-gray-400">Pages</span>
              <div className="flex gap-1 items-center">
                <ChevronRight size={10} strokeWidth={4} />
                <ChevronRight size={10} strokeWidth={4} className="-ml-2" />
              </div>
              <span className="text-brand-black uppercase">Pricing</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black font-display text-brand-black mb-8 tracking-tight">
              Pricing Plans
            </h1>
            <p className="text-lg font-medium text-gray-500 leading-relaxed mb-12 max-w-2xl">
              Egestas sed tempus urna et pharetra. Leo integer malesuada nunc vel. 
              Libero id faucibus nisl tincidunt eget nullam non nisi. Faucibus turpis 
              in eu mi bibendum neque egestas
            </p>

            <form className="flex max-w-xl" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="text" 
                placeholder="What do you want to learn ?" 
                className="flex-1 h-16 px-8 bg-white border border-gray-100 rounded-l-xl border-r-0 outline-none font-bold placeholder:text-gray-400 focus:border-brand-black shadow-sm"
              />
              <ActionButton className="h-16 px-10 bg-[#1a1914] text-white rounded-r-xl font-black uppercase tracking-widest hover:bg-brand-yellow hover:text-brand-black transition-all">
                Search
              </ActionButton>
            </form>
          </div>

          {/* Right Illustration */}
          <div className="lg:flex-1 relative">
            <div className="relative bg-[#1a1914] rounded-[3rem] p-8 md:p-12 border border-gray-100 shadow-2xl">
               <div className="bg-white p-4 grid grid-cols-2 gap-8 aspect-[4/3]">
                  {/* Polaroid-style placeholders */}
                  <div className="bg-[#f0f0f0] neo-image-shadow bg-white overflow-hidden border-0 relative">
                     <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400" className="w-full h-full object-cover grayscale" />
                     <div className="absolute inset-0 bg-brand-yellow/20"></div>
                  </div>
                  <div className="bg-[#f0f0f0] neo-image-shadow bg-white overflow-hidden border-0">
                     <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400" className="w-full h-full object-cover" />
                  </div>
                  <div className=" neo-image-shadow bg-white overflow-hidden border-0">
                     <img src="/images/grid_img_2.jpg" className="w-full h-full " />
                  </div>
                  <div className="bg-[#f0f0f0] neo-image-shadow bg-white overflow-hidden border-0 relative">
                     <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=400" className="w-full h-full object-cover" />
                     <div className="absolute inset-0 bg-brand-yellow/60 mix-blend-multiply"></div>
                  </div>
               </div>
            </div>
            {/* Hand Illustration decoration */}
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-brand-yellow rounded-full -z-10 blur-3xl opacity-30"></div>
          </div>
        </div>
      </section>

      
            {/* PRICING SECTION */}
            <section className="py-24 px-4 bg-[#fcfcfc] relative overflow-hidden">
              {/* Decorative shape from screenshot */}
              <motion.div 
                animate={{ scale: [1, 1.2, 1], rotate: [12, 15, 12] }}
                transition={{ duration: 6, repeat: Infinity }}
                className="absolute top-40 right-4 w-20 h-20 z-0 opacity-80 rotate-12 hidden lg:block"
              >
                <img src="/public/images/shape_img_2.png" alt="accent" referrerPolicy="no-referrer" />
              </motion.div>
      
              <div className="max-w-7xl mx-auto">
                <motion.h2 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="text-4xl md:text-6xl font-black text-center mb-16 font-display text-brand-black"
                >
                  Premium Price Packages
                </motion.h2>
      
                <div className="grid md:grid-cols-3 gap-8 items-stretch pt-8">
                  {/* BASIC PLAN */}
                  <TiltCard className="flex h-full">
                    <motion.div 
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className="bg-white rounded-xl border border-gray-100 p-10 flex flex-col items-center text-center shadow-sm hover:shadow-xl transition-shadow relative z-10 w-full h-full"
                    >
                      <h3 className="font-display font-black text-xl uppercase tracking-wider mb-8">Basic Plan</h3>
                      <div className="flex items-start mb-2">
                        <span className="text-3xl font-bold mt-2">$</span>
                        <span className="text-7xl font-black tracking-tighter">
                          <Counter value={50} />
                        </span>
                      </div>
                      <p className="text-gray-400 text-sm font-bold uppercase mb-10 tracking-widest">per 3 month</p>
                      
                      <div className="w-full h-px bg-gray-100 mb-10"></div>
      
                      <ul className="space-y-5 text-left w-full mb-12">
                        {["All Video for 3 Months", "Testing for 10 Courses", "Checking 5 Homework", "Mentor Consultation"].map((item, i) => (
                          <li key={i} className="flex items-center gap-3 font-bold text-gray-700">
                            <ChevronRight size={16} className="text-black fill-current" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
      
                      <ActionButton className="w-full py-4 px-6 border-2 border-brand-black rounded-xl font-black text-xl relative overflow-hidden group mt-auto">
                        Grav Now
                      </ActionButton>
                    </motion.div>
                  </TiltCard>
      
                  {/* STANDARD PLAN (RECOMMENDED) */}
                  <TiltCard className="flex h-full">
                    <motion.div 
                      initial={{ opacity: 0, scale: 1.02 }}
                      whileInView={{ opacity: 1, scale: 1.05 }}
                      viewport={{ once: true }}
                      className="bg-[#1a1a0d] rounded-xl border-2 border-brand-black p-10 flex flex-col items-center text-center shadow-2xl relative z-20 w-full h-full"
                    >
                      <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-brand-yellow text-brand-black font-black text-[10px] uppercase tracking-widest py-2 px-6 rounded-md shadow-md">
                        Recommended
                      </div>
                      
                      <h3 className="font-display font-black text-xl uppercase tracking-wider mb-8 text-white">Standart Plan</h3>
                      <div className="flex items-start mb-2 text-white">
                        <span className="text-3xl font-bold mt-2">$</span>
                        <span className="text-7xl font-black tracking-tighter">150</span>
                      </div>
                      <p className="text-gray-400 text-sm font-bold uppercase mb-10 tracking-widest">per 6 month</p>
                      
                      <div className="w-full h-px bg-gray-800 mb-10"></div>
      
                      <ul className="space-y-5 text-left w-full mb-12">
                        {["All Video for 3 Months", "Testing for 10 Courses", "Checking 5 Homework", "Mentor Consultation"].map((item, i) => (
                          <li key={i} className="flex items-center gap-3 font-bold text-gray-200">
                            <ChevronRight size={16} className="text-brand-yellow fill-current" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
      
                      <ActionButton className="w-full py-4 px-6 bg-brand-yellow text-brand-black border-2 border-brand-yellow rounded-xl font-black text-xl hover:brightness-110 transition-all mt-auto relative overflow-hidden group">
                        Grav Now
                      </ActionButton>
                    </motion.div>
                  </TiltCard>
      
                  {/* PREMIUM PLAN */}
                  <TiltCard className="flex h-full">
                    <motion.div 
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 }}
                      className="bg-white rounded-xl border border-gray-100 p-10 flex flex-col items-center text-center shadow-sm hover:shadow-xl transition-shadow relative z-10 w-full h-full"
                    >
                      <h3 className="font-display font-black text-xl uppercase tracking-wider mb-8">Premium Plan</h3>
                      <div className="flex items-start mb-2">
                        <span className="text-3xl font-bold mt-2">$</span>
                        <span className="text-7xl font-black tracking-tighter">
                          <Counter value={250} />
                        </span>
                      </div>
                      <p className="text-gray-400 text-sm font-bold uppercase mb-10 tracking-widest">per 12 month</p>
                      
                      <div className="w-full h-px bg-gray-100 mb-10"></div>
      
                      <ul className="space-y-5 text-left w-full mb-12">
                        {["All Video for 3 Months", "Testing for 10 Courses", "Checking 5 Homework", "Mentor Consultation"].map((item, i) => (
                          <li key={i} className="flex items-center gap-3 font-bold text-gray-700">
                            <ChevronRight size={16} className="text-black fill-current" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
      
                      <ActionButton className="w-full py-4 px-6 border-2 border-brand-black rounded-xl font-black text-xl relative overflow-hidden group mt-auto">
                        Grav Now
                      </ActionButton>
                    </motion.div>
                  </TiltCard>
                </div>
              </div>
            </section>
      
      
      {/* FAQ SECTION */}
      <section className="py-32 px-4 md:px-8 bg-[#fbfbfb]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black font-display text-brand-black mb-8 leading-tight tracking-tight">
              Popular Questions to Ask Before <br /> Choosing a Course
            </h2>
            <p className="text-lg font-medium text-gray-500 leading-relaxed max-w-3xl mx-auto">
              Egestas sed tempus urna et pharetra. Leo integer malesuada nunc vel. Libero id faucibus nisl 
              tincidunt eget nullam non nisi. Faucibus turpis in eu mi bibendum neque egestas
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-20 gap-y-12">
            {faqs.map((faq, i) => (
              <div key={i} className="group border-b border-gray-200 pb-12">
                <button 
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-start justify-between text-left gap-8"
                >
                  <h3 className="text-3xl font-black text-brand-black group-hover:text-brand-yellow transition-colors leading-tight">
                    {faq.question}
                  </h3>
                  <div className={`shrink-0 w-12 h-12 rounded-full border-2 border-brand-black flex items-center justify-center transition-all ${openFaq === i ? 'bg-[#1a1914] text-white' : 'bg-white text-brand-black'}`}>
                    {openFaq === i ? <Minus size={24} strokeWidth={3} /> : <Plus size={24} strokeWidth={3} />}
                  </div>
                </button>
                
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0, marginTop: 0 }}
                      animate={{ height: "auto", opacity: 1, marginTop: 32 }}
                      exit={{ height: 0, opacity: 0, marginTop: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="text-lg font-medium text-gray-500 leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
