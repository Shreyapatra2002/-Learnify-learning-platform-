import { Link } from 'react-router-dom';
import { ChevronRight, Search, Star, Clock, MessageSquare, Quote, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import Counter from '../components/Counter';
import ActionButton from '../components/ActionButton';

const mentors = [
  {
    name: "Alex Edwards",
    role: "Fullstack developer",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400",
    hours: "120 Hours",
    rating: "4.9",
    reviews: "22 reviews"
  },
  {
    name: "Wendy Chandler",
    role: "Java Developer",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400",
    hours: "100 Hours",
    rating: "5",
    reviews: "10 reviews"
  },
  {
    name: "James Grant",
    role: "Fullstack developer",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400",
    hours: "120 Hours",
    rating: "4.9",
    reviews: "22 reviews"
  },
  {
    name: "Carolyn Jackson",
    role: "Fullstack developer",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400",
    hours: "120 Hours",
    rating: "4.9",
    reviews: "22 reviews"
  },
  {
    name: "William Morgan",
    role: "Python Mentor",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
    hours: "100 Hours",
    rating: "5",
    reviews: "10 reviews"
  },
  {
    name: "Christine Nelson",
    role: "AQ/Mentor",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400",
    hours: "120 Hours",
    rating: "4.9",
    reviews: "22 reviews",
    featured: true
  }
];

export default function Mentors() {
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
              <span className="text-gray-400">Our Mentors</span>
              <div className="flex gap-1 items-center">
                <ChevronRight size={10} strokeWidth={4} />
                <ChevronRight size={10} strokeWidth={4} className="-ml-2" />
              </div>
              <span className="text-brand-black">Mentors</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black font-display text-brand-black mb-8 leading-[0.95] tracking-tight">
              Our Mentors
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

          <div className="lg:flex-1 relative flex justify-center lg:justify-end">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative z-10 w-full max-w-[600px]"
            >
              <div className="neo-image-shadow overflow-hidden bg-white">
                <img 
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800" 
                  alt="Our Mentors illustration placeholder" 
                  className="w-full h-auto object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* MENTORS GRID SECTION */}
      <section className="py-32 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mentors.map((mentor, index) => (
              <Link to="/mentor-details" key={index}>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`course-card p-8 group ${mentor.featured ? 'border-brand-black shadow-[-10px_10px_0px_0px_#1a1914]' : ''}`}
                >
                  {mentor.featured && (
                    <div className="absolute top-0 right-0 w-24 h-24 overflow-hidden rounded-tr-[2.5rem]">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-brand-black rotate-45 translate-x-16 -translate-y-16"></div>
                      <ArrowRight size={24} className="absolute top-6 right-6 text-brand-yellow -rotate-45" />
                    </div>
                  )}
                  
                  <div className="aspect-square rounded-2xl overflow-hidden mb-8 relative neo-image-shadow bg-white border-0">
                    <img 
                      src={mentor.image} 
                      alt={mentor.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  
                  <div className="text-center">
                    <h3 className={`text-3xl font-black font-display text-brand-black mb-2 transition-colors ${mentor.featured ? 'underline underline-offset-4 decoration-brand-yellow' : ''}`}>
                      {mentor.name}
                    </h3>
                    <p className="text-gray-400 font-bold mb-6 uppercase tracking-wider text-sm">{mentor.role}</p>
                    
                    <div className="flex items-center justify-center gap-6 text-brand-black/60 font-bold text-sm">
                      <div className="flex items-center gap-2">
                         <Clock size={16} className="text-brand-yellow" />
                         <span>{mentor.hours}</span>
                      </div>
                      <div className="flex items-center gap-2">
                         <Star size={16} className="text-brand-yellow fill-current" />
                         <span>{mentor.rating} ({mentor.reviews})</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* STATS SECTION (WHITE BG VERSION) */}
      <section className="bg-white py-32 px-4 md:px-8 border-y border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {[
              { val: 500, suffix: " +", label: "Hours of hands-on learning in our courses" },
              { val: 1500, suffix: " +", label: "Students Passed Our Competitions and Got a Job" },
              { val: 25, suffix: " /75", label: "The Ratio of Theory and Practice in Each Course" },
              { val: 40, suffix: " +", label: "We teach people from 4 continents and over 40 countries" }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="text-6xl md:text-7xl font-black font-display text-brand-black mb-6 tracking-tighter">
                  <Counter value={stat.val} suffix={stat.suffix} />
                </div>
                <p className="text-xl font-bold text-gray-500 max-w-[240px] leading-snug">
                  {stat.label}
                </p>
                <div className="mt-8 h-px bg-yellow-100 w-full"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL SECTION (WHITE BG WITH YELLOW BG MENTOR) */}
      <section className="py-10 px-4 md:px-8 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">
          {/* Left: Image with large yellow box */}
          <div className="lg:flex-1 relative group w-full">
            <div className="bg-brand-yellow rounded-[1.5rem] p-4 md:p-8 relative">
              {/* Decorative lines */}
              <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="absolute top-10 right-10 w-40 h-40 border- border-brand-black rounded-full"></div>
                <div className="absolute bottom-10 left-10 w-60 h-60 border-2 border-brand-black rounded-full"></div>
              </div>
              
              <div className="neo-image-shadow overflow-hidden relative z-10 transition-transform duration-500 group-hover:scale-105 bg-white">
                <img 
                  src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=800" 
                  alt="Student with laptop and backpack" 
                  className="w-full h-auto object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>

          <div className="lg:flex-1">
            <Quote size={80} className="text-brand-yellow mb-10 transform -scale-x-100 opacity-80" fill="currentColor" />
            
            <h2 className="text-1xl md:text-2xl font-black font-display text-brand-black mb-10 leading-[1.2] tracking-tight">
              Et netus et malesuada fames ac turpis egestas sed. Nec feugiat nisl pretium fusce id velit ut. Lobortis mattis aliquam faucibus purus in. Ultricies integer quis auctor elit sed. Lobortis scelerisque fermentum dui faucibus in ornare quam. In mollis nunc sed semper
            </h2>
            
            <p className="text-gray-500 font-medium text-lg leading-relaxed mb-12">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Et netus et malesuada fames ac turpis egestas
            </p>

            <div className="flex items-center gap-6">
              <div className="w-16 h-16 neo-image-shadow overflow-hidden bg-white shrink-0 border-0">
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200" 
                  alt="Ray Cooper" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h4 className="text-xl font-black text-brand-black uppercase tracking-tight">Ray Cooper</h4>
                <p className="text-gray-400 font-bold text-sm uppercase tracking-widest">Founder of collab courses, lecturer</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
