import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, Search, Filter, ChevronRight, ChevronDown, ArrowRight, Camera, Code, Users, GraduationCap, Clock, BookOpen } from 'lucide-react';
import Counter from '../components/Counter';
import ActionButton from '../components/ActionButton';

const COURSES = [
  { 
    id: 1, 
    title: 'Marketing Channel Strategy & B2B2C Routes to Market', 
    category: 'MARKETING', 
    price: '$19.99', 
    oldPrice: '$29.99', 
    rating: 3.5, 
    reviews: '3k', 
    students: '1.2k', 
    duration: '120 Hours',
    level: 'Beginner',
    img: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: 2, 
    title: 'Programming Foundations with JavaScript, HTML and CSS', 
    category: 'PROGRAMMING', 
    price: '$14.99', 
    oldPrice: '', 
    rating: 3.5, 
    reviews: '3k', 
    students: '2.5k', 
    duration: '120 Hours',
    level: 'Beginner',
    img: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: 3, 
    title: 'Introduction to Computer Science and Programming', 
    category: 'PROGRAMMING', 
    price: '$15.69', 
    oldPrice: '', 
    rating: 3.5, 
    reviews: '3k', 
    students: '800', 
    duration: '120 Hours',
    level: 'Beginner',
    img: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: 4, 
    title: 'Digital Marketing Studio & Social Media', 
    category: 'MARKETING', 
    price: '$29.00', 
    oldPrice: '$49.00', 
    rating: 4.6, 
    reviews: '2.1k', 
    students: '3.1k', 
    duration: '80 Hours',
    level: 'Intermediate',
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: 5, 
    title: 'Photography Fundamentals & Lighting', 
    category: 'PHOTOGRAPHY', 
    price: '$45.00', 
    oldPrice: '', 
    rating: 4.8, 
    reviews: '1.5k', 
    students: '1.5k', 
    duration: '40 Hours',
    level: 'Beginner',
    img: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: 6, 
    title: 'Business Management 101 & leadership', 
    category: 'BUSINESS', 
    price: '$55.00', 
    oldPrice: '$75.00', 
    rating: 4.5, 
    reviews: '500', 
    students: '900', 
    duration: '100 Hours',
    level: 'Advanced',
    img: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800' 
  },
];

