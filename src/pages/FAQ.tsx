import { Link } from 'react-router-dom';
import { ChevronRight, Plus, Minus, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import ActionButton from '../components/ActionButton';

export default function FAQ() {
  const [openIds, setOpenIds] = useState<number[]>([0, 1]); // Initially open first two as per screenshot

  const toggleId = (id: number) => {
    setOpenIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const faqItems = [
    {
      id: 0,
      question: "How Do I Select a Course?",
      answer: "Dictum non consectetur a erat. Odio morbi quis commodo odio aenean. Blandit libero volutpat sed cras ornare arcu. Tempus urna et pharetra pharetra. Enim ut sem viverra aliquet. Nisl vel pretium lectus quam id. Augue eget arcu dictum varius duis at consectetur. Egestas dui id ornare arcu. Nec ullamcorper sit amet risus nullam eget felis eget nunc."
    },
    {
      id: 1,
      question: "How Does Online Learning Work?",
      answer: "Dictum non consectetur a erat. Odio morbi quis commodo odio aenean. Blandit libero volutpat sed cras ornare arcu. Tempus urna et pharetra pharetra. Enim ut sem viverra aliquet. Nisl vel pretium lectus quam id. Augue eget arcu dictum varius duis at consectetur. Egestas dui id ornare arcu. Nec ullamcorper sit amet risus nullam eget felis eget nunc."
    },
    {
      id: 2,
      question: "How Do I Access My Course?",
      answer: "Once you enroll, your courses are instantly accessible via your personal dashboard. You can learn on any device, anywhere, at any time."
    },
    {
      id: 3,
      question: "Can I Take More Than One Course at a Time?",
      answer: "Absolutely! Our platform is designed for flexible learning. You can enroll in multiple courses and manage your progress individually for each one."
    },
    {
      id: 4,
      question: "Do I Receive Anything After I Complete a Course?",
      answer: "Yes, you will receive a verified certificate of completion that you can share on LinkedIn or include in your professional portfolio."
    },
    {
      id: 5,
      question: "Where can I go for help?",
      answer: "We offer 24/7 student support through our community forums and direct messaging with instructors for course-specific questions."
    },
    {
      id: 6,
      question: "When should I register?",
      answer: "Registration is always open! Since our courses are self-paced, you can start your learning journey the moment you find a course that interests you."
    },
    {
      id: 7,
      question: "Convallis posuere morbi leo urna ?",
      answer: "Amet cursus sit amet dictum sit. Id diam vel quam elementum pulvinar etiam non quam lacus. Tellus id interdum velit laoreet id donec ultrices tincidunt."
    }
  ];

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
              <span className="text-gray-400">Pages</span>
              <div className="flex gap-1 items-center">
                <ChevronRight size={10} strokeWidth={4} />
                <ChevronRight size={10} strokeWidth={4} className="-ml-2" />
              </div>
              <span className="text-brand-black">FAQ</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black font-display text-brand-black mb-8 leading-[0.95] tracking-tight">
              FAQ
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
              className="relative z-10 w-full max-w-[600px] neo-image-shadow bg-white overflow-hidden"
            >
              <img 
                src="https://images.unsplash.com/photo-1531545514256-b1400bc00f31?auto=format&fit=crop&q=80&w=800" 
                alt="FAQ illustration" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ GRID SECTION */}
      <section className="py-32 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-[2.5rem] font-black font-display text-brand-black mb-8 leading-tight">
              Popular Questions to Ask Before <br /> Choosing a Course
            </h2>
            <p className="text-gray-500 font-medium text-lg leading-relaxed max-w-3xl mx-auto">
              Egestas sed tempus urna et pharetra. Leo integer malesuada nunc vel. Libero id faucibus nisl tincidunt eget nullam non nisi. Faucibus turpis in eu mi bibendum neque egestas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-12">
            {faqItems.map((item) => (
              <div key={item.id} className="border-b border-gray-100 pb-8 last:md:border-b last:border-b-0">
                <button 
                  onClick={() => toggleId(item.id)}
                  className="w-full flex items-center justify-between text-left group"
                >
                  <span className={`text-2xl md:text-3xl font-black font-display transition-colors ${openIds.includes(item.id) ? 'text-brand-black' : 'text-brand-black/80 group-hover:text-brand-black'}`}>
                    {item.question}
                  </span>
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${openIds.includes(item.id) ? 'bg-[#1a1914] text-white' : 'bg-gray-50 text-brand-black group-hover:bg-brand-yellow'}`}>
                    {openIds.includes(item.id) ? <Minus size={24} /> : <Plus size={24} />}
                  </div>
                </button>
                <AnimatePresence>
                  {openIds.includes(item.id) && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="pt-6 text-lg font-medium text-gray-500 leading-relaxed">
                        {item.answer}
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
