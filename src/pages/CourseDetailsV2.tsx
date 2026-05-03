import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { Star, Clock, GraduationCap, Play, Paperclip, ChevronDown, ChevronRight, ChevronLeft, Check, Plus, Minus, Users, Calendar, Monitor, ArrowRight } from 'lucide-react';
import ActionButton from '../components/ActionButton';

const COMMON_LESSON_CONTENT = {
  description: "Morbi enim nunc faucibus a pellentesque sit amet porttitor eget. Nunc mattis enim ut tellus elementum sagittis vitae. Nisi lacus sed viverra tellus in hac. Amet dictum sit amet justo donec enim diam. Morbi non arcu risus quis varius quam quisque id. Mi eget mauris pharetra et ultrices neque.",
  videoImg: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800",
  hasResources: true
};

const COURSE_SECTIONS = [
  {
    id: 1,
    title: "Section 1. Programming Foundations with JavaScript, HTML and CSS",
    lessons: [
      { id: 1, title: "Lesson 1. Course Overview", isOpen: true, ...COMMON_LESSON_CONTENT },
      { id: 2, title: "Lesson 2. Using CodePen. Formatting Text and Nesting Tags", isOpen: false, ...COMMON_LESSON_CONTENT },
      { id: 3, title: "Lesson 3. Adding Images and Links. Images and Storage", isOpen: false, ...COMMON_LESSON_CONTENT },
      { id: 4, title: "Lesson 4. CSS Basics. Colors and Names in CSS", isOpen: false, ...COMMON_LESSON_CONTENT }
    ]
  },
  {
    id: 2,
    title: "Section 2. Algorithms and Programming Concepts",
    lessons: [
      { id: 5, title: "Lesson 1. Developing an Algorithm", isOpen: false, ...COMMON_LESSON_CONTENT },
      { id: 6, title: "Lesson 2. A Step Approach to Solving Programming Problems", isOpen: false, ...COMMON_LESSON_CONTENT },
      { id: 7, title: "Lesson 3. Thinking Critically about Your Program", isOpen: false, ...COMMON_LESSON_CONTENT }
    ]
  },
  {
    id: 3,
    title: "Section 3. MiniProject: Image Filters on the Web",
    lessons: [
      { id: 8, title: "Lesson 1. Developing an Algorithm", isOpen: false, ...COMMON_LESSON_CONTENT },
      { id: 9, title: "Lesson 2. A Step Approach to Solving Programming Problems", isOpen: false, ...COMMON_LESSON_CONTENT },
      { id: 10, title: "Lesson 3. Thinking Critically about Your Program", isOpen: false, ...COMMON_LESSON_CONTENT }
    ]
  }
];

const FEEDBACK = [
  {
    name: "Carolyn Wallace",
    date: "January 27, 2023",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
    text: "Platea dictumst vestibulum rhoncus est pellentesque elit ullamcorper dignissim cras. Vitae ultricies leo integer malesuada nunc vel. Nibh cras pulvinar mattis nunc sed. Convallis a cras semper auctor neque vitae tempus. Mattis molestie a iaculis at erat pellentesque adipiscing."
  },
  {
    name: "Ray Cooper",
    date: "January 27, 2023",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
    text: "Platea dictumst vestibulum rhoncus est pellentesque elit ullamcorper dignissim cras. Vitae ultricies leo integer malesuada nunc vel. Nibh cras pulvinar mattis nunc sed. Convallis a cras semper auctor neque vitae tempus. Mattis molestie a iaculis at erat pellentesque adipiscing."
  },
  {
    name: "Marrion Willsoriam",
    date: "January 27, 2023",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    text: "Platea dictumst vestibulum rhoncus est pellentesque elit ullamcorper dignissim cras. Vitae ultricies leo integer malesuada nunc vel. Nibh cras pulvinar mattis nunc sed. Convallis a cras semper auctor neque vitae tempus. Mattis molestie a iaculis at erat pellentesque adipiscing."
  }
];

const BENEFITS = [
  {
    title: "Allocate the time for study",
    text: "Etiam sit amet nisl purus in mollis nunc sed. Viverra nibh cras pulvinar mattis nunc sed blandit libero volutpat",
    icon: "📖"
  },
  {
    title: "Alternative learning formats",
    text: "Posuere ac ut consequat semper viverra nam libero justo. Semper feugiat nibh sed pulvinar proin gravida hendrerit",
    icon: "🔗"
  },
  {
    title: "Mentors with over 5 years of experience",
    text: "Nunc sed velit dignissim sodales ut eu sem. Id faucibus nisl tincidunt eget. Nunc non blandit massa enim",
    icon: "💬"
  },
  {
    title: "Follow the Training Program",
    text: "Tincidunt vitae semper quis lectus nulla at. Eget lorem dolor sed viverra ipsum nunc. Tellus at urna condimentum",
    icon: "🎓"
  }
];

