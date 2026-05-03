import { Link } from 'react-router-dom';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Filter, ChevronDown, ChevronUp, ChevronRight, ArrowRight, ArrowLeft, GraduationCap, Clock, BookOpen, Users } from 'lucide-react';

interface FilterItem {
  label: string;
  count: number;
  isRating?: boolean;
  stars?: number;
}

const COURSES = [
  { 
    id: 1, 
    title: 'Marketing Channel Strategy & B2B2C Routes to Market', 
    category: 'MARKETING', 
    price: '$19.99', 
    oldPrice: '$29.99', 
    rating: 3.5, 
    reviews: '3k', 
    duration: '120 Hours',
    level: 'Beginner',
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: 2, 
    title: 'Programming Foundations with JavaScript, HTML and CSS', 
    category: 'PROGRAMMING', 
    price: '$14.99', 
    oldPrice: '', 
    rating: 3.5, 
    reviews: '3k', 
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
    duration: '120 Hours',
    level: 'Beginner',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: 4, 
    title: 'Project Management Principles and Practices', 
    category: 'BUSINESS', 
    price: '$29.99', 
    oldPrice: '', 
    rating: 3.5, 
    reviews: '3k', 
    duration: '120 Hours',
    level: 'Beginner',
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800' 
  },
  
  { 
    id: 5, 
    title: 'Java Programming: Principles of Software Design', 
    category: 'PROGRAMMING', 
    price: '$12.99', 
    oldPrice: '$19.99', 
    rating: 3.5, 
    reviews: '3k', 
    duration: '120 Hours',
    level: 'Beginner',
    img: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800' 
  }
];

const FILTERS: { title: string; items: FilterItem[] }[] = [
  {
    title: 'Category',
    items: [
      { label: 'Design', count: 18 },
      { label: 'IT & Software', count: 11 },
      { label: 'Development', count: 10 },
      { label: 'Marketing', count: 4 },
      { label: 'Business', count: 8 },
    ]
  },
  {
    title: 'Ratings',
    items: [
      { label: '5 stars', count: 23, isRating: true, stars: 5 },
      { label: '4.5 stars', count: 22, isRating: true, stars: 4.5 },
      { label: '4 stars', count: 20, isRating: true, stars: 4 },
      { label: '3.5 stars', count: 18, isRating: true, stars: 3.5 },
    ]
  },
  {
    title: 'Instructors',
    items: [
      { label: 'Lisa Baker', count: 18 },
      { label: 'Brandy Carlson', count: 10 },
      { label: 'Kevin Taylor', count: 11 },
      { label: 'Catherine Parker', count: 11 },
    ]
  },
  {
    title: 'Price',
    items: [
      { label: 'All', count: 18 },
      { label: 'FREE', count: 10 },
      { label: 'Paid', count: 11 },
    ]
  },
  {
    title: 'Level',
    items: [
      { label: 'All Levels', count: 18 },
      { label: 'Beginner', count: 10 },
      { label: 'Intermediate', count: 11 },
      { label: 'Expert', count: 11 },
    ]
  }
];

