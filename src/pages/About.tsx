import { Link } from 'react-router-dom';
import { ChevronRight, Search, Check, BookOpen, GitBranch, MessageCircle, GraduationCap, Quote, Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import Counter from '../components/Counter';
import ActionButton from '../components/ActionButton';

export default function About() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqItems = [
    {
      question: "What do Collab courses include?",
      answer: "Dictum non consectetur a erat. Odio morbi quis commodo odio aenean. Blandit libero volutpat sed cras ornare arcu. Tempus urna et pharetra pharetra. Enim ut sem viverra aliquet. Nisl vel pretium lectus quam id. Augue eget arcu dictum varius duis at consectetur. Egestas dui id ornare arcu. Nec ullamcorper sit amet risus nullam eget felis eget nunc."
    },
    {
      question: "Do I have to start my course at a certain time?",
      answer: "No, our courses are self-paced. You can start whenever you want and learn at your own speed with lifetime access."
    },
    {
      question: "How do I take a Collab course?",
      answer: "Once you enroll in a course, you can access it through your dashboard on any device including mobile and desktop."
    },
    {
      question: "Do I receive anything after I complete a course?",
      answer: "Yes! Upon successful completion of a course, you will receive a verified certificate of completion to showcase your achievement."
    },
    {
      question: "Where can I go for help?",
      answer: "We have a dedicated support team and community forums where you can ask questions and interact with other students and instructors."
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
              <span className="text-brand-black">About Us</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-black font-display text-brand-black mb-8 leading-[0.95] tracking-tight">
              About Collab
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
              className="relative z-10 w-full max-w-[600px]"
            >
              <div className="neo-image-shadow overflow-hidden bg-white">
                <img 
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800" 
                  alt="Collaborative learning platform illustration placeholder" 
                  className="w-full h-auto object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Overlay elements to simulate the stylized illustration in the prompt */}
              <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-brand-yellow rounded-full -z-10 blur-3xl opacity-30"></div>
            </motion.div>
          </div>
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


      {/* WHAT TO EXPECT SECTION */}
      <section className="py-32 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-20">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-black font-display text-brand-black mb-0 leading-[1.1]">
                What to Expect from a <br /> Collab Course
              </h2>
            </div>
            <div className="max-w-md lg:text-right">
              <p className="text-gray-500 font-medium text-lg leading-relaxed">
                Lobortis mattis aliquam faucibus purus in. Ultricies integer quis auctor elit sed
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: BookOpen,
                title: "Allocate the time for study",
                desc: "Etiam sit amet nisl purus in mollis nunc sed. Viverra nibh cras pulvinar mattis nunc sed blandit libero volutpat"
              },
              {
                icon: GitBranch,
                title: "Alternative learning formats",
                desc: "Posuere ac ut consequat semper viverra nam libero justo. Semper feugiat nibh sed pulvinar proin gravida hendrerit"
              },
              {
                icon: MessageCircle,
                title: "Mentors with over 5 years of experience",
                desc: "Nunc sed velit dignissim sodales ut eu sem. Id faucibus nisl tincidunt eget. Nunc non blandit massa enim"
              },
              {
                icon: GraduationCap,
                title: "Follow the Training Program",
                desc: "Tincidunt vitae semper quis lectus nulla at. Eget lorem dolor sed viverra ipsum nunc. Tellus at urna condimentum"
              }
            ].map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="course-card p-10 group"
              >
                <div className="w-16 h-16 bg-brand-black rounded-2xl flex items-center justify-center mb-8 relative group-hover:bg-brand-yellow transition-colors shadow-lg">
                  <item.icon size={28} className="text-brand-yellow group-hover:text-brand-black transition-colors" />
                </div>
                <h3 className="text-2xl font-black font-display text-brand-black mb-6 leading-tight group-hover:text-brand-yellow transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-500 font-medium leading-relaxed group-hover:text-gray-700 transition-colors">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="bg-brand-yellow py-32 px-4 md:px-8">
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
                <p className="text-xl font-bold text-brand-black/70 max-w-[240px] leading-snug">
                  {stat.label}
                </p>
                <div className="mt-8 h-px bg-brand-black/20 w-full"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    

   

      {/* TESTIMONIAL SECTION */}
      <section className="py-32 px-4 md:px-8 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">
          <div className="lg:flex-1">
            <Quote size={50} className="text-brand-yellow mb-10 transform -scale-x-100 opacity-80" fill="currentColor" />
            
            <h2 className="text-1xl md:text-2xl font-black font-display text-brand-black mb-10 leading-[1.2] tracking-tight">
              Et netus et malesuada fames ac turpis egestas sed. Nec feugiat nisl pretium fusce id velit ut. Lobortis mattis aliquam faucibus purus in. Ultricies integer quis auctor elit sed. Lobortis scelerisque fermentum dui faucibus in ornare quam. In mollis nunc sed semper
            </h2>
            
            <p className="text-gray-500 font-medium text-lg leading-relaxed mb-12">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Et netus et malesuada fames ac turpis egestas
            </p>

            <div className="flex items-center gap-6">
              <div className="w-16 h-16 neo-image-shadow overflow-hidden bg-white shrink-0 border-b-4 border-r-4 border-yellow-400">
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

          <div className="lg:flex-1 relative group">
            {/* The yellow subtle background box */}
            <div className="absolute inset-0 bg-[#faff00]/20 rounded-3xl blur-3xl -z-10 group-hover:scale-110 transition-transform duration-500"></div>
            
            <div className="neo-image-shadow overflow-hidden bg-white h-full border-b-5 border-r-5 border-yellow-400">
              <img 
                src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=500" 
                alt="Smiling man with laptop" 
                className="w-full h-full object-cover aspect-square group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>
        {/* COME TEACH WITH US SECTION */}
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
            <h2 className="text-3xl md:text-5xl font-black font-display text-brand-black mb-8 leading-[1.05] tracking-tight">
              Come Teach with Us and Become an Instructor Today
            </h2>
            
            <p className="text-lg md:text-xl text-gray-500 font-medium leading-relaxed mb-12 max-w-xl">
              Augue ut lectus arcu bibendum at varius vel. Ullamcorper eget nulla facilisi etiam dignissim. Habitasse platea dictumst quisque sagittis. Quis lectus nulla at volutpat diam ut venenatis
            </p>

            <ActionButton className="btn-neo btn-neo-black py-5 px-12 text-xl font-black rounded-2xl group">
              Get Started
            </ActionButton>
          </div>
        </div>
      </section>

         {/* ONLINE EVENTS SECTION */}
      <section className="py-32 px-4 md:px-8 bg-[#1a1914] relative overflow-hidden">
        {/* Background Decorative Diagonals */}
        <div className="absolute top-0 right-0 w-1/3 h-full overflow-hidden opacity-10 pointer-events-none">
          <div className="absolute top-0 right-10 w-px h-full bg-brand-yellow rotate-45 transform-gpu origin-top"></div>
          <div className="absolute top-0 right-40 w-px h-full bg-brand-yellow rotate-45 transform-gpu origin-top"></div>
          <div className="absolute top-0 right-80 w-px h-full bg-white rotate-45 transform-gpu origin-top"></div>
        </div>

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20 relative z-10">
          {/* Left: Content */}
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-5xl font-black font-display text-white mb-8 leading-[1.05] tracking-tight">
              Online Events are Amazing Opportunities to Have Fun and Learn
            </h2>
            
            <p className="text-lg md:text-xl text-gray-400 font-medium leading-relaxed mb-12 max-w-xl">
              Rhoncus dolor purus non enim praesent elementum facilisis. Nec tincidunt praesent semper feugiat nibh sed pulvinar. Faucibus interdum posuere lorem ipsum dolor sit amet consectetur adipiscing. Iaculis eu non diam phasellus vestibulum lorem sed risus.
            </p>

            <ActionButton className="h-16 px-12 bg-brand-yellow text-brand-black rounded-xl font-black uppercase tracking-widest hover:brightness-110 shadow-xl">
              All Events
            </ActionButton>
          </div>

          {/* Right: Events Card */}
          <div className="lg:w-1/2 w-full lg:max-w-xl relative">
            {/* The offset background */}
            <div className="absolute top-4 left-4 w-full h-full bg-brand-yellow rounded-3xl -z-10"></div>
            
            <div className="bg-white rounded-[2rem] p-10 md:p-14 shadow-2xl border border-gray-100">
              <h3 className="text-3xl font-black font-display text-brand-black mb-10">Most Popular Events</h3>
              
              <div className="space-y-10">
                {[1, 2, 3, 4].map((item) => (
                  <div key={item} className="flex items-start gap-8 group cursor-pointer border-b border-gray-100 pb-8 last:border-0 last:pb-0">
                    <div className="shrink-0 text-center">
                      <div className="text-3xl font-black text-brand-black mb-1">12</div>
                      <div className="text-[10px] font-black uppercase tracking-widest text-gray-400">February</div>
                      <div className="text-xs font-bold text-brand-black mt-2">03:50 PM</div>
                    </div>
                    <div>
                      <h4 className="text-xl font-black text-brand-black mb-2 group-hover:text-brand-yellow transition-colors leading-tight">
                        Digital Transformation Conference
                      </h4>
                      <div className="text-sm font-bold text-gray-400">
                        Prepare for: <span className="text-gray-800">Lora Hill</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>


      

      {/* FAQ SECTION */}
      <section className="py-32 px-4 md:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black font-display text-brand-black mb-20 text-center leading-tight">
            Popular Questions to Ask Before <br /> Choosing a Course
          </h2>

          <div className="space-y-4">
            {faqItems.map((item, index) => (
              <div key={index} className="border-b border-gray-100 last:border-0">
                <button 
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full py-8 flex items-center justify-between text-left group"
                >
                  <span className={`text-2xl md:text-3xl font-black font-display transition-colors ${openFaq === index ? 'text-brand-black' : 'text-brand-black/80 group-hover:text-brand-black'}`}>
                    {item.question}
                  </span>
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${openFaq === index ? 'bg-brand-black text-brand-yellow' : 'bg-gray-50 text-brand-black group-hover:bg-brand-yellow'}`}>
                    {openFaq === index ? <Minus size={24} /> : <Plus size={24} />}
                  </div>
                </button>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="pb-8 text-lg font-medium text-gray-500 leading-relaxed max-w-3xl">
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

