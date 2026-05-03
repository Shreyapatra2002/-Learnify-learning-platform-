import { Link } from 'react-router-dom';
import { ChevronRight, Calendar, User, Facebook, Twitter, Linkedin, Youtube, Search, ArrowRight, MessageCircle } from 'lucide-react';

export default function BlogDetails() {
  return (
    <div className="min-h-screen bg-white">
      {/* HERO / HEADER SECTION */}
      <section className="pt-40 pb-20 bg-[#f8f8f8] px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-12">
            <Link to="/" className="hover:text-brand-black transition-colors">Home</Link>
            <div className="flex gap-1 items-center">
              <ChevronRight size={10} strokeWidth={4} />
              <ChevronRight size={10} strokeWidth={4} className="-ml-2" />
            </div>
            <Link to="/blog" className="hover:text-brand-black transition-colors">Blog</Link>
            <div className="flex gap-1 items-center">
              <ChevronRight size={10} strokeWidth={4} />
              <ChevronRight size={10} strokeWidth={4} className="-ml-2" />
            </div>
            <span className="text-brand-black uppercase">Blog Details</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-black font-display text-brand-black mb-12 leading-[1.05] tracking-tight max-w-5xl">
            How to Master DevOps in 2025: A Comprehensive Guide
          </h1>

          <div className="flex flex-wrap items-center gap-8 text-xs font-black text-brand-black/60 uppercase tracking-widest">
            <div className="flex items-center gap-2">
               <User size={16} className="text-brand-yellow" />
               BY WENDY CHANDLER
            </div>
            <div className="flex items-center gap-2">
               <Calendar size={16} className="text-brand-yellow" />
               OCTOBER 24, 2025
            </div>
            <div className="flex items-center gap-2">
               <MessageCircle size={16} className="text-brand-yellow" />
               03 COMMENTS
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT & SIDEBAR */}
      <section className="py-32 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20">
          {/* Main Content */}
          <div className="lg:w-2/3">
            <div className="rounded-[3rem] overflow-hidden neo-image-shadow bg-white mb-16">
               <img 
                 src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200" 
                 className="w-full h-auto" 
                 alt="Main Blog"
                 referrerPolicy="no-referrer"
               />
            </div>

            <div className="prose prose-xl prose-gray max-w-none">
              <p className="text-lg md:text-xl text-gray-500 font-medium leading-relaxed mb-8">
                Sagittis id consectetur purus ut faucibus pulvinar elementum integer. Sapien pellentesque habitant morbi tristique senectus et netus. Gravida in fermentum et sollicitudin ac orci phasellus egestas. Vulputate sapien nec sagittis aliquam malesuada bibendum arcu vitae.
              </p>
              <h3 className="text-3xl font-black font-display text-brand-black mb-8 mt-12">The Importance of Modern DevOps</h3>
              <p className="text-lg md:text-xl text-gray-500 font-medium leading-relaxed mb-8">
                Egestas sed tempus urna et pharetra. Leo integer malesuada nunc vel. Libero id faucibus nisl tincidunt eget nullam non nisi. Faucibus turpis in eu mi bibendum neque egestas. Mauris eu facilisis sese, quis porta mauris. Curabitur vel porta lorem, nec aliquet sem.
              </p>
              
              <blockquote className="my-16 p-12 bg-brand-yellow/10 rounded-[2.5rem] border border-brand-yellow relative">
                 <div className="absolute top-0 right-10 -translate-y-1/2 w-20 h-20 bg-brand-black text-brand-yellow rounded-full flex items-center justify-center font-black text-6xl">"</div>
                 <p className="text-2xl font-black font-display text-brand-black leading-tight italic">
                    "DevOps is not a goal, but a never-ending process of continual improvement. It is a cultural shift as much as a technical one."
                 </p>
                 <cite className="block mt-8 text-sm font-black uppercase tracking-widest text-brand-black/60 non-italic">— JOHN DOE, DEVOPS EXPERT</cite>
              </blockquote>

              <p className="text-lg md:text-xl text-gray-500 font-medium leading-relaxed mb-8">
                Vivamus congue ornare nisl, vel condimentum justo. Donec congue iaculis vulputate. Donec rhoncus ante ut erat posuere, id iaculis lacus pharetra. Sed quis sem non velit finibus scelerisque ac sed mi.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-16">
                 <img src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=500" alt="Work 1" className="w-full h-80 object-cover neo-image-shadow bg-white" />
                 <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=500" alt="Work 2" className="w-full h-80 object-cover neo-image-shadow bg-white" />
              </div>

              <p className="text-lg md:text-xl text-gray-500 font-medium leading-relaxed mb-8">
                Mauris nec erat ut libero vulputate pulvinar. Aliquam ante sem, iaculis at purus id, finibus interdum nibh. Integer nec purus elementum, pharetra ligula at, tempor eros.
              </p>
            </div>

            {/* TAGS & SHARE */}
            <div className="mt-20 py-12 border-t border-b border-gray-100 flex flex-col md:flex-row items-center justify-between gap-8">
               <div className="flex flex-wrap items-center gap-4">
                  <span className="text-sm font-black uppercase tracking-widest text-brand-black">TAGS:</span>
                  <div className="flex gap-2">
                     {["DEVOPS", "CLOUD", "TECH"].map((tag) => (
                        <span key={tag} className="px-5 py-2 bg-gray-50 text-[10px] font-black tracking-widest rounded-lg hover:bg-brand-yellow transition-colors cursor-pointer border border-gray-200">
                           {tag}
                        </span>
                     ))}
                  </div>
               </div>
               <div className="flex items-center gap-6">
                  <span className="text-sm font-black uppercase tracking-widest text-brand-black">SHARE:</span>
                  <div className="flex gap-4">
                     {[Facebook, Twitter, Linkedin, Youtube].map((Icon, i) => (
                        <button key={i} className="text-brand-black/40 hover:text-brand-black transition-colors">
                           <Icon size={20} fill="currentColor" strokeWidth={0} />
                        </button>
                     ))}
                  </div>
               </div>
            </div>

            {/* AUTHOR BOX */}
            <div className="mt-20 p-12 bg-[#fbfbfb] rounded-[3rem] border border-gray-100 flex flex-col md:flex-row gap-10 items-center md:items-start text-center md:text-left">
               <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200" alt="Wendy" className="w-32 h-32 neo-image-shadow bg-white object-cover" />
               <div>
                  <h4 className="text-2xl font-black text-brand-black mb-4">Wendy Chandler</h4>
                  <p className="text-lg font-medium text-gray-500 leading-relaxed mb-6">
                     Sr. DevOps Engineer & Content Creator. Passionate about cloud architecture and simplifying complex systems for everyone to learn.
                  </p>
                  <div className="flex justify-center md:justify-start gap-4">
                     {[Facebook, Twitter, Linkedin].map((Icon, i) => (
                        <button key={i} className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-brand-black/60 hover:bg-brand-black hover:text-brand-yellow transition-all">
                           <Icon size={16} fill="currentColor" strokeWidth={0} />
                        </button>
                     ))}
                  </div>
               </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:w-1/3">
            <aside className="sticky top-32 space-y-12">
               {/* Search Widget */}
               <div className="p-10 bg-[#1a1914] rounded-[2.5rem] text-white">
                  <h4 className="text-2xl font-black font-display mb-8">Search News</h4>
                  <div className="relative">
                     <input 
                       type="text" 
                       placeholder="Search..." 
                       className="w-full h-16 bg-white/10 border border-white/20 rounded-xl px-6 outline-none focus:border-brand-yellow transition-all font-bold placeholder:text-gray-500"
                     />
                     <button className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-brand-yellow text-brand-black rounded-lg flex items-center justify-center">
                        <Search size={20} />
                     </button>
                  </div>
               </div>

               {/* Recent Posts */}
               <div className="p-10 border border-gray-100 rounded-[2.5rem] shadow-sm">
                  <h4 className="text-2xl font-black font-display text-brand-black mb-8">Recent News</h4>
                  <div className="space-y-8">
                     {[
                       { title: "The Future of UI/UX: Trends that shape 2026", date: "Nov 12, 2025", img: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=100" },
                       { title: "Building Scalable Web Apps with React & Node", date: "Dec 05, 2025", img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=100" },
                       { title: "Brand Identity Design for Startups Lessons", date: "Jan 10, 2026", img: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=100" }
                     ].map((post, i) => (
                        <Link to="/blog-details" key={i} className="flex gap-5 group">
                           <img src={post.img} alt={post.title} className="w-20 h-20 rounded-2xl object-cover shrink-0 transition-all" />
                           <div>
                              <h5 className="text-sm font-black text-brand-black leading-tight mb-2 group-hover:text-brand-yellow transition-colors">{post.title}</h5>
                              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{post.date}</p>
                           </div>
                        </Link>
                     ))}
                  </div>
               </div>

               {/* Categories */}
               <div className="p-10 border border-gray-100 rounded-[2.5rem] shadow-sm">
                  <h4 className="text-2xl font-black font-display text-brand-black mb-8">Categories</h4>
                  <div className="space-y-4">
                     {["Development", "Design", "Marketing", "DevOps", "Bussiness"].map((cat) => (
                        <Link to="/blog" key={cat} className="flex items-center justify-between group">
                           <span className="text-lg font-bold text-gray-500 group-hover:text-brand-black transition-colors">{cat}</span>
                           <div className="w-8 h-8 rounded-lg bg-gray-50 group-hover:bg-brand-yellow flex items-center justify-center transition-colors">
                              <ArrowRight size={14} className="text-gray-400 group-hover:text-brand-black transition-colors" />
                           </div>
                        </Link>
                     ))}
                  </div>
               </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