export default function CourseGrid() {
  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      {/* HERO SECTION */}
      <section className="px-4 md:px-8 mb-12">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-[40px] p-8 md:p-16 flex flex-col lg:flex-row items-center gap-12 border border-blue-50/50 shadow-2xl shadow-blue-500/5 overflow-hidden relative">
            {/* Left Content */}
            <div className="flex-1 z-10">
              <div className="flex items-center gap-2 mb-6 text-xs font-black uppercase tracking-widest text-brand-black/60">
                <Link to="/" className="hover:text-brand-black transition-colors">Home</Link>
                <span className="text-brand-black">»</span>
                <span className="text-brand-black">Courses</span>
              </div>

              <motion.h1 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-4xl md:text-6xl font-black text-brand-black mb-6 font-display leading-[1.1]"
              >
                Course Grid
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-lg text-gray-600 max-w-lg leading-relaxed mb-10"
              >
                Egestas sed tempus urna et pharetra. Leo integer malesuada nunc vel. Libero id faucibus nisl tincidunt eget nullam non nisi. Faucibus turpis in eu mi bibendum neque egestas
              </motion.p>

              {/* Search Box */}
              <div className="flex flex-col sm:flex-row gap-3 max-w-xl">
                <div className="relative flex-grow">
                  <input 
                    type="text" 
                    placeholder="What do you want to learn ?" 
                    className="w-full h-16 px-6 rounded-xl border border-gray-100 bg-white focus:outline-none font-bold placeholder:text-gray-400 focus:border-brand-black shadow-lg"
                  />
                </div>
                <ActionButton className="h-16 px-10 bg-[#1a1a0d] text-white font-black text-lg rounded-xl hover:bg-brand-yellow hover:text-brand-black transition-all shadow-xl hover:shadow-2xl">
                  Search
                </ActionButton>
              </div>
            </div>

            {/* Right Illustration Placeholder */}
            <div className="flex-1 relative w-full lg:w-auto flex justify-center lg:justify-end">
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="relative w-full max-w-[500px]"
              >
                {/* Simulated iPad from image */}
                <div className="bg-black p-4 rounded-[40px] shadow-2xl relative neo-image-shadow order-0 border-0">
                  <div className="bg-white rounded-[32px] p-6 grid grid-cols-2 gap-4">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className={`aspect-video rounded-xl overflow-hidden ${i === 1 || i === 4 ? 'bg-brand-yellow/20' : 'bg-gray-50'}`}>
                        <img 
                          src={`https://images.unsplash.com/photo-${i === 1 ? '1522202176988-66273c2fd55f' : i === 2 ? '1516321318423-f06f85e504b3' : i === 3 ? '1558655146-d09347e92766' : '1501504905252-473c47e087f8'}?auto=format&fit=crop&q=80&w=300`}
                          className="w-full h-full object-cover mix-blend-multiply opacity-80"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    ))}
                  </div>
                </div>
                {/* Yellow Hand Shape (Simplified SVG) */}
                <div className="absolute -right-12 -bottom-12 w-48 h-64 z-20 pointer-events-none">
                  <svg viewBox="0 0 100 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-xl">
                    <path d="M20 150C20 150 10 110 10 90C10 70 30 60 50 70C70 80 80 50 90 60C100 70 95 100 90 120L85 150H20Z" fill="#FFD600" stroke="black" strokeWidth="2"/>
                    <path d="M10 90C10 90 20 80 30 85" stroke="black" strokeWidth="2"/>
                  </svg>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* TOOLBAR */}
        <div className="flex flex-col md:flex-row gap-6 items-center justify-between mb-10">
          <p className="text-lg font-black text-brand-black">Showing 1-9 of 30 results</p>
          
          <div className="flex items-center gap-4">
            <ActionButton className="h-14 px-8 flex items-center gap-2 bg-white rounded-xl border-2 border-gray-100 hover:border-brand-black transition-all font-black text-sm uppercase tracking-widest group">
              <Filter size={18} className="group-hover:rotate-12 transition-transform" /> Filter
            </ActionButton>
            <div className="relative group">
              <ActionButton className="h-14 px-8 flex items-center gap-2 bg-white rounded-xl border-2 border-gray-100 hover:border-brand-black transition-all font-black text-sm uppercase tracking-widest">
                Sorting <ChevronDown size={14} />
              </ActionButton>
            </div>
          </div>
        </div>

        {/* GRID */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1 }
            }
          }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {COURSES.map((course, idx) => (
            <motion.div 
              key={course.id}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 }
              }}
              className="course-card overflow-hidden flex flex-col group"
            >
              <div className="relative h-64 overflow-hidden neo-image-shadow border-0 rounded-none">
                <img
                  src={course.img}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-6">
                  <span className="bg-gray-100 text-gray-600 px-4 py-1.5 rounded-lg text-[10px] font-black tracking-widest uppercase">
                    {course.category}
                  </span>
                  <div className="flex flex-col items-end">
                    <span className="text-2xl font-black text-brand-black leading-none">
                      {course.price.startsWith('$') ? (
                        <>$<Counter value={parseFloat(course.price.slice(1))} decimals={2} /></>
                      ) : course.price}
                    </span>
                    {course.oldPrice && (
                      <span className="text-xs font-bold text-gray-400 line-through mt-1">
                        {course.oldPrice.startsWith('$') ? (
                          <>$<Counter value={parseFloat(course.oldPrice.slice(1))} decimals={2} /></>
                        ) : course.oldPrice}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-x-4 gap-y-2 mb-6">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-gray-500">
                    <GraduationCap size={14} className="text-brand-yellow" /> {course.level}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-gray-500">
                    <Clock size={14} className="text-brand-yellow" /> {course.duration}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-gray-500">
                    <Star size={14} className="text-brand-yellow" fill="currentColor" /> <Counter value={course.rating} decimals={1} /> (<Counter value={parseFloat(course.reviews)} suffix={course.reviews.includes('k') ? 'k' : ''} /> reviews)
                  </div>
                </div>

                <h3 className="text-2xl font-black mb-8 font-display leading-tight group-hover:text-brand-yellow transition-colors flex-grow">
                  {course.title}
                </h3>

                <Link 
                  to="#" 
                  className="inline-flex items-center gap-3 text-sm font-black uppercase tracking-wider group/link"
                >
                  <span className="link-underline">View Course</span>
                  <div className="w-8 h-8 bg-brand-black text-brand-yellow rounded-full flex items-center justify-center group-hover/link:bg-brand-yellow group-hover/link:text-brand-black transition-all">
                    <ArrowRight size={16} />
                  </div>
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* PAGINATION */}
        <div className="mt-16 flex justify-center gap-2">
          {[1, 2, 3, '...', 12].map((p, i) => (
            <ActionButton 
              key={i} 
              className={`w-12 h-12 rounded-xl border-2 border-brand-black font-black transition-all flex items-center justify-center ${
                p === 1 ? 'bg-brand-black text-white' : 'bg-white text-brand-black hover:bg-brand-yellow'
              }`}
            >
              {p}
            </ActionButton>
          ))}
        </div>
      </div>

    </div>
  );
}