function FilterSection({ title, items }: { title: string; items: FilterItem[] }) {
  const [isOpen, setIsOpen] = useState(true);
  const [selectedLabel, setSelectedLabel] = useState<string | null>(items[0]?.label || null);

  return (
    <div className="border-b border-gray-100 py-6 last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center group"
      >
        <h4 className="text-xl font-black font-display text-brand-black group-hover:text-brand-yellow transition-colors">{title}</h4>
        {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="pt-6 space-y-4">
              {items.map((item, idx) => (
                <label 
                  key={idx} 
                  className="flex items-center justify-between group cursor-pointer"
                  onClick={() => setSelectedLabel(item.label)}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${selectedLabel === item.label ? 'border-brand-black' : 'border-gray-300 group-hover:border-brand-black'}`}>
                      <div className={`w-2.5 h-2.5 rounded-full bg-brand-black transition-transform duration-200 ${selectedLabel === item.label ? 'scale-100' : 'scale-0'}`}></div>
                    </div>
                    {item.isRating ? (
                      <div className="flex items-center gap-1.5">
                        <Star size={14} className="text-brand-yellow" fill="currentColor" />
                        <span className={`text-sm font-bold transition-colors ${selectedLabel === item.label ? 'text-brand-black' : 'text-gray-600 group-hover:text-brand-black'}`}>{item.label}</span>
                      </div>
                    ) : (
                      <span className={`text-sm font-bold transition-colors ${selectedLabel === item.label ? 'text-brand-black' : 'text-gray-600 group-hover:text-brand-black'}`}>{item.label}</span>
                    )}
                  </div>
                  <span className={`text-xs font-bold transition-colors ${selectedLabel === item.label ? 'text-brand-black' : 'text-gray-400 group-hover:text-brand-black'}`}>({item.count})</span>
                </label>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function CourseList() {
  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      {/* HERO SECTION */}
      <section className="px-4 md:px-8 mb-12">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-[40px] p-8 md:p-16 flex flex-col lg:flex-row items-center gap-12 border border-blue-50/50 shadow-2xl shadow-blue-500/5 overflow-hidden relative">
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
                Course List
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-lg text-gray-600 max-w-lg leading-relaxed mb-10"
              >
                Find the perfect course to advance your career. We offer high-quality content delivered in a flexible list format for easy browsing.
              </motion.p>

              {/* Search Box */}
              <div className="flex flex-col sm:flex-row gap-3 max-w-xl">
                <div className="relative flex-grow">
                  <input 
                    type="text" 
                    placeholder="Search Courses List..." 
                    className="w-full h-16 px-6 rounded-xl border border-gray-100 bg-white focus:outline-none font-bold placeholder:text-gray-400 focus:border-brand-black transition-colors shadow-sm"
                  />
                </div>
                <button className="h-16 px-10 bg-[#1a1a0d] text-white font-black text-lg rounded-xl hover:bg-brand-yellow hover:text-brand-black transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
                  Search
                </button>
              </div>
            </div>

            <div className="flex-1 relative flex justify-center lg:justify-end">
               <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="w-full max-w-[450px] bg-white border border-gray-100 rounded-3xl p-6 shadow-xl"
              >
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex gap-4 p-3 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors">
                      <div className="w-20 h-16 neo-image-shadow bg-white rounded-lg overflow-hidden">
                        <img 
                          src={`https://images.unsplash.com/photo-${i === 1 ? '1522202176988-66273c2fd55f' : i === 2 ? '1516321318423-f06f85e504b3' : '1558655146-d09347e92766'}?auto=format&fit=crop&q=80&w=200`} 
                          alt="placeholder" 
                          className="w-full h-full object-cover mix-blend-multiply opacity-60"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="h-2 w-20 bg-gray-200 rounded mb-2"></div>
                        <div className="h-3 w-full bg-gray-300 rounded"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT SECTION */}
      <section className="px-4 md:px-8 mb-20">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12">
          {/* List Content */}
          <div className="flex-1 space-y-8">
            {COURSES.map((course) => (
              <motion.div 
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="course-card p-6 flex flex-col md:flex-row gap-8"
              >
                <div className="md:w-72 h-48 neo-image-shadow bg-white overflow-hidden flex-shrink-0 relative">
                  <img 
                    src={course.img} 
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                <div className="flex-1 flex flex-col justify-center">
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                    <span className="bg-gray-100 text-gray-600 px-4 py-1.5 rounded-lg text-[10px] font-black tracking-widest uppercase">
                      {course.category}
                    </span>
                    <div className="flex flex-col items-end">
                      <span className="text-2xl font-black text-brand-black leading-none">{course.price}</span>
                      {course.oldPrice && (
                        <span className="text-xs font-bold text-gray-400 line-through mt-1">{course.oldPrice}</span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-x-4 gap-y-2 mb-4">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-gray-500">
                      <GraduationCap size={14} className="text-brand-yellow" /> {course.level}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-gray-500">
                      <Clock size={14} className="text-brand-yellow" /> {course.duration}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-gray-500">
                      <Star size={14} className="text-brand-yellow" fill="currentColor" /> {course.rating} ({course.reviews} reviews)
                    </div>
                  </div>

                  <h3 className="text-2xl font-black mb-6 font-display leading-snug group-hover:text-brand-yellow transition-colors max-w-lg">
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

            {/* Pagination Component */}
            <div className="flex justify-center gap-3 pt-12">
              <button className="w-12 h-12 rounded-xl border border-gray-100 flex items-center justify-center hover:bg-brand-black hover:text-white transition-all">
                <ArrowLeft size={20} />
              </button>
              <button className="w-12 h-12 rounded-xl bg-brand-yellow text-brand-black flex items-center justify-center font-black hover:shadow-[0_0_20px_rgba(255,214,0,0.6)] transition-all">1</button>
              <button className="w-12 h-12 rounded-xl border border-gray-100 flex items-center justify-center font-black hover:bg-brand-black hover:text-white transition-all">2</button>
              <button className="w-12 h-12 rounded-xl border border-gray-100 flex items-center justify-center font-black hover:bg-brand-black hover:text-white transition-all">3</button>
              <div className="w-12 h-12 flex items-center justify-center font-black text-gray-400">...</div>
              <button className="w-12 h-12 rounded-xl border border-gray-100 flex items-center justify-center font-black hover:bg-brand-black hover:text-white transition-all">12</button>
              <button className="w-12 h-12 rounded-xl border border-gray-100 flex items-center justify-center hover:bg-brand-black hover:text-white transition-all">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:w-80 space-y-2">
            <div className="bg-white rounded-[32px] p-8 border border-gray-100 shadow-sm sticky top-24">
              {FILTERS.map((filter, idx) => (
                <div key={idx}>
                  <FilterSection title={filter.title} items={filter.items} />
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>

    </div>
  );
}
