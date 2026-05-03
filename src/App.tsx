import React, { useState, useEffect, useRef, ReactNode } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, ChevronRight, ShoppingCart, ArrowUp, ArrowRight, ArrowLeft, PlayCircle, Play, Users, Camera, Code, Lightbulb, Palette, Star, Quote, Facebook, Youtube, Twitter, Linkedin, Section } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
import MagneticButton from './components/MagneticButton';
import Counter from './components/Counter';
import TiltCard from './components/TiltCard';
import ActionButton from './components/ActionButton';
import About from './pages/About';
import Pricing from './pages/Pricing';
import Mentors from './pages/Mentors';
import FAQ from './pages/FAQ';
import Events from './pages/Events';
import EventDetails from './pages/EventDetails';
import MentorDetails from './pages/MentorDetails';
import Contact from './pages/Contact';
import CourseGrid from './pages/CourseGrid';
import CourseList from './pages/CourseList';
import CourseDetailsV1 from './pages/CourseDetailsV1';
import CourseDetailsV2 from './pages/CourseDetailsV2';
import NotFound from './pages/NotFound';

import Blog from './pages/Blog';
import BlogDetails from './pages/BlogDetails';
import Login from './pages/Login';
import SignUp from './pages/SignUp';

// Custom Cursor Component
function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const trailRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;
    const label = labelRef.current;
    const trails = trailRefs.current;
    
    if (!cursor || !follower || !label) return;

    gsap.set(cursor, { xPercent: -50, yPercent: -50 });
    gsap.set(follower, { xPercent: -50, yPercent: -50 });
    trails.forEach(t => t && gsap.set(t, { xPercent: -50, yPercent: -50, scale: 0 }));

    const moveCursor = (e: MouseEvent) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: "none"
      });
      gsap.to(follower, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.3,
        ease: "power2.out"
      });

      // Update trail dots with stagger
      trails.forEach((trail, i) => {
        if (trail) {
          gsap.to(trail, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.4 + (i * 0.1),
            ease: "power3.out",
            scale: 1 - (i * 0.2),
            opacity: 0.3 - (i * 0.05)
          });
        }
      });
    };

    window.addEventListener('mousemove', moveCursor);

    const handleMouseEnter = (e: Event) => {
      const target = e.currentTarget as HTMLElement;
      
      if (target.classList.contains('drag-cursor')) {
        gsap.to(follower, { 
          scale: 3, 
          opacity: 1, 
          backgroundColor: 'rgba(26, 26, 26, 0.5)', 
          border: 'none',
          duration: 0.4,
          ease: "back.out(1.7)"
        });
        label.innerText = 'Drag';
        gsap.to(label, { opacity: 1, scale: 0.9, color: '#ffffff', duration: 0.3 });
        gsap.to(cursor, { opacity: 0, duration: 0.2 });
      } else {
        // Orange-yellow color: #ff9d00
        gsap.to(follower, { scale: 3, opacity: 0.5, backgroundColor: '#ff9d00', border: 'none' });
        if (target.classList.contains('view-cursor')) {
          label.innerText = 'View';
          gsap.to(label, { opacity: 1, scale: 1 });
        }
      }
    };

    const handleMouseLeave = () => {
      gsap.to(follower, { scale: 1, opacity: 1, backgroundColor: 'transparent', border: '2px solid #ff9d00' });
      gsap.to(label, { opacity: 0, scale: 0 });
      gsap.to(cursor, { opacity: 1, duration: 0.2 });
    };

    const interactiveElements = document.querySelectorAll('button, a, input, [role="button"], .interactive, .course-card, .drag-cursor');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  return (
    <>
      <div 
        ref={cursorRef} 
        className="fixed top-0 left-0 w-2 h-2 bg-[#ff9d00] rounded-full pointer-events-none z-[9999]"
      />
      {[1, 2, 3, 4].map((_, i) => (
        <div 
          key={i}
          ref={el => trailRefs.current[i] = el}
          className="fixed top-0 left-0 w-1.5 h-1.5 bg-[#ff9d00] rounded-full pointer-events-none z-[9998]"
        />
      ))}
      <div 
        ref={followerRef} 
        className="fixed top-0 left-0 w-10 h-10 border-2 border-[#ff9d00] rounded-full pointer-events-none z-[9997] flex items-center justify-center overflow-hidden"
      >
        <span ref={labelRef} className="text-[10px] font-black uppercase text-white opacity-0 scale-0 origin-center tracking-widest">View</span>
      </div>
    </>
  );
}