const OTHER_COURSES = [
  {
    id: 1,
    title: "Foundations of User Experience (UX) Design",
    price: "$12.99",
    img: "https://images.unsplash.com/photo-1586717791821-3f44a563de4c?auto=format&fit=crop&q=80&w=300"
  },
  {
    id: 2,
    title: "Management Principles and Practices",
    price: "$19.99",
    oldPrice: "$23.99",
    img: "https://images.unsplash.com/photo-1454165833767-1330084bc6f8?auto=format&fit=crop&q=80&w=300"
  },
  {
    id: 3,
    title: "Programming for Everybody (Getting Started Python)",
    price: "$12.99",
    img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=300"
  }
];

function LessonAccordion({ lesson, isCompleted, onToggleComplete }: { lesson: any; isCompleted: boolean; onToggleComplete: () => void }) {
  const [isOpen, setIsOpen] = useState(lesson.isOpen);

  return (
    <div className="border border-gray-100 rounded-3xl overflow-hidden mb-4 last:mb-0 shadow-sm">
      <div className="flex items-center bg-white hover:bg-gray-50 transition-colors">
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onToggleComplete();
          }}
          className="p-6 pr-2"
        >
          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${isCompleted ? 'bg-[#faff00] border-[#faff00]' : 'border-gray-200 bg-transparent'}`}>
            {isCompleted && <Check size={12} className="text-brand-black" strokeWidth={5} />}
          </div>
        </button>
        
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="flex-1 flex items-center justify-between p-6 pl-4 text-left"
        >
          <span className="text-xl md:text-2xl font-black font-display text-brand-black leading-tight">{lesson.title}</span>
          <div className="ml-4 flex-shrink-0">
            {isOpen ? <Minus size={20} className="text-brand-black" /> : <Plus size={20} className="text-brand-black" />}
          </div>
        </button>
      </div>

      <AnimatePresence>
        {isOpen && lesson.description && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-white"
          >
            <div className="px-16 pb-8">
              <p className="text-gray-600 font-medium leading-relaxed mb-8">
                {lesson.description}
              </p>
              
              {lesson.videoImg && (
                <div className="relative group cursor-pointer mb-8 max-w-2xl">
                  <div className="aspect-video neo-image-shadow bg-white overflow-hidden border-0 rounded-none">
                    <img 
                      src={lesson.videoImg} 
                      alt="Lesson content"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors"></div>
                  </div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                      <Play size={24} className="text-brand-black ml-1" fill="currentColor" />
                    </div>
                  </div>
                </div>
              )}

              {lesson.hasResources && (
                <button className="inline-flex items-center gap-2 px-6 py-3 border-2 border-brand-black rounded-xl font-black uppercase tracking-wider text-sm hover:bg-brand-black hover:text-white transition-all shadow-sm">
                  <Paperclip size={18} />
                  Resources
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function CourseDetailsV2() {
  const [completedLessons, setCompletedLessons] = useState<Set<number>>(new Set());

  const toggleLessonComplete = (id: number) => {
    setCompletedLessons(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* HEADER / BREADCRUMBS SECTION */}
      <section className="pt-32 pb-24 bg-[#fbfbfb] px-4 md:px-8 border-b border-gray-100">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 relative">
          <div className="lg:flex-1">
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-8">
              <Link to="/" className="hover:text-brand-black transition-colors">Home</Link>
              <div className="flex gap-1.5 items-center">
                <ChevronRight size={10} strokeWidth={4} />
                <ChevronRight size={10} strokeWidth={4} className="-ml-2" />
              </div>
              <Link to="/course-grid" className="hover:text-brand-black transition-colors">Course</Link>
              <div className="flex gap-1.5 items-center">
                <ChevronRight size={10} strokeWidth={4} />
                <ChevronRight size={10} strokeWidth={4} className="-ml-2" />
              </div>
              <span className="text-brand-black">Course Details V.2</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black font-display text-brand-black mb-12 leading-[0.95] tracking-tight">
              Java Programming and <br /> Software Engineering
            </h1>

            <div className="space-y-8 max-w-2xl">
              {[
                "Fermentum iaculis eu non diam phasellus vestibulum. Porta non pulvinar neque laoreet suspendisse. Justo nec ultrices dui sapien proin sed libero",
                "At consectetur lorem donec massa sapien. Pulvinar sapien et ligula ullamcorper malesuada proin"
              ].map((text, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <Check size={18} className="text-[#faff00] mt-1 flex-shrink-0" strokeWidth={5} />
                  <p className="text-gray-500 font-medium leading-relaxed text-lg">{text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT SIDEBAR CARD */}
          <div className="lg:w-[440px] relative z-20">
            <div className="course-card p-8 group h-full">
              <div className="aspect-[1.3/1] neo-image-shadow bg-white overflow-hidden mb-8 border-0">
                <img 
                  src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800" 
                  alt="Course video" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="flex items-center gap-2 text-sm font-bold text-gray-500 mb-6">
                <Star size={18} className="text-[#faff00]" fill="currentColor" />
                3.5 (3k reviews)
              </div>

              <div className="text-6xl font-black text-brand-black mb-10">FREE</div>

              <button className="w-full h-20 bg-[#1a1914] text-white rounded-2xl font-black uppercase tracking-[0.1em] hover:bg-brand-yellow hover:text-brand-black transition-all duration-300 shadow-xl mb-12 text-lg">
                Get Course
              </button>

              <div className="space-y-2">
                {[
                  { label: "Created", val: "Wendy Chandler", icon: Users },
                  { label: "Level", val: "Beginner", icon: GraduationCap },
                  { label: "Duration", val: "120 Hours", icon: Clock },
                  { label: "Lessons", val: "3 Video", icon: Monitor },
                  { label: "Webinar", val: "4 Hours", icon: Calendar }
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between py-5 border-b border-gray-100 last:border-0 group cursor-default">
                    <div className="flex items-center gap-4 text-sm font-bold text-brand-black">
                      <item.icon size={18} className="text-[#faff00] group-hover:scale-125 transition-transform duration-300" />
                      {item.label}
                    </div>
                    <span className="text-sm font-black text-brand-black">{item.val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT SECTION */}
      <section className="py-32 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20">
          <div className="lg:flex-1">
            <h2 className="text-4xl md:text-6xl font-black font-display text-brand-black mb-20 tracking-tight">
              Course Content
            </h2>

            {COURSE_SECTIONS.map((section) => (
              <div key={section.id} className="mb-12 last:mb-0">
                <h3 className="text-2xl font-black font-display text-brand-black mb-8 leading-tight">
                  {section.title}
                </h3>
                <div className="space-y-4">
                  {section.lessons.map((lesson) => (
                    <div key={lesson.id}>
                      <LessonAccordion 
                        lesson={lesson} 
                        isCompleted={completedLessons.has(lesson.id)}
                        onToggleComplete={() => toggleLessonComplete(lesson.id)}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* SIDEBARS */}
          <div className="lg:w-[420px] space-y-16">
            {/* Get More Benefits Sidebar */}
            <div className="course-card p-10 flex flex-col items-center text-center group">
              <h3 className="text-3xl font-black font-display text-brand-black mb-10 leading-tight">
                Get More Benefits with Our Plans
              </h3>
              <div className="w-full space-y-4">
                <ActionButton animateEntrance={false} className="w-full h-16 border border-gray-100 rounded-2xl font-black uppercase tracking-wider hover:bg-brand-black hover:text-white transition-all shadow-md">
                  Our Plans
                </ActionButton>
                <ActionButton animateEntrance={false} className="w-full h-16 bg-brand-black text-white rounded-2xl font-black uppercase tracking-wider hover:bg-brand-yellow hover:text-brand-black transition-all shadow-xl">
                  See Whole Course
                </ActionButton>
              </div>
            </div>

            {/* Other Courses Sidebar */}
            <div>
              <h3 className="text-3xl font-black font-display text-brand-black mb-8">
                Other Courses
              </h3>
              <div className="space-y-8">
                {OTHER_COURSES.map((course) => (
                  <div key={course.id} className="flex gap-6 group cursor-pointer">
                    <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0">
                      <img 
                        src={course.img} 
                        alt={course.title} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <h4 className="text-lg font-black font-display text-brand-black mb-2 leading-tight group-hover:text-brand-yellow transition-colors">
                        {course.title}
                      </h4>
                      <div className="flex items-center gap-3">
                        <span className="text-xl font-black text-brand-black">{course.price}</span>
                        {course.oldPrice && <span className="text-sm font-bold text-gray-300 line-through">{course.oldPrice}</span>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEEDBACK SECTION */}
      <section className="py-24 px-4 md:px-8 bg-[#fbfbfb]">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20">
          <div className="lg:flex-1">
            <h2 className="text-4xl font-black font-display text-brand-black mb-16">
              Student Feedback
            </h2>

            <div className="space-y-8">
              {FEEDBACK.map((fb, i) => (
                <div key={i} className="course-card p-10 group relative">
                  <div className="flex items-start justify-between mb-8">
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 rounded-2xl overflow-hidden">
                        <img src={fb.image} alt={fb.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div>
                        <h4 className="text-xl font-black font-display text-brand-black">{fb.name}</h4>
                        <p className="text-sm font-bold text-gray-400">{fb.date}</p>
                      </div>
                    </div>
                    <button className="flex items-center gap-2 text-sm font-black uppercase tracking-wider text-brand-black hover:text-brand-yellow transition-colors group/reply">
                      <ArrowRight size={16} className="-rotate-180 transition-transform group-hover/reply:-translate-x-1" />
                      Reply
                    </button>
                  </div>
                  <p className="text-gray-600 font-medium leading-relaxed">
                    {fb.text}
                  </p>
                </div>
              ))}
            </div>

            {/* LEAVE A REPLY FORM */}
            <div className="mt-24">
              <h2 className="text-4xl font-black font-display text-brand-black mb-16">
                Leave a Reply
              </h2>
              
              <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-4">Message</label>
                  <textarea 
                    placeholder="Message" 
                    className="w-full h-64 bg-gray-50 border-2 border-transparent rounded-[32px] p-8 text-brand-black font-medium focus:bg-white focus:border-brand-black transition-all outline-none resize-none"
                  ></textarea>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-4">Name</label>
                    <input 
                      type="text" 
                      placeholder="Your Name" 
                      className="w-full h-20 bg-gray-50 border-2 border-transparent rounded-2xl px-8 text-brand-black font-medium focus:bg-white focus:border-brand-black transition-all outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-4">Email</label>
                    <input 
                      type="email" 
                      placeholder="Your Email" 
                      className="w-full h-20 bg-gray-50 border-2 border-transparent rounded-2xl px-8 text-brand-black font-medium focus:bg-white focus:border-brand-black transition-all outline-none"
                    />
                  </div>
                </div>

                <label className="flex items-center gap-4 cursor-pointer group w-fit">
                  <div className="relative">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-6 h-6 border-2 border-gray-200 rounded-lg peer-checked:bg-brand-black peer-checked:border-brand-black transition-all"></div>
                    <Check size={14} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white scale-0 peer-checked:scale-100 transition-transform" strokeWidth={4} />
                  </div>
                  <span className="text-sm font-bold text-gray-500 group-hover:text-brand-black transition-colors">
                    Save my name, email, and website in this browser for the next time I comment.
                  </span>
                </label>

                <button className="h-20 px-16 bg-brand-black text-white rounded-2xl font-black uppercase tracking-[0.15em] hover:bg-brand-yellow hover:text-brand-black transition-all shadow-xl">
                  Submit Comment
                </button>
              </form>
            </div>
          </div>

          <div className="lg:w-[420px] hidden lg:block">
            {/* Right side alignment point from image removed */}
            <div className="sticky top-10">
            </div>
          </div>
        </div>
      </section>

      {/* FLEXIBILITY SECTION */}
      <section className="py-32 px-4 md:px-8 bg-white border-t border-gray-100 overflow-hidden relative">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black font-display text-brand-black mb-20 text-center leading-tight">
            Flexibility in Planning and Teaching
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {BENEFITS.map((b, i) => (
              <div key={i} className="course-card p-8 flex flex-col group">
                <div className="w-16 h-16 bg-brand-black rounded-2xl flex items-center justify-center text-3xl mb-8 group-hover:bg-brand-yellow transition-colors duration-500 shadow-lg">
                  <span className="grayscale-0 group-hover:scale-110 transition-transform">{b.icon}</span>
                </div>
                <h4 className="text-2xl font-black font-display text-brand-black mb-6 leading-tight group-hover:text-brand-yellow transition-colors">
                  {b.title}
                </h4>
                <p className="text-gray-500 font-medium leading-relaxed">
                  {b.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
