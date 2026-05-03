import { Link } from 'react-router-dom';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, GraduationCap, Clock, ArrowRight, Check, Monitor, Calendar, Plus, Minus, Play, Paperclip } from 'lucide-react';
import Counter from '../components/Counter';
import ActionButton from '../components/ActionButton';

const COURSE_CONTENT = [
  {
    id: 1,
    title: "Section 1. Python Express Course",
    completed: "1/4 Completed",
    lessons: [
      { title: "1. Basic Python Syntax introduction", done: true },
      { title: "2. Expressions, Numbers, and Type Conversions", done: false },
      { title: "3. Morbi Non Arcu Risus Numbers Varius Quam", done: false },
      { title: "4. Branching with if Statements", done: false }
    ]
  },
  {
    id: 2,
    title: "Section 2. Introduction to Loops",
    completed: "0/5 Completed",
    lessons: []
  },
  {
    id: 3,
    title: "Section 3. Strings, Lists and Dictionaries",
    completed: "0/8 Completed",
    lessons: []
  }
];

const INSTRUCTOR = {
  name: "Alex Edwards",
  role: "Fullstack developer",
  image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800",
  bio: "Scelerisque viverra mauris in aliquam. Mauris pharetra et ultrices neque ornare aenean. Diam quis enim lobortis scelerisque fermentum dui faucibus in. Venenatis lectus magna fringilla urna porttitor rhoncus dolor. Sem fringilla ut morbi tincidunt augue interdum velit euismod in. Blandit volutpat maecenas volutpat blandit aliquam etiam erat velit",
  stats: [
    { label: "Persons Mentored", value: 45, suffix: " +" },
    { label: "Workshops Attended", value: 10, suffix: " +" },
    { label: "Coaching Certificates", value: 8, suffix: " +" }
  ]
};