// Layout component to wrap pages
function Layout({ children }: { children: ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeMobileDropdown, setActiveMobileDropdown] = useState<string | null>(null);
  const location = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Floating button logic
  const [showScrollTop, setShowScrollTop] = useState(false);
  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div className="min-h-screen cursor-none">
      <CustomCursor />
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 bg-white z-[1000] px-4 md:px-8 shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3 no-underline group">
            <div className="w-11 h-11 bg-brand-yellow border border-brand-black/10 flex items-center justify-center rounded-xl shadow-lg group-hover:scale-105 transition-transform">
              <span className="font-display font-extrabold text-2xl text-brand-black">L</span>
            </div>
            <span className="font-display font-bold text-2xl tracking-tighter uppercase text-brand-black">Learnify</span>
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center gap-4 list-none m-0 p-0">
            <li className="relative group h-20 flex items-center">
              <button className="nav-link">Home <ChevronDown size={14} /></button>
              <div className="absolute top-20 left-0 w-52 bg-white border-l-8 border-b-8 border-brand-black rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 -translate-y-2 transition-all shadow-xl p-2">
                <Link to="/" className="block p-3 hover:bg-brand-yellow rounded-lg text-sm font-medium">Home V.1</Link>
                <Link to="/" className="block p-3 hover:bg-brand-yellow rounded-lg text-sm font-medium">Home V.2</Link>
              </div>
            </li>
            <li className="relative group h-20 flex items-center">
              <button className="nav-link">Courses <ChevronDown size={14} /></button>
              <div className="absolute top-20 left-0 w-64 bg-white border-l-8 border-b-8 border-brand-black rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 -translate-y-2 transition-all shadow-xl p-2">
                <div className="relative group/sub">
                  <div className="flex items-center justify-between p-3 hover:bg-brand-yellow rounded-lg text-sm font-medium cursor-pointer">
                    Courses Layout <ChevronRight size={14} />
                  </div>
                  <div className="absolute left-full top-0 ml-2 w-52 bg-white border-l-8 border-b-8 border-brand-black rounded-xl opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible p-2 shadow-xl">
                    <Link to="/course-grid" className="block p-3 hover:bg-brand-yellow rounded-lg text-sm font-medium">Grid Layout</Link>
                    <Link to="/course-list" className="block p-3 hover:bg-brand-yellow rounded-lg text-sm font-medium">List Layout</Link>
                  </div>
                </div>
                <div className="relative group/sub mt-2">
                  <div className="flex items-center justify-between p-3 hover:bg-brand-yellow rounded-lg text-sm font-medium cursor-pointer">
                    Course Details <ChevronRight size={14} />
                  </div>
                  <div className="absolute left-full top-0 ml-2 w-64 bg-white border-l-8 border-b-8 border-brand-black rounded-xl opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible p-2 shadow-xl">
                    <Link to="/course-details-v1" className="block p-3 hover:bg-brand-yellow rounded-lg text-sm font-medium">Course Details V.1</Link>
                    <Link to="/course-details-v2" className="block p-3 hover:bg-brand-yellow rounded-lg text-sm font-medium">Course Details V.2</Link>
                  </div>
                </div>
              </div>
            </li>
            <li className="relative group h-20 flex items-center">
              <button className="nav-link">Pages <ChevronDown size={14} /></button>
              <div className="absolute top-20 left-0 w-52 bg-white border-l-8 border-b-8 border-brand-black rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 -translate-y-2 transition-all shadow-xl p-2 z-50">
                <Link to="/about" className="block p-3 hover:bg-brand-yellow rounded-lg text-sm font-medium">About Us</Link>
                
                {/* Nested Events Menu */}
                <div className="relative group/events">
                  <div className="flex items-center justify-between p-3 hover:bg-brand-yellow rounded-lg text-sm font-medium cursor-pointer">
                    Our Events <ChevronRight size={14} />
                  </div>
                  <div className="absolute left-full top-0 ml-1 w-52 bg-white border-l-8 border-b-8 border-brand-black rounded-xl opacity-0 invisible group-hover/events:opacity-100 group-hover/events:visible transition-all shadow-xl p-2">
                    <Link to="/events" className="block p-3 hover:bg-brand-yellow rounded-lg text-sm font-medium">Events</Link>
                    <Link to="/event-details" className="block p-3 hover:bg-brand-yellow rounded-lg text-sm font-medium">Event Details</Link>
                  </div>
                </div>

                {/* Nested Mentors Menu */}
                <div className="relative group/mentors">
                  <div className="flex items-center justify-between p-3 hover:bg-brand-yellow rounded-lg text-sm font-medium cursor-pointer">
                    Mentors <ChevronRight size={14} />
                  </div>
                  <div className="absolute left-full top-0 ml-1 w-52 bg-white border-l-8 border-b-8 border-brand-black rounded-xl opacity-0 invisible group-hover/mentors:opacity-100 group-hover/mentors:visible transition-all shadow-xl p-2">
                    <Link to="/mentors" className="block p-3 hover:bg-brand-yellow rounded-lg text-sm font-medium">Our Mentors</Link>
                    <Link to="/mentor-details" className="block p-3 hover:bg-brand-yellow rounded-lg text-sm font-medium">Mentor Details</Link>
                  </div>
                </div>

                <Link to="/faq" className="block p-3 hover:bg-brand-yellow rounded-lg text-sm font-medium">FAQ</Link>
                <Link to="/pricing" className="block p-3 hover:bg-brand-yellow rounded-lg text-sm font-medium">Pricing</Link>
                <Link to="/404" className="block p-3 hover:bg-brand-yellow rounded-lg text-sm font-medium">404 Error</Link>
              </div>
            </li>
            <li className="relative group h-20 flex items-center">
              <button className="nav-link">Blog <ChevronDown size={14} /></button>
              <div className="absolute top-20 left-0 w-52 bg-white border-l-8 border-b-8 border-brand-black rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 -translate-y-2 transition-all shadow-xl p-2">
                <Link to="/blog" className="block p-3 hover:bg-brand-yellow rounded-lg text-sm font-medium">Our Blog</Link>
                <Link to="/blog-details" className="block p-3 hover:bg-brand-yellow rounded-lg text-sm font-medium">Blog Details</Link>
              </div>
            </li>
            <li><Link to="/contact" className="nav-link">Contact</Link></li>
          </ul>

          <div className="hidden md:flex items-center gap-4">
            <Link to="/login">
              <ActionButton className="btn-neo py-2 px-6 text-base no-underline text-brand-White">Login</ActionButton>
            </Link>
            <Link to="/signup">
              <ActionButton className="btn-neo btn-neo-black py-2 px-6 text-base no-underline ">Sign Up</ActionButton>
            </Link>
          </div>

          <button className="lg:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-20 left-0 w-full h-[calc(100vh-80px)] bg-white z-[999] p-6 lg:hidden overflow-y-auto border-t border-gray-100"
            >
              <div className="flex flex-col gap-2">
                {[
                  { label: 'Home', sub: [{ label: 'Home V.1', to: '/' }, { label: 'Home V.2', to: '/' }] },
                  { label: 'Courses', sub: [
                    { label: 'Grid Layout', to: '/course-grid' }, 
                    { label: 'List Layout', to: '/course-list' },
                    { label: 'Course Details V.1', to: '/course-details-v1' },
                    { label: 'Course Details V.2', to: '/course-details-v2' }
                  ] },
                  { label: 'Pages', sub: [
                    { label: 'About Us', to: '/about' }, 
                    { label: 'Events', to: '/events' }, 
                    { label: 'Event Details', to: '/event-details' }, 
                    { label: 'Our Mentors', to: '/mentors' }, 
                    { label: 'Mentor Details', to: '/mentor-details' }, 
                    { label: 'FAQ', to: '/faq' }, 
                    { label: 'Pricing', to: '/pricing' },
                    { label: '404 Error', to: '/404' }
                  ] },
                  { label: 'Blog', sub: [{ label: 'Our Blog', to: '/blog' }, { label: 'Blog Details', to: '/blog-details' }] }
                ].map((item) => (
                  <div key={item.label} className="border-b border-gray-100 pb-2">
                    <button
                      onClick={() => setActiveMobileDropdown(activeMobileDropdown === item.label ? null : item.label)}
                      className="w-full flex justify-between items-center py-3 text-lg font-display font-bold uppercase"
                    >
                      {item.label} <ChevronDown className={`transition-transform ${activeMobileDropdown === item.label ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {activeMobileDropdown === item.label && item.sub.length > 0 && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="pl-4 pb-4 flex flex-col gap-2 overflow-hidden"
                        >
                          {item.sub.map((subItem) => (
                            <Link 
                              key={subItem.label} 
                              to={subItem.to} 
                              onClick={() => setIsMenuOpen(false)}
                              className="py-2 text-gray-600 font-bold hover:text-brand-black"
                            >
                              {subItem.label}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
                <Link to="/contact" className="py-3 text-lg font-display font-bold uppercase border-b border-gray-100" onClick={() => setIsMenuOpen(false)}>Contact</Link>
                <div className="flex flex-col gap-4 mt-6">
                  <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                    <ActionButton className="btn-neo w-full justify-center no-underline text-brand-white">Login</ActionButton>
                  </Link>
                  <Link to="/signup" onClick={() => setIsMenuOpen(false)}>
                    <ActionButton className="btn-neo btn-neo-black w-full justify-center no-underline ">Sign Up</ActionButton>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main>
        {children}
      </main>

      {/* SUBSCRIBE SECTION */}
      <section className="px-4 -mb-24 relative z-30">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto bg-brand-yellow rounded-[40px] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl"
        >
          {/* Subtle decorative curves */}
          <div className="absolute inset-0 opacity-10 pointer-events-none  ">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0 50 Q 25 10, 50 50 T 100 50" fill="none" stroke="black" strokeWidth="0.5" />
              <path d="M0 70 Q 30 30, 60 70 T 100 70" fill="none" stroke="black" strokeWidth="0.5" />
            </svg>
          </div>

          <div className="relative z-10">
            <motion.h2 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-black font-display text-brand-black mb-6 max-w-4xl mx-auto leading-tight"
            >
              Subscribe Now.Forget 20% <br /> Discount Every Courses
            </motion.h2>
            <p className="text-gray-800 font-medium mb-10 max-w-lg mx-auto leading-relaxed">
              Nam ipsum risus, rutrum vitae, vestibulum eu, molestie vel, lacus. Sed magna purus, fermentum eu
            </p>

            <form className="flex flex-col md:flex-row gap-4 justify-center items-stretch max-w-2xl mx-auto">
              <input 
                type="email" 
                placeholder="Your Email" 
                className="flex-grow bg-white rounded-xl px-8 py-5 border-2 border-transparent focus:border-brand-black outline-none font-bold text-lg shadow-inner"
              />
              <ActionButton type="submit" className="btn-neo-black rounded-xl px-12 py-5 font-black text-xl shadow-xl">
                Subscribie
              </ActionButton>
            </form>
          </div>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#1a1a0d] text-white pt-40 pb-12 px-4  relative overflow-hidden">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
          }}
          className="max-w-7xl mx-auto"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-20">
            {/* Col 1: Logo & Description */}
            <motion.div 
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              className="lg:col-span-1"
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-brand-yellow rounded-full flex items-center justify-center p-2">
                  <div className="w-full h-full bg-[#1a1a0d] rounded-full flex items-center justify-center">
                    <span className="text-brand-yellow font-display font-black text-xs">L</span>
                  </div>
                </div>
                <span className="font-display font-bold text-3xl tracking-tighter">Learnify</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-xs">
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat
              </p>
              <div className="flex gap-4">
                {[Facebook, Youtube, Twitter, Linkedin].map((Icon, i) => (
                  <motion.a 
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    key={i} href="#" 
                    className="w-10 h-10 bg-brand-yellow rounded-full flex items-center justify-center text-[#1a1a0d] shadow-sm"
                  >
                    <Icon size={18} fill="currentColor" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Col 2: Links */}
            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
              <h4 className="font-display font-black text-xl mb-8">Links</h4>
              <ul className="space-y-4 list-none p-0">
                {['About', 'Courses', 'Mentors', 'Prices', 'Events'].map(link => (
                  <motion.li 
                    whileHover={{ x: 5 }}
                    key={link} className="flex items-center gap-2 group cursor-pointer w-fit"
                  >
                    <ChevronRight size={14} className="text-brand-yellow group-hover:translate-x-1 transition-transform" />
                    <span className="text-gray-400 font-bold group-hover:text-brand-yellow transition-colors link-underline">{link}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Col 3: Class */}
            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
              <h4 className="font-display font-black text-xl mb-8">Class</h4>
              <ul className="space-y-4 list-none p-0">
                {['Programming', 'Art & Design', 'Business', 'Engineering', 'Photography'].map(item => (
                  <motion.li 
                    whileHover={{ x: 5 }}
                    key={item} className="flex items-center gap-2 group cursor-pointer"
                  >
                    <ChevronRight size={14} className="text-brand-yellow group-hover:translate-x-1 transition-transform" />
                    <span className="text-gray-400 font-bold group-hover:text-brand-yellow transition-colors">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Col 4: Support */}
            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
              <h4 className="font-display font-black text-xl mb-8">Support</h4>
              <ul className="space-y-4 list-none p-0">
                {['Help Center', 'FAQ', 'Contacts', 'Security', 'Private Police'].map(item => (
                  <motion.li 
                    whileHover={{ x: 5 }}
                    key={item} className="flex items-center gap-2 group cursor-pointer"
                  >
                    <ChevronRight size={14} className="text-brand-yellow group-hover:translate-x-1 transition-transform" />
                    <span className="text-gray-400 font-bold group-hover:text-brand-yellow transition-colors">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Col 5: Latest Posts */}
            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
              <h4 className="font-display font-black text-xl mb-8">Latest Posts</h4>
              <div className="space-y-6">
                {[1, 2].map((i) => (
                  <div key={i} className="flex gap-4 group cursor-pointer">
                    <div className="w-20 h-16 rounded-lg overflow-hidden flex-shrink-0">
                      <img 
                        src={`https://images.unsplash.com/photo-${i === 1 ? '1486312338219-ce68d2c6f44d' : '1517245386807-bb43f82c33c4'}?auto=format&fit=crop&q=80&w=150`} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        alt="Post thumbnail"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <h5 className="text-xs font-black leading-snug group-hover:text-brand-yellow transition-colors line-clamp-2">
                        See How Michaele Built a New Life and Career
                      </h5>
                      <span className="text-[10px] text-gray-500 font-bold uppercase mt-1 block">October 12, 2023</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="pt-8 border-t border-gray-800 text-center"
          >
            <p className="text-gray-500 text-xs font-bold tracking-tight">
              Merkulove © <span className="text-white">Learnify</span> Template All rights reserved Copyrights 2023
            </p>
          </motion.div>
        </motion.div>
      </footer>

      {/* FLOATING UI */}
      <div className="fixed right-8 top-0 bottom-0 h-screen pointer-events-none z-[110]">
        <motion.div 
          animate={{ 
            y: ["10vh", "85vh", "10vh"],
          }}
          transition={{ 
            duration: 15, 
            repeat: Infinity, 
            ease: "easeInOut"
          }}
          className="pointer-events-auto"
        >
          <motion.div
            animate={{ 
              x: [0, 10, -10, 0],
              rotate: [0, 5, -5, 0]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <button className="floating-action-btn relative group shadow-[0_10px_40px_rgba(255,214,0,0.3)]">
              <ShoppingCart size={20} className="group-hover:text-brand-yellow transition-colors" />
              <div className="cart-badge">0</div>
            </button>
          </motion.div>
        </motion.div>
      </div>

      <div className="scroll-to-top">
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.5, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              whileHover="hover"
              exit={{ opacity: 0, scale: 0.5, y: 20 }}
              onClick={scrollToTop}
              className="floating-action-btn group bg-brand-black border-brand-black overflow-hidden relative"
            >
              {/* Gooey Layer */}
              <div className="absolute inset-0 pointer-events-none" style={{ filter: 'url(#goo)' }}>
                <motion.div 
                  className="absolute rounded-full bg-brand-yellow/60"
                  variants={{
                    hover: {
                      scale: [0, 2, 0],
                      x: ["-50%", "50%", "-50%"],
                      transition: { duration: 0.8, ease: "circOut" }
                    }
                  }}
                  style={{ width: '100%', height: '100%', top: '0', left: '0' }}
                />
              </div>
              <ArrowUp size={20} className="relative z-10 text-white group-hover:text-brand-yellow transition-colors" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* SVG Gooey Filter Definition */}
      <svg className="hidden">
        <defs>
          <filter id="goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="15" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 25 -10" result="goo" />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>
    </div>
  );
}

function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="pt-24 pb-8 px-4 bg-white overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto bg-black rounded-2xl p-8 md:p-16 lg:p-24 grid lg:grid-cols-2 gap-12 items-center relative"
        >
          <div className="text-white z-10">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="inline-block text-gray-400 font-display font-extrabold text-xs tracking-widest uppercase mb-6"
            >
              Learning Excellence
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] mb-8 hero-title"
            >
              The Best Free Online Courses of <span className="text-brand-yellow">All Time</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-lg text-gray-300 leading-relaxed max-w-xl mb-10"
            >
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit.
            </motion.p>
            <div className="flex flex-wrap gap-6">
              <ActionButton className="btn-neo bg-white text-black px-10 h-16 flex items-center justify-center font-black text-xl rounded-2xl">
                Explore Courses →
              </ActionButton>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 text-white font-bold group"
              >
                <div className="relative">
                  <motion.div 
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 bg-white rounded-full"
                  />
                  <div className="relative w-12 h-12 bg-white text-black rounded-full flex items-center justify-center group-hover:rotate-12 transition-transform shadow-xl">
                    <Play size={18} fill="currentColor" />
                  </div>
                </div>
                <span className="link-underline">Watch Video</span>
              </motion.button>
            </div>
          </div>

          <div className="relative group">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, rotate: -2 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, type: 'spring' }}
              className="relative z-10 neo-image-shadow overflow-hidden bg-white"
            >
              <motion.img 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                src="/images/hero_banner_img_1.jpg"
                alt="Online learning student" 
                className="w-full h-auto object-cover" 
                referrerPolicy="no-referrer" 
              />
            </motion.div>
            {/* Organic shapes */}
            <motion.img 
              animate={{ rotate: [0, 5, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              src="/images/shape_img_1.png" 
              className="absolute -bottom-1 -left-10 w-20 md:w-20 z-20" 
              referrerPolicy="no-referrer" 
            />
            <motion.img 
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              src="/images/shape_img_2.png" 
              className="absolute -top-10 -right-5 w-20 md:w-20 z-0" 
              referrerPolicy="no-referrer" 
            />
          </div>
        </motion.div>

        {/* Overlapping Student Card */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="max-w-md mx-auto relative -mt-10 lg:-mt-16 z-30"
        >
          <TiltCard>
            <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100 flex items-center justify-between gap-6 transition-all cursor-default">
              <div className="flex flex-col gap-1">
                <span className="font-display font-black text-2xl">
                  <Counter value={220} suffix="+" />
                </span>
                <span className="text-sm font-bold text-gray-500 uppercase tracking-tight">Satisfied Students</span>
              </div>
              <div className="flex -space-x-3">
                {[68, 32, 44, 45, 22].map((i, idx) => (
                  <motion.img
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + idx * 0.1 }}
                    src={`https://randomuser.me/api/portraits/${i % 2 === 0 ? 'women' : 'men'}/${i}.jpg`}
                    alt="Student"
                    className="w-10 h-10 rounded-full shadow-sm object-cover"
                  />
                ))}
              </div>
            </div>
          </TiltCard>
        </motion.div>
      </section>

      {/* ABOUT EXPECTATIONS */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12 pb-8 border-b border-gray-100"
          >
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight leading-tight mb-4 text-gray-900">
                What to Expect from a Collab Course
              </h2>
              <p className="text-lg text-gray-500 max-w-lg">
                Rutrum tellus pellentesque eu tincidunt. Venenatis cras sed felis eget velit aliquet sagittis id consectetur.
              </p>
            </div>
            <ActionButton className="btn-neo rounded-full py-3 px-8 text-sm group">
              Explore Courses <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </ActionButton>
          </motion.div>

          <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 items-start">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute top-4 left-4 w-full h-full bg-brand-yellow rounded-[40px] z-0"></div>
              <div className="relative z-10 rounded-[32px] overflow-hidden shadow-2xl">
                <img src="/images/about_image_1.jpg" alt="About Collaboration" className="w-full aspect-[4/4] object-cover hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
              </div>
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.1 }
                }
              }}
              className="grid sm:grid-cols-2 gap-6"
            >
              {[
                { title: 'Knowledge', desc: 'Duis aute irure dolor in reprehenderit voluptate velit esse cillum dolore eu fugiat nulla pariatur.', icon: <Lightbulb />, highlight: true },
                { title: 'Practical Skills', desc: 'Vulputate enim nulla aliquet porttitor lacus luctus accums. Cras sed felis eget velit.', icon: <Code /> },
                { title: 'Unlimited Access', desc: 'Libero nunc consequat interdum varius sit amet mattis vulputate enim liquet sagittis.', icon: <Users /> },
                { title: 'A Certificate', desc: 'Excepteur sint occaecat cupid non proident, sunt in culpa qui officia deserunt.', icon: <Palette /> },
              ].map((item, idx) => (
                <TiltCard key={idx} className="h-full">
                  <motion.div 
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      visible: { opacity: 1, y: 0 }
                    }}
                    className="bento-card h-full group bg-white border border-gray-100 shadow-[0_15px_30px_-10px_rgba(0,0,0,0.05)] hover:bg-brand-yellow hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.08)] transition-all duration-300"
                  >
                    <motion.div 
                      whileHover={{ 
                        scale: 1.1, 
                        rotate: [0, -10, 10, -10, 0],
                        transition: { duration: 0.5 } 
                      }}
                      className="mb-6 w-14 h-14 rounded-full flex items-center justify-center border-2 border-gray-100 bg-white text-brand-black group-hover:bg-white group-hover:border-black transition-all duration-300 shadow-sm hover:shadow-md"
                    >
                      {item.icon}
                    </motion.div>
                    <h3 className="text-xl font-black mb-3 font-display uppercase tracking-tight text-brand-black">{item.title}</h3>
                    <p className="text-sm font-bold leading-relaxed text-gray-500 group-hover:text-brand-black transition-all duration-300">{item.desc}</p>
                  </motion.div>
                </TiltCard>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-20 bg-gray-50 px-4">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1 }
            }
          }}
          className="max-w-7xl mx-auto"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { val: 500, label: 'Hours of hands-on learning in our courses', suffix: '+' },
              { val: 1500, label: 'Students Passed Our Competitions and Got a Job', suffix: '+', active: true },
              { val: 25, label: 'The Ratio of Theory and Practice in Each Course', suffix: '/75' },
              { val: 40, label: 'We teach people from 4 continents and over 40 countries', suffix: '+' },
            ].map((stat, idx) => (
              <motion.div 
                key={idx}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0 }
                }}
                className="relative group cursor-default"
              >
                <h2 className="text-5xl lg:text-6xl font-black mb-4 tracking-tighter transition-transform group-hover:-translate-y-1">
                  <Counter value={stat.val} suffix={stat.suffix} />
                </h2>
                <p className="text-sm text-gray-600 mb-6 min-h-[40px]">{stat.label}</p>
                <div className="h-px bg-gray-300 w-full group-hover:bg-brand-yellow transition-colors duration-500"></div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* COURSES SECTION */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-black leading-none max-w-md">Highest Rated Online Courses</h2>
            <p className="text-right text-gray-600 max-w-sm">
              Dignissim enim sit amet venenatis urna cursus eget nunc. Egestas sed sed risus pretium quam vulputate
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex overflow-x-auto gap-3 mb-10 pb-2 no-scrollbar"
          >
            {[
              { id: 'hr', label: 'HR', icon: <Users size={16} />, active: true },
              { id: 'photo', label: 'PHOTOGRAPHY', icon: <Camera size={16} /> },
              { id: 'prog', label: 'PROGRAMMING', icon: <Code size={16} /> },
              { id: 'mark', label: 'MARKETING', icon: <Lightbulb size={16} /> },
              { id: 'design', label: 'DESIGN', icon: <Palette size={16} /> },
            ].map((tab) => (
              <ActionButton
                key={tab.id}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-bold border transition-all whitespace-nowrap ${
                  tab.active ? 'bg-brand-black text-white border-brand-black' : 'bg-white border-gray-200 hover:border-brand-black text-brand-black shadow-sm'
                }`}
              >
                {tab.icon} {tab.label}
              </ActionButton>
            ))}
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.15 }
              }
            }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[1, 2, 3].map((i) => (
              <motion.div 
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0 }
                }}
                className="course-card overflow-hidden group"
              >
                <div className="p-4 flex flex-col h-full">
                  <div className="overflow-hidden mb-4 neo-image-shadow bg-white">
                    <img src= "/images/course_image_1.jpg"
                      alt="Course"
                      className="w-full aspect-video object-cover hover:scale-110 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="bg-gray-100 text-[10px] font-black tracking-widest px-3 py-1 rounded-full uppercase">Computer Science</span>
                    <div className="flex flex-col items-end">
                      <span className="font-bold text-lg text-brand-black">$29.99</span>
                      <del className="text-xs text-gray-400 font-medium">$39.99</del>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] font-bold text-gray-400 mb-4 border-b border-gray-50 pb-4 uppercase tracking-tighter">
                    <span>Beginner</span> • <span>120 Hours</span> • <span className="text-brand-black">★ 4.8 (3k)</span>
                  </div>
                  <h3 className="text-xl font-bold leading-tight mb-6 hover:text-blue-700 cursor-pointer transition-colors">
                    Programming for Everybody (Getting Started with Python)
                  </h3>
                  <a href="#" className="flex items-center gap-2 font-display font-black text-sm group">
                    View Course <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="bg-brand-black py-24 px-6 md:px-12 relative overflow-hidden text-white flex items-center min-h-[800px]">
        {/* Decorative Background Diamond (Yellow Outline) - Large, centered behind grid */}
        <div className="absolute right-[15%] top-1/2 -translate-y-1/2 w-[700px] h-[700px] pointer-events-none z-0 hidden lg:block opacity-40">
         <img src="/images/shape_img_3 (1).png" alt="decorative" />
        </div>
        
        {/* Decorative Dark Diamond - Right edge */}
        <div className="absolute right-[-60px] top-1/2 -translate-y-1/2 w-30 h-48 pointer-events-none z-0 hidden xl:block shadow-2xl">
          <img src="/images/shape_img_3 (1).png" alt="decorative" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10 w-full grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-xl"
          >
            <h2 className="text-4xl md:text-6xl font-black leading-tight mb-8 tracking-tight">
              Take the Next Step Toward Your Personal and <span className="text-white">Professional Goals</span>
            </h2>
            <p className="text-lg text-gray-300 mb-12 leading-relaxed opacity-90">
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
            </p>
            <ActionButton className="bg-brand-yellow mt-12 rounded-2xl text-brand-black h-16 px-10 text-xl font-bold shadow-[0_0_20px_rgba(238,251,107,0.3)] hover:shadow-[0_0_30px_rgba(238,251,107,0.5)] transition-shadow">
              Explore Courses
            </ActionButton>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            {/* Staggered Image Grid */}
            <div className="grid grid-cols-2 gap-6 relative">
              {/* Image 1: Laptop */}
              <motion.div 
                whileHover={{ y: -10 }}
                className="mt-12 rounded-2xl overflow-hidden shadow-2xl aspect-[3/5] bg-gray-800"
              >
                <img 
                  src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=800" 
                  className="w-full h-full object-cover" 
                  alt="Laptop online course" 
                  referrerPolicy="no-referrer" 
                />
              </motion.div>

              {/* Image 2: Man waving (Pops up) */}
              <motion.div 
                whileHover={{ y: -10 }}
                className="rounded-2xl overflow-hidden shadow-2xl aspect-[3/5] bg-gray-800 -translate-y-0"
              >
                <img 
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800" 
                  className="w-full h-full object-cover" 
                  alt="Instructor waving" 
                  referrerPolicy="no-referrer" 
                />
              </motion.div>

              {/* Image 3: Woman teaching */}
              <motion.div 
                whileHover={{ y: -10 }}
                className="-mt-8 rounded-2xl overflow-hidden shadow-2xl aspect-[3/5] bg-gray-800 translate-y-25"
              >
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800" 
                  className="w-full h-full object-cover" 
                  alt="Teaching session" 
                  referrerPolicy="no-referrer" 
                />
              </motion.div>

              {/* Image 4: Hand writing */}
              <motion.div 
                whileHover={{ y: -10 }}
                className="mt-4 rounded-2xl overflow-hidden shadow-2xl aspect-[3/5] bg-gray-800 translate-y-0"
              >
                <img 
                  src="https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=800" 
                  className="w-full h-full object-cover" 
                  alt="Writing notes" 
                  referrerPolicy="no-referrer" 
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SUPPORTING STUDENT LEARNING SECTION */}
      <section className="py-20 px-4 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          {/* Left: Image with Offset */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute top-4 left-4 w-full h-full bg-brand-yellow rounded-[40px] z-0"></div>
            <div className="relative z-10 rounded-[32px] overflow-hidden shadow-2xl">
              <img src="/images/about_image_2.jpg" alt="About Collaboration" className="w-full aspect-[6/4] object-cover hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
            </div>
          </motion.div>

          {/* Right: Content */}
          <div className="lg:w-1/2">
            <motion.h2 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-black mb-7 leading-tight text-brand-black font-display"
            >
              Supporting Student <br /> Learning in Your Course
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-gray-600 mb-8 leading-relaxed max-w-xl"
            >
              Rutrum tellus pellentesque eu tincidunt. Venenatis cras sed felis eget velit aliquet sagittis id consectetur. Sit amet porttitor eget dolor morbi
            </motion.p>
            
            <motion.ul 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.1, delayChildren: 0.2 }
                }
              }}
              className="space-y-6 mb-12 list-none p-0"
            >
              {[
                "Learn in-demand skills with over 183,000 video courses",
                "Choose courses taught by real-world experts",
                "Learn at your own pace, with lifetime access on mobile and desktop"
              ].map((text, i) => (
                <motion.li 
                  key={i}
                  variants={{
                    hidden: { opacity: 0, x: 10 },
                    visible: { opacity: 1, x: 0 }
                  }}
                  className="flex items-start gap-4 group"
                >
                  <div className="mt-1 w-5 h-5 bg-brand-yellow bg-boder-black rounded-sm flex-shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300"></div>
                  <span className="text-gray-800 font-bold transition-colors">{text}</span>
                </motion.li>
              ))}
            </motion.ul>

            <Link to="/mentors">
              <ActionButton className="btn-neo btn-neo-black py-4 px-12 text-lg font-black tracking-tight rounded-xl">
                Our Mentors
              </ActionButton>
            </Link>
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

      {/* TESTIMONIALS SECTION */}
      <section className="py-24 px-4 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center mb-16">
            <span className="text-black font-display font-black text-xs tracking-widest uppercase mb-4 px-6 py-2 bg-[#FFD600] border-2 border-black rounded-xl">Testimonials</span>
            <h2 className="text-4xl md:text-7xl font-black text-black leading-tight uppercase">
              What Our Students <br /> <span className="text-[#FFD600]">Are Saying</span>
            </h2>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.1 }
              }
            }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              { name: "Sarah Jenkins", role: "UI Designer", quote: "The courses here are truly top-notch. The practical projects helped me build a portfolio that got me hired within a month!", rating: 5, img: "https://randomuser.me/api/portraits/women/32.jpg" },
              { name: "David Chen", role: "Fullstack Developer", quote: "Collab's curriculum is the most up-to-date I've found. The community and mentors are supportive and always available.", rating: 5, img: "https://randomuser.me/api/portraits/men/44.jpg" },
              { name: "Emma Wilson", role: "Marketing Specialist", quote: "I love the flexibility. I could learn at my own pace while working full-time. The certification is widely recognized too.", rating: 5, img: "https://randomuser.me/api/portraits/women/68.jpg" }
            ].map((t, i) => (
              <motion.div 
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0 }
                }}
                className="bg-white p-8 rounded-[40px] border-2 border-black hover:shadow-[#FFD600] transition-all duration-300 group relative"
              >
                <div className="absolute top-8 right-8 text-[#FFD600]/20 group-hover:text-[#ff9d00]/40 transition-colors">
                  <Quote size={48} fill="currentColor" />
                </div>
                <div className="flex gap-1 mb-6">
                  {[...Array(t.rating)].map((_, idx) => (
                    <Star key={idx} size={18} className="text-[#FFD600] fill-current" />
                  ))}
                </div>
                <p className="text-black font-black leading-relaxed mb-10 relative z-10 italic text-lg uppercase tracking-tight">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-4 border-t-2 border-black pt-8">
                  <img src={t.img} alt={t.name} className="w-16 h-16 rounded-full object-cover border-2 border-black shadow-[#FFD600]" referrerPolicy="no-referrer" />
                  <div>
                    <h4 className="font-black text-black uppercase">{t.name}</h4>
                    <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{t.role}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/mentors" element={<Mentors />} />
          <Route path="/mentor-details" element={<MentorDetails />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/events" element={<Events />} />
          <Route path="/event-details" element={<EventDetails />} />
          <Route path="/course-grid" element={<CourseGrid />} />
          <Route path="/course-list" element={<CourseList />} />
          <Route path="/course-details-v1" element={<CourseDetailsV1 />} />
          <Route path="/course-details-v2" element={<CourseDetailsV2 />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog-details" element={<BlogDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}