import { Link } from 'react-router-dom';
import { ChevronRight, Search, Star, Clock, ArrowRight, Facebook, Youtube, Twitter, Linkedin, ChevronLeft, Quote } from 'lucide-react';
import { motion } from 'motion/react';
import Counter from '../components/Counter';
import ActionButton from '../components/ActionButton';

export default function MentorDetails() {
  const courses = [
    {
      category: "PROGRAMMING",
      price: "$29.99",
      oldPrice: "$39.99",
      instructor: "Beginner",
      hours: "120 Hours",
      rating: "3.5 (3k reviews)",
      title: "Introduction to Computer Science and Programming",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=600"
    },
    {
      category: "MARKETING",
      price: "$9.99",
      oldPrice: null,
      instructor: "Beginner",
      hours: "120 Hours",
      rating: "3.5 (3k reviews)",
      title: "Marketing Channel Strategy & B2B2C Routes to Market",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600"
    },
    {
      category: "COMPUTER SCIENCE",
      price: "FREE",
      oldPrice: null,
      instructor: "Beginner",
      hours: "120 Hours",
      rating: "3.5 (3k reviews)",
      title: "Data Science Foundations: Data Structures and Algorithms",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=600"
    }
  ];

  const otherMentors = [
    {
      name: "Wendy Chandler",
      role: "Java Developer",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400",
      hours: "100 Hours",
      rating: "5",
      reviews: "10 reviews",
      featured: true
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
      name: "William Morgan",
      role: "Python Mentor",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
      hours: "100 Hours",
      rating: "5",
      reviews: "10 reviews"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* HERO SECTION */}
      <section className="pt-32 pb-20 bg-[#fbfbfb] px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:flex-1">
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
              <span className="text-brand-black">Mentor Details</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black font-display text-brand-black mb-8 leading-[0.95] tracking-tight">
              Alex Edwards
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
              <img 
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800" 
                alt="Mentor Details illustration" 
                className="w-full h-auto rounded-[2rem] shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* PROFILE SECTION */}
      <section className="py-32 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20">
          {/* Left: Image */}
          <div className="lg:w-2/5 relative">
             <div className="neo-image-shadow overflow-hidden bg-white h-full">
                <img 
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800" 
                  alt="Alex Edwards" 
                  className="w-full h-full object-cover aspect-[4/5]"
                />
             </div>
          </div>

          {/* Right: Content */}
          <div className="lg:w-3/5">
            <div className="flex items-center gap-6 text-brand-black/60 font-bold mb-6">
              <div className="flex items-center gap-2">
                 <Clock size={20} className="text-brand-yellow" />
                 <span>120 Hours</span>
              </div>
              <div className="flex items-center gap-2">
                 <Star size={20} className="text-brand-yellow fill-current" />
                 <span>4.9 (22 reviews)</span>
              </div>
            </div>

            <h2 className="text-4xl md:text-6xl font-black font-display text-brand-black mb-4">Alex Edwards</h2>
            <p className="text-gray-400 font-bold text-xl uppercase tracking-widest mb-10">Fullstack developer</p>

            <p className="text-lg md:text-xl text-gray-500 font-medium leading-relaxed mb-12">
              Scelerisque viverra mauris in aliquam. Mauris pharetra et ultrices neque ornare aenean. Diam quis enim lobortis scelerisque fermentum dui faucibus in. Venenatis lectus magna fringilla urna porttitor rhoncus dolor. Sem fringilla ut morbi tincidunt augue interdum velit euismod in. Blandit volutpat maecenas volutpat blandit aliquam etiam erat velit
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-8 border-t border-gray-100">
               {[
                 { label: "Persons Mentored", value: 45, suffix: " +" },
                 { label: "Workshops Attended", value: 10, suffix: " +" },
                 { label: "Coaching Certificates", value: 8, suffix: " +" }
               ].map((stat, i) => (
                 <div key={i}>
                    <div className="text-5xl md:text-6xl font-black font-display text-brand-black mb-4">
                      <Counter value={stat.value} suffix={stat.suffix} />
                    </div>
                    <p className="text-gray-500 font-bold">{stat.label}</p>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </section>

      {/* OUR COURSES SECTION */}
      <section className="py-32 px-4 md:px-8 bg-[#fbfbfb]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-16">
            <h2 className="text-4xl md:text-5xl font-black font-display text-brand-black">Our Courses</h2>
            <ActionButton className="btn-neo py-4 px-8 rounded-xl font-black">Explore Courses</ActionButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course, i) => (
              <div key={i} className="course-card p-0 group overflow-hidden">
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img src={course.image} alt={course.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <span className="bg-gray-100 px-3 py-1 rounded text-[10px] font-black uppercase tracking-widest text-gray-500">{course.category}</span>
                    <div className="text-right">
                       <span className="text-2xl font-black text-brand-black">{course.price}</span>
                       {course.oldPrice && <span className="block text-xs font-bold text-gray-400 line-through">{course.oldPrice}</span>}
                    </div>
                  </div>
                  <div className="flex items-center gap-4 mb-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                     <div className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-brand-yellow rounded-full"></span> {course.instructor}</div>
                     <div className="flex items-center gap-1.5"><Star size={10} className="text-brand-yellow fill-current" /> {course.rating}</div>
                  </div>
                  <h3 className="text-2xl font-black font-display text-brand-black mb-8 leading-tight group-hover:text-brand-yellow transition-colors">{course.title}</h3>
                  <ActionButton className="flex items-center gap-3 text-sm font-black uppercase tracking-widest group/btn px-0 bg-transparent hover:bg-transparent">
                    View Course <div className="w-8 h-8 rounded-full bg-brand-black flex items-center justify-center text-white transition-all group-hover/btn:translate-x-1 group-hover/btn:bg-brand-yellow group-hover/btn:text-brand-black"><ArrowRight size={14} /></div>
                  </ActionButton>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONSULTATION SECTION */}
      <section className="py-32 px-4 md:px-8 bg-[#1a1914] relative overflow-hidden">
        {/* Background Decorative elements */}
        <div className="absolute top-0 left-0 w-1/3 h-full overflow-hidden opacity-10 pointer-events-none">
          <div className="absolute top-0 left-10 w-px h-full bg-brand-yellow rotate-45 transform-gpu origin-top"></div>
          <div className="absolute top-0 left-40 w-px h-full bg-brand-yellow rotate-45 transform-gpu origin-top"></div>
          <div className="absolute top-0 left-80 w-px h-full bg-white rotate-45 transform-gpu origin-top"></div>
        </div>

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20 relative z-10">
          <div className="lg:w-1/2">
            <h2 className="text-4xl md:text-6xl font-black font-display text-white mb-8 leading-[1.05] tracking-tight">
              Get Ahead Faster in Your Career <br /> with our Mentors
            </h2>
            <p className="text-lg md:text-xl text-gray-400 font-medium leading-relaxed mb-12 max-w-xl">
              Consectetur purus ut faucibus pulvinar elementum integer enim neque. Sed risus pretium quam vulputate dignissim suspendisse.
            </p>

            <div className="space-y-6 mb-12">
               {[
                 { label: "Experience", value: "10 years" },
                 { label: "Email", value: "a.edwards@example.com" },
                 { label: "Phone", value: "(647) 517 910 521" }
               ].map((item, i) => (
                 <div key={i} className="flex items-start gap-4">
                    <div className="mt-1.5 w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-l-[8px] border-l-brand-yellow"></div>
                    <p className="text-white text-lg"><span className="font-black">{item.label}:</span> {item.value}</p>
                 </div>
               ))}
            </div>

            <div className="flex gap-4">
               {[Facebook, Youtube, Twitter, Linkedin].map((Icon, i) => (
                 <button key={i} className="w-12 h-12 rounded-full bg-brand-yellow flex items-center justify-center text-brand-black hover:-translate-y-1 transition-transform">
                    <Icon size={20} fill="currentColor" strokeWidth={0} />
                 </button>
               ))}
            </div>
          </div>

          {/* Consultation Form */}
          <div className="lg:w-1/2 w-full lg:max-w-xl relative">
             <div className="absolute top-4 left-4 w-full h-full bg-brand-yellow rounded-3xl -z-10"></div>
             <div className="bg-white rounded-[2rem] p-10 md:p-14 shadow-2xl">
                <h3 className="text-3xl font-black font-display text-brand-black mb-10">Get a Consultation</h3>
                <form className="space-y-6">
                   <div className="space-y-2">
                      <label className="text-xs font-black text-brand-black uppercase tracking-widest">Name</label>
                      <input type="text" placeholder="Input Name" className="w-full h-14 px-6 bg-gray-50 border border-transparent rounded-xl font-bold focus:border-brand-black focus:bg-white outline-none transition-all" />
                   </div>
                   <div className="space-y-2">
                      <label className="text-xs font-black text-brand-black uppercase tracking-widest">Email</label>
                      <input type="email" placeholder="Input Email" className="w-full h-14 px-6 bg-gray-50 border border-transparent rounded-xl font-bold focus:border-brand-black focus:bg-white outline-none transition-all" />
                   </div>
                   <div className="space-y-2">
                      <label className="text-xs font-black text-brand-black uppercase tracking-widest">Message</label>
                      <textarea placeholder="Input Your Question" rows={4} className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-xl font-bold focus:border-brand-black focus:bg-white outline-none transition-all resize-none"></textarea>
                   </div>
                   <ActionButton className="w-full h-16 bg-[#1a1914] text-white rounded-xl font-black uppercase tracking-[0.2em] hover:bg-brand-yellow hover:text-brand-black transition-all shadow-xl mt-4">
                      Get a Consultation
                   </ActionButton>
                </form>
             </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="py-32 px-4 md:px-8 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-20">
             <h2 className="text-4xl md:text-6xl font-black font-display text-brand-black">Don't just take our word for it</h2>
             <div className="flex gap-4">
                <button className="w-12 h-12 rounded-full border-2 border-gray-100 flex items-center justify-center text-brand-black hover:border-brand-black transition-colors"><ChevronLeft size={24} /></button>
                <button className="w-12 h-12 rounded-full border-2 border-gray-100 flex items-center justify-center text-white bg-brand-black hover:bg-brand-yellow hover:text-brand-black hover:border-brand-yellow transition-all"><ArrowRight size={24} /></button>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             {[1, 2].map(i => (
               <div key={i} className="bg-white border-2 border-gray-100 rounded-[2.5rem] p-10 flex flex-col md:flex-row gap-8 relative overflow-hidden">
                  <div className="absolute top-10 right-10 opacity-10">
                    <Quote size={60} fill="currentColor" />
                  </div>
                  <div className="w-28 h-28 rounded-2xl overflow-hidden shrink-0">
                    <img src={i === 1 ? "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200" : "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"} alt="Student" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="flex gap-1 mb-4">
                       {[1,2,3,4,5].map(s => <Star key={s} size={16} className="text-brand-yellow fill-current" />)}
                    </div>
                    <h4 className="text-2xl font-black font-display text-brand-black mb-4">Very interesting course</h4>
                    <p className="text-gray-500 font-medium leading-relaxed mb-6">Elit ut aliquam purus sit amet luctus venenatis lectus magna. Sed nisi lacus sed viverra tellus in hac habitasse platea</p>
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Course: Academic Information Seeking</div>
                    <div className="text-xs font-black text-brand-black uppercase tracking-widest">{i === 1 ? "MATTHEW LINA" : "NAHIA COLUNGA"}</div>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* OTHER MENTORS SECTION */}
      <section className="py-32 px-4 md:px-8 bg-[#fbfbfb]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-black font-display text-brand-black text-center mb-24">Other Mentors</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherMentors.map((mentor, index) => (
              <motion.div 
                key={index}
                className={`course-card p-8 group transition-all ${mentor.featured ? 'border-brand-black shadow-[-10px_10px_0px_0px_#1a1914]' : ''}`}
              >
                {mentor.featured && (
                  <div className="absolute top-0 right-0 w-24 h-24 overflow-hidden rounded-tr-[2.5rem]">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-brand-black rotate-45 translate-x-16 -translate-y-16"></div>
                    <ArrowRight size={24} className="absolute top-6 right-6 text-brand-yellow -rotate-45" />
                  </div>
                )}
                
                <div className="aspect-square rounded-2xl overflow-hidden mb-8 relative">
                  <img src={mentor.image} alt={mentor.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                </div>
                
                <div className="text-center">
                  <h3 className={`text-3xl font-black font-display text-brand-black mb-2`}>{mentor.name}</h3>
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
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
