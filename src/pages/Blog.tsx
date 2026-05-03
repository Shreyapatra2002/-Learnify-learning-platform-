import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Calendar, User, ArrowRight, Search, Pin, MessageCircle, ChevronLeft } from 'lucide-react';
import { motion } from 'motion/react';
import ActionButton from '../components/ActionButton';

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState("Design");
  const [openWidgets, setOpenWidgets] = useState({
    category: true,
    related: true,
    comments: true,
    tags: true,
    archives: true,
    calendar: true
  });

  const toggleWidget = (key: keyof typeof openWidgets) => {
    setOpenWidgets(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const posts = [
    {
      id: 1,
      title: "The Top Technical Skills All Employees Need in 2022",
      author: "Durrad",
      date: "Feb 12, 2023",
      category: "PHOTOGRAPHY",
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=800",
      isSticky: true
    },
    {
      id: 2,
      title: "The Best Graphic Design Careers – for Beginners and Professionals",
      author: "Durrad",
      date: "Feb 12, 2023",
      category: "PHOTOGRAPHY",
      image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800",
      isSticky: true
    },
    {
      id: 3,
      title: "Machine Learning vs. Deep Learning: What's the Difference?",
      author: "Durrad",
      date: "Feb 12, 2023",
      category: "PHOTOGRAPHY",
      image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=800",
      isSticky: true
    },
    {
      id: 4,
      title: "Data Analyst Career Path in 2023: Skills, Roles and Trends",
      author: "Durrad",
      date: "Feb 12, 2023",
      category: "PHOTOGRAPHY",
      image: "https://images.unsplash.com/photo-1551288049-bbda38a594a0?auto=format&fit=crop&q=80&w=800",
      isSticky: true
    },
    {
      id: 5,
      title: "How to Onboard a New Manager or Team Leader Remotely",
      author: "Durrad",
      date: "Feb 12, 2023",
      category: "PHOTOGRAPHY",
      image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800",
      isSticky: true
    },
    {
      id: 6,
      title: "4 Ideas to Improve Learning in the Flow of Work",
      author: "Durrad",
      date: "Feb 12, 2023",
      category: "PHOTOGRAPHY",
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800",
      isSticky: true
    }
  ];

  const categories = [
    { name: "Design", count: 18 },
    { name: "IT & Software", count: 11 },
    { name: "Development", count: 10 },
    { name: "Marketing", count: 4 },
    { name: "Business", count: 8 }
  ];

  const relatedArticles = [
    { title: "See How Michaele Built a New Life and Career", author: "Corabelle Durrad", date: "October 12, 2023", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100" },
    { title: "Driving Skills Development for a 2030 Workforce", author: "Corabelle Durrad", date: "October 12, 2023", img: "https://images.unsplash.com/photo-1542744094-24638eff58bb?auto=format&fit=crop&q=80&w=100" },
    { title: "New Skills, New Career: How Asmita to Pursue a New Role", author: "Corabelle Durrad", date: "October 12, 2023", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=100" }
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
              <span className="text-gray-400 uppercase">Blogs</span>
              <div className="flex gap-1 items-center">
                <ChevronRight size={10} strokeWidth={4} />
                <ChevronRight size={10} strokeWidth={4} className="-ml-2" />
              </div>
              <span className="text-brand-black uppercase">Our Blogs</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-black font-display text-brand-black mb-8 tracking-tight">
              Articles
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
                className="flex-1 h-16 px-8 bg-white border-2 border-brand-black rounded-l-xl border-r-0 outline-none font-bold placeholder:text-gray-400"
              />
              <button className="h-16 px-10 bg-[#1a1914] text-white rounded-r-xl font-black uppercase tracking-widest hover:bg-brand-yellow hover:text-brand-black transition-all">
                Search
              </button>
            </form>
          </div>

          {/* Right Illustration */}
          <div className="lg:flex-1 relative">
            <div className="relative bg-[#1a1914] rounded-[3rem] p-8 md:p-12 border border-gray-800 shadow-2xl">
               <div className="bg-white rounded-2xl p-4 grid grid-cols-2 gap-4 aspect-[4/3]">
                  <div className="bg-[#f0f0f0] rounded-lg overflow-hidden border border-gray-200">
                     <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400" className="w-full h-full object-cover grayscale" />
                  </div>
                  <div className="bg-[#faff00]/20 rounded-lg overflow-hidden border border-gray-200 flex items-center justify-center">
                     <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=400" className="w-4/5 h-4/5 object-contain" />
                  </div>
                  <div className="bg-[#f0f0f0] rounded-lg overflow-hidden border border-gray-200 p-4">
                     <div className="w-full h-full border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center">
                        <div className="w-8 h-8 bg-brand-yellow rounded-full mb-2"></div>
                        <div className="w-12 h-2 bg-gray-200 rounded"></div>
                     </div>
                  </div>
                  <div className="bg-brand-yellow/60 rounded-lg overflow-hidden border border-gray-200">
                     <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=400" className="w-full h-full object-cover mix-blend-multiply" />
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOG CONTENT SECTION */}
      <section className="py-32 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
          {/* Main Posts Column */}
          <div className="lg:w-2/3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
              {posts.map((post, i) => (
                <motion.article 
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="course-card p-6 flex flex-col group"
                >
                  <Link to="/blog-details" className="block relative aspect-[1.4/1] rounded-2xl overflow-hidden mb-8 neo-image-shadow bg-white">
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-full object-cover transition-transform group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-brand-black px-4 py-1.5 rounded-lg font-black text-[10px] uppercase tracking-widest border border-brand-black/10">
                      {post.category}
                    </div>
                  </Link>
                  
                  <div className="flex items-center gap-4 text-[10px] font-black text-brand-black uppercase tracking-widest mb-4">
                    {post.isSticky && (
                      <div className="flex items-center gap-1">
                        <Pin size={12} className="rotate-45" /> Sticky Post
                      </div>
                    )}
                    <div className="flex items-center gap-1">
                      <User size={12} /> by {post.author}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar size={12} /> {post.date}
                    </div>
                  </div>

                  <Link to="/blog-details">
                    <h3 className="text-2xl font-black font-display text-brand-black mb-6 leading-tight hover:text-brand-yellow transition-colors">
                      {post.title}
                    </h3>
                  </Link>

                  <Link to="/blog-details" className="inline-flex items-center gap-3 text-sm font-black uppercase tracking-widest text-brand-black group/link">
                    Read Articles
                    <div className="w-8 h-8 rounded-full bg-brand-black flex items-center justify-center text-white transition-all group-hover/link:bg-brand-yellow group-hover/link:text-brand-black">
                      <ArrowRight size={14} />
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>

            {/* PAGINATION */}
            <div className="mt-24 flex items-center gap-3">
              <ActionButton className="w-14 h-14 rounded-xl border-2 border-gray-200 flex items-center justify-center hover:bg-brand-black hover:text-white transition-all">
                <ChevronLeft size={20} strokeWidth={3} />
              </ActionButton>
              <ActionButton className="w-14 h-14 rounded-xl bg-brand-yellow text-brand-black flex items-center justify-center font-black hover:shadow-[0_0_20px_rgba(255,214,0,0.6)] transition-all">1</ActionButton>
              <ActionButton className="w-14 h-14 rounded-xl border-2 border-gray-200 font-black hover:bg-brand-black hover:text-white transition-all">2</ActionButton>
              <div className="w-14 h-14 flex items-end justify-center pb-4 text-gray-300 font-black">...</div>
              <ActionButton className="w-14 h-14 rounded-xl border-2 border-gray-200 font-black hover:bg-brand-black hover:text-white transition-all">6</ActionButton>
              <ActionButton className="w-14 h-14 rounded-xl border-2 border-gray-200 flex items-center justify-center hover:bg-brand-black hover:text-white transition-all">
                <ChevronRight size={20} strokeWidth={3} />
              </ActionButton>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:w-1/3">
            <aside className="space-y-16">
              {/* Category Widget */}
              <div>
                <div 
                  onClick={() => toggleWidget('category')}
                  className="flex items-center justify-between mb-8 group cursor-pointer text-brand-black"
                >
                  <h4 className="text-2xl font-black font-display">Category</h4>
                  <motion.div
                    animate={{ rotate: openWidgets.category ? 90 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronRight size={20} />
                  </motion.div>
                </div>
                <motion.div 
                  initial={false}
                  animate={{ height: openWidgets.category ? 'auto' : 0, opacity: openWidgets.category ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="space-y-4">
                    {categories.map((cat) => (
                      <button 
                        key={cat.name}
                        onClick={() => setSelectedCategory(cat.name)}
                        className="w-full flex items-center justify-between group"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                            selectedCategory === cat.name ? 'border-brand-black bg-white' : 'border-gray-200'
                          }`}>
                            {selectedCategory === cat.name && <div className="w-2.5 h-2.5 rounded-full bg-brand-yellow border border-brand-black" />}
                          </div>
                          <span className={`text-lg font-bold transition-colors ${selectedCategory === cat.name ? 'text-brand-black' : 'text-gray-500 group-hover:text-brand-black'}`}>
                            {cat.name}
                          </span>
                        </div>
                        <span className="text-lg font-bold text-gray-500">({cat.count})</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Related Articles Widget */}
              <div>
                 <div 
                  onClick={() => toggleWidget('related')}
                  className="flex items-center justify-between mb-8 group cursor-pointer text-brand-black"
                >
                    <h4 className="text-2xl font-black font-display">Related Articles</h4>
                    <motion.div
                      animate={{ rotate: openWidgets.related ? 90 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronRight size={20} />
                    </motion.div>
                 </div>
                <motion.div 
                  initial={false}
                  animate={{ height: openWidgets.related ? 'auto' : 0, opacity: openWidgets.related ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                   <div className="space-y-8">
                      {relatedArticles.map((article, i) => (
                         <Link to="/blog-details" key={i} className="flex gap-4 group text-left">
                            <img src={article.img} className="w-20 h-20 rounded-xl object-cover shrink-0" />
                            <div>
                               <div className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">
                                  <User size={12} /> by {article.author}
                               </div>
                               <h5 className="text-sm font-black text-brand-black leading-tight mb-2 group-hover:text-brand-yellow transition-colors italic">{article.title}</h5>
                               <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{article.date}</p>
                            </div>
                         </Link>
                      ))}
                   </div>
                </motion.div>
              </div>

              {/* Recent Comments Widget */}
              <div>
                 <div 
                  onClick={() => toggleWidget('comments')}
                  className="flex items-center justify-between mb-8 group cursor-pointer text-brand-black"
                >
                    <h4 className="text-2xl font-black font-display">Recent Comments</h4>
                    <motion.div
                      animate={{ rotate: openWidgets.comments ? 90 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronRight size={20} />
                    </motion.div>
                 </div>
                <motion.div 
                  initial={false}
                  animate={{ height: openWidgets.comments ? 'auto' : 0, opacity: openWidgets.comments ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                   <div className="space-y-6">
                      {[
                        { user: "Irene Flores", text: "felis eget velit aliquet sagittis id consectetur" },
                        { user: "Anthony Patterson", text: "gravida in fermentum et sollicitudin" },
                        { user: "Wendy Johnson", text: "aenean sed adipiscing diam donec" }
                      ].map((comment, i) => (
                         <div key={i} className="flex gap-3">
                            <MessageCircle size={14} className="shrink-0 mt-1" />
                            <p className="text-sm font-bold text-gray-500 leading-snug">
                               <span className="text-brand-black font-black">{comment.user}</span> {comment.text}
                            </p>
                         </div>
                      ))}
                   </div>
                </motion.div>
              </div>

              {/* Tags Widget */}
              <div>
                 <div 
                  onClick={() => toggleWidget('tags')}
                  className="flex items-center justify-between mb-8 group cursor-pointer text-brand-black"
                >
                    <h4 className="text-2xl font-black font-display">Tags</h4>
                    <motion.div
                      animate={{ rotate: openWidgets.tags ? 90 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronRight size={20} />
                    </motion.div>
                 </div>
                <motion.div 
                  initial={false}
                  animate={{ height: openWidgets.tags ? 'auto' : 0, opacity: openWidgets.tags ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                   <div className="flex flex-wrap gap-2">
                      {["PROJECT MANAGEMENT", "ENGINEER", "NETWORK", "SYSTEMS", "SECURITY", "IT & SOFTWARE", "CAREER", "HARD SKILLS"].map((tag) => (
                         <button key={tag} className="px-5 py-3 bg-[#f8f8f8] rounded-lg text-[10px] font-black uppercase tracking-widest text-brand-black hover:bg-brand-yellow transition-colors">
                            {tag}
                         </button>
                      ))}
                   </div>
                </motion.div>
              </div>

              {/* Archives Widget */}
              <div>
                 <div 
                  onClick={() => toggleWidget('archives')}
                  className="flex items-center justify-between mb-8 group cursor-pointer text-brand-black"
                >
                    <h4 className="text-2xl font-black font-display">Archives</h4>
                    <motion.div
                      animate={{ rotate: openWidgets.archives ? 90 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronRight size={20} />
                    </motion.div>
                 </div>
                <motion.div 
                  initial={false}
                  animate={{ height: openWidgets.archives ? 'auto' : 0, opacity: openWidgets.archives ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                   <div className="space-y-4">
                      {["December", "January", "February", "March"].map((month) => (
                         <Link to="/blog" key={month} className="flex items-center gap-3 text-lg font-bold text-gray-500 hover:text-brand-black transition-colors group">
                            <div className="w-2.5 h-2.5 rounded-sm bg-brand-yellow group-hover:bg-brand-black transition-colors" />
                            {month}
                         </Link>
                      ))}
                   </div>
                </motion.div>
              </div>

              {/* Calendar Widget */}
              <div>
                 <div 
                  onClick={() => toggleWidget('calendar')}
                  className="flex items-center justify-between mb-8 group cursor-pointer text-brand-black"
                >
                    <h4 className="text-2xl font-black font-display">Calendar</h4>
                    <motion.div
                      animate={{ rotate: openWidgets.calendar ? 90 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronRight size={20} />
                    </motion.div>
                 </div>
                <motion.div 
                  initial={false}
                  animate={{ height: openWidgets.calendar ? 'auto' : 0, opacity: openWidgets.calendar ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                   <div className="bg-[#1a1914] rounded-2xl p-6 text-white overflow-hidden border border-gray-800 shadow-xl">
                      <div className="flex items-center justify-between mb-6">
                         <ChevronLeft size={16} className="text-gray-500" />
                         <span className="text-sm font-black uppercase tracking-widest">April 2026</span>
                         <ChevronRight size={16} className="text-gray-500" />
                      </div>
                      <div className="grid grid-cols-7 gap-y-4 text-center">
                         {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                            <div key={day} className="text-[10px] font-black text-brand-yellow uppercase">{day}</div>
                         ))}
                         {Array.from({ length: 30 }).map((_, i) => (
                            <div key={i} className={`text-xs font-bold py-1 ${i + 1 === 30 ? 'bg-brand-yellow/20 text-brand-yellow rounded-lg' : 'text-gray-400'}`}>
                               {i + 1}
                            </div>
                         ))}
                      </div>
                   </div>
                </motion.div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}