function Accordion({ section, isOpen, onToggle }: { section: any, isOpen: boolean, onToggle: () => void }) {
  return (
    <div className="border border-gray-100 rounded-2xl overflow-hidden mb-4 last:mb-0">
      <button 
        onClick={onToggle}
        className="w-full flex items-start justify-between p-6 hover:bg-gray-50 transition-colors text-left"
      >
        <div>
          <h4 className="text-xl font-black font-display text-brand-black mb-1">{section.title}</h4>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{section.completed}</p>
        </div>
        <div className="mt-1">
          {isOpen ? <Minus size={20} /> : <Plus size={20} />}
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="p-6 pt-0 space-y-4">
              {section.lessons.map((lesson: any, i: number) => (
                <div key={i} className="flex items-center gap-4 group cursor-pointer">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${lesson.done ? 'bg-brand-yellow border-brand-yellow' : 'border-gray-200 group-hover:border-brand-black'}`}>
                    {lesson.done ? <Check size={12} className="text-brand-black" strokeWidth={4} /> : null}
                  </div>
                  <span className={`text-sm font-bold transition-colors ${lesson.done ? 'text-brand-black' : 'text-gray-500 group-hover:text-brand-black'}`}>
                    {lesson.title}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const OTHER_INSTRUCTORS = [
  {
    name: "Carolyn Jackson",
    role: "Fullstack developer",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=800",
    hours: "120 Hours",
    rating: "4.9 (22 reviews)"
  },
  {
    name: "William Morgan",
    role: "Python Mentor",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800",
    hours: "100 Hours",
    rating: "5 (10 reviews)"
  },
  {
    name: "Christine Nelson",
    role: "AQ/Mentor",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=800",
    hours: "120 Hours",
    rating: "4.9 (22 reviews)"
  }
];

export default function CourseDetailsV1() {
  const [openSection, setOpenSection] = useState<number | null>(1);
  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      {/* HERO SECTION */}
      <section className="px-4 md:px-8 mb-20">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-[40px] p-8 md:px-16 md:py-20 flex flex-col lg:flex-row items-center gap-12 border border-blue-50/50 shadow-2xl shadow-blue-500/5 overflow-hidden relative">
            {/* Left Content */}
            <div className="flex-1 z-10">
              <div className="flex items-center gap-2 mb-8 text-xs font-black uppercase tracking-widest text-brand-black/60">
                <Link to="/" className="hover:text-brand-black transition-colors">Home</Link>
                <span className="text-brand-black">»</span>
                <Link to="/course-grid" className="hover:text-brand-black transition-colors">Course</Link>
                <span className="text-brand-black">»</span>
                <span className="text-brand-black">Course Details V.1</span>
              </div>

              <motion.h1 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-4xl md:text-6xl font-black text-brand-black mb-8 font-display leading-[1.1] max-w-2xl"
              >
                Introduction to User Experience Design
              </motion.h1>

              <div className="flex flex-wrap gap-6 mb-12">
                <div className="flex items-center gap-2 text-sm font-black text-brand-black/70">
                  <GraduationCap size={18} className="text-brand-yellow" />
                  Beginner
                </div>
                <div className="flex items-center gap-2 text-sm font-black text-brand-black/70">
                  <Clock size={18} className="text-brand-yellow" />
                  120 Hours
                </div>
                <div className="flex items-center gap-2 text-sm font-black text-brand-black/70">
                  <Star size={18} className="text-brand-yellow" fill="currentColor" />
                  <Counter value={3.5} decimals={1} /> (<Counter value={3} suffix="k" /> reviews)
                </div>
              </div>

              <div className="flex items-center gap-8">
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-bold text-gray-400 line-through">$29.99</span>
                  <span className="text-5xl font-black text-brand-black">$19.99</span>
                </div>
                <ActionButton className="bg-[#1a1a0d] text-white px-10 py-5 rounded-xl font-black text-xl hover:bg-brand-yellow hover:text-brand-black transition-all shadow-xl">
                  Get Course
                </ActionButton>
              </div>
            </div>

            {/* Right Image/Illustration */}
            <div className="flex-1 relative w-full lg:w-auto flex justify-center lg:justify-end">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="relative"
              >
                {/* Yellow subtle gradient background */}
                <div className="absolute top-0 left-0 w-full h-full bg-brand-black/10 rounded-[400px] blur-3xl -z-10 translate-x-4 translate-y-4"></div>
                
                <div className="neo-image-shadow bg-white overflow-hidden group-hover:shadow-2xl transition-shadow duration-500">
                  <img 
                    src="\images\course_image_13.jpg"></img> 
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT YOU WILL LEARN SECTION */}
      <section className="px-4 md:px-8 py-24 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20">
          <div className="flex-1">
            <h2 className="text-5xl font-black font-display text-brand-black mb-10 leading-tight">
              What You will Learn
            </h2>
            <div className="space-y-8">
              {[
                "Fermentum iaculis eu non diam phasellus vestibulum. Porta non pulvinar neque laoreet suspendisse. Justo nec ultrices dui sapien proin sed libero",
                "At consectetur lorem donec massa sapien. Pulvinar sapien et ligula ullamcorper malesuada proin",
                "Quisque id diam vel quam elementum pulvinar. Eget felis eget nunc lobortis mattis aliquam faucibus purus."
              ].map((text, i) => (
                <div key={i} className="flex gap-5 group">
                  <div className="mt-1 flex-shrink-0">
                    <div className="w-6 h-6 bg-brand-yellow/10 rounded-md flex items-center justify-center group-hover:bg-brand-yellow transition-colors duration-300">
                      <Check size={16} className="text-brand-yellow group-hover:text-brand-black transition-colors" strokeWidth={4} />
                    </div>
                  </div>
                  <p className="text-gray-600 leading-relaxed font-medium text-lg">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-8 lg:w-[48%]">
            <div className="course-card p-10 group">
              <div className="bg-gray-50 w-20 h-20 rounded-2xl flex items-center justify-center mb-10 group-hover:bg-brand-yellow transition-colors">
                <Monitor className="text-brand-black" size={36} />
              </div>
              <h3 className="text-2xl font-black font-display text-brand-black mb-6">Course Format</h3>
              <ul className="space-y-5">
                {["Video Tutorials", "Checking the Task", "Pulvinar sapien", "Software"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-base font-bold text-gray-500 hover:text-brand-black transition-colors">
                    <span className="w-2.5 h-2.5 bg-brand-yellow rounded-full"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
 
            <div className="course-card p-10 group">
              <div className="bg-gray-50 w-20 h-20 rounded-2xl flex items-center justify-center mb-10 group-hover:bg-brand-yellow transition-colors">
                <Calendar className="text-brand-black" size={36} />
              </div>
              <h3 className="text-2xl font-black font-display text-brand-black mb-6">Duration Course</h3>
              <ul className="space-y-5">
                {["3 Weeks", "5 Video Tutorials", "3 Hours of Consultations", "1.5 Hours Webinar"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-base font-bold text-gray-500 hover:text-brand-black transition-colors">
                    <span className="w-2.5 h-2.5 bg-brand-yellow rounded-full"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* COURSE CONTENT SECTION */}
      <section className="px-4 md:px-8 py-24 bg-[#fbfbfb]">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20">
          {/* Left: Accordion */}
          <div className="lg:w-[400px]">
            <div className="bg-white rounded-[32px] p-4 border border-gray-100 shadow-sm">
              {COURSE_CONTENT.map((section) => (
                <div key={section.id}>
                  <Accordion 
                    section={section} 
                    isOpen={openSection === section.id}
                    onToggle={() => setOpenSection(openSection === section.id ? null : section.id)}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Right: Video/Content */}
          <div className="flex-1">
            <h2 className="text-5xl font-black font-display text-brand-black mb-12">Course Content</h2>
            
            <div className="relative group cursor-pointer mb-10">
              <div className="aspect-video neo-image-shadow bg-white overflow-hidden border-0">
                <img 
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1200" 
                  alt="Lesson Preview" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors"></div>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                  <Play size={32} className="text-brand-black ml-1" fill="currentColor" />
                </div>
              </div>
            </div>

            <div className="space-y-6 mb-10">
              <p className="text-gray-600 font-medium leading-relaxed">
                Nunc mattis enim ut tellus elementum sagittis vitae. Nisi lacus sed viverra tellus in hac. Amet dictum sit amet justo donec enim diam. Morbi non arcu risus quis varius quam quisque id. Mi eget mauris pharetra et ultrices neque. Natoque penatibus et magnis dis parturient montes nascetur.
              </p>
              <p className="text-gray-600 font-medium leading-relaxed">
                Elit ullamcorper dignissim cras tincidunt lobortis feugiat. Vitae sapien pellentesque habitant morbi tristique senectus et netus.
              </p>
            </div>

            <ActionButton className="inline-flex items-center gap-3 px-8 py-4 border border-gray-100 rounded-xl font-black uppercase tracking-wider hover:bg-brand-black hover:text-white transition-all shadow-md">
              <Paperclip size={18} />
              Resources
            </ActionButton>
          </div>
        </div>
      </section>

      {/* COURSE INSTRUCTORS SECTION */}
      <section className="px-4 md:px-8 py-24 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">
          {/* Left: Instructor Image */}
          <div className="lg:w-1/2 relative">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute inset-0 bg-brand-yellow/20 rounded-[32px] blur-2xl -z-10 translate-x-3 translate-y-3"></div>
              <div className="neo-image-shadow bg-white overflow-hidden border-0">
                <img 
                  src={INSTRUCTOR.image} 
                  alt={INSTRUCTOR.name} 
                  className="w-full h-full min-h-[500px] object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </div>

          {/* Right: Instructor Details */}
          <div className="lg:w-1/2">
            <h2 className="text-5xl font-black font-display text-brand-black mb-10 leading-tight">
              Course Instructors
            </h2>
            
            <div className="mb-10">
              <h3 className="text-4xl font-black font-display text-brand-black mb-2">{INSTRUCTOR.name}</h3>
              <p className="text-lg font-bold text-gray-400 mb-6">{INSTRUCTOR.role}</p>
              
              <div className="flex gap-6 mb-8">
                <div className="flex items-center gap-2 text-sm font-bold text-gray-500">
                  <Clock size={16} className="text-brand-yellow" /> 120 Hours
                </div>
                <div className="flex items-center gap-2 text-sm font-bold text-gray-500">
                  <Star size={16} className="text-brand-yellow" fill="currentColor" /> 4.9 (22 reviews)
                </div>
              </div>

              <p className="text-gray-600 font-medium leading-relaxed mb-12">
                {INSTRUCTOR.bio}
              </p>

              <div className="grid grid-cols-3 gap-8">
                {INSTRUCTOR.stats.map((stat, i) => (
                  <div key={i} className="border-t border-gray-100 pt-8">
                    <span className="block text-4xl font-black text-brand-black mb-2">
                       <Counter value={stat.value} suffix={stat.suffix} />
                    </span>
                    <span className="block text-xs font-black text-gray-400 uppercase tracking-widest leading-tight">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OTHER INSTRUCTORS SECTION */}
      <section className="px-4 md:px-8 py-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {OTHER_INSTRUCTORS.map((inst, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="course-card p-8 group text-center"
              >
                <div className="w-full aspect-[4/3] neo-image-shadow bg-white overflow-hidden mb-8 border-0">
                  <img 
                    src={inst.image} 
                    alt={inst.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h4 className="text-2xl font-black font-display text-brand-black mb-2">{inst.name}</h4>
                <p className="text-sm font-bold text-gray-400 mb-6">{inst.role}</p>
                <div className="flex items-center justify-center gap-6">
                  <div className="flex items-center gap-2 text-xs font-bold text-gray-500">
                    <Clock size={14} className="text-brand-yellow" /> {inst.hours}
                  </div>
                  <div className="flex items-center gap-2 text-xs font-bold text-gray-500">
                    <Star size={14} className="text-brand-yellow" fill="currentColor" /> {inst.rating}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SPECIAL OFFER SECTION */}
      <section className="px-4 md:px-8 py-24 bg-[#fbfbfb] relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-yellow/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-yellow/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

        <div className="max-w-7xl mx-auto relative z-10 flex flex-col lg:flex-row items-center gap-20">
          <div className="lg:w-1/2">
            <h2 className="text-2xl md:text-4xl font-black font-display text-brand-black mb-8 leading-[1.1]">
              Data Warehouse Concepts, Design, and Data Integration
            </h2>
            <p className="text-lg text-gray-500 font-medium mb-12 max-w-xl">
              Tincidunt praesent semper feugiat nibh sed pulvinar proin gravida hendrerit. Consectetur purus ut faucibus pulvinar elementum
            </p>

            <div className="flex flex-col sm:flex-row gap-8 mb-12">
              {/* Timer Box */}
              <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm flex-grow">
                <div className="flex items-center justify-center gap-8">
                  {[
                    { val: "00", label: "Days" },
                    { val: ":", isSep: true },
                    { val: "00", label: "Hours" },
                    { val: ":", isSep: true },
                    { val: "00", label: "Mins" },
                    { val: ":", isSep: true },
                    { val: "00", label: "Secs" }
                  ].map((t, idx) => (
                    t.isSep ? (
                      <span key={idx} className="text-4xl font-black text-brand-black">:</span>
                    ) : (
                      <div key={idx} className="text-center">
                        <span className="block text-5xl font-black text-brand-black mb-2">{t.val}</span>
                        <span className="text-[10px] font-black uppercase text-gray-400 tracking-widest">{t.label}</span>
                      </div>
                    )
                  ))}
                </div>
              </div>

              {/* Discount Box */}
              <div className="bg-[#faff00] rounded-3xl p-8 flex flex-col items-center justify-center min-w-[160px] shadow-xl">
                <span className="text-5xl font-black text-brand-black">40%</span>
                <span className="text-sm font-black uppercase tracking-widest text-brand-black">Sale</span>
              </div>
            </div>

            <ActionButton className="h-16 px-12 bg-white border-2 border-brand-black text-brand-black font-black uppercase tracking-widest hover:bg-brand-black hover:text-white transition-all rounded-xl shadow-lg">
              Explore Courses
            </ActionButton>
          </div>

          <div className="lg:w-1/2 relative">
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-brand-yellow rounded-[40px] rotate-12 -z-10 transition-transform duration-500 hover:rotate-6"></div>
             
             <motion.div 
               whileHover={{ scale: 1.02 }}
               className="bg-white p-4 neo-image-shadow bg-white border-0"
             >
               <img 
                 src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800" 
                 alt="Professional learning" 
                 className="w-full rounded-none"
                 referrerPolicy="no-referrer"
               />
             </motion.div>
          </div>
        </div>
      </section>

  </div>
);
}
