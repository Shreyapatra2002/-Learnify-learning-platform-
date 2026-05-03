import { Link } from 'react-router-dom';
import { ChevronRight, Calendar, User, Clock, Check, BarChart, Video, Users, Share2, BookOpen, Network, MessageCircle, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import ActionButton from '../components/ActionButton';

export default function EventDetails() {
  const checkItems = [
    "Fermentum iaculis eu non diam phasellus vestibulum. Porta non pulvinar neque laoreet suspendisse. Justo nec ultrices dui sapien proin sed libero",
    "At consectetur lorem donec massa sapien. Pulvinar sapien et ligula ullamcorper malesuada proin"
  ];

  const learnItems = [
    "Sagittis id consectetur purus",
    "Sapien pellentesque habitant",
    "Vulputate sapien nec sagittis",
    "Sed id semper risus in hendrerit",
    "Placerat duis ultricies",
    "Phasellus vestibulum lorem",
    "Ultrices tincidunt arcu sodales",
    "Non nisi est sit amet"
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* HERO SECTION */}
      <section className="pt-32 pb-20 bg-[#fbfbfb] px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
          <div className="lg:w-2/3">
            {/* Breadcrumbs */}
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-12">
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
              <span className="text-brand-black uppercase">Event Details</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black font-display text-brand-black mb-12 leading-[0.95] tracking-tight">
              Economics, <br /> Business <br /> Management
            </h1>

            <div className="space-y-6 max-w-2xl">
              {checkItems.map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="mt-1 flex-shrink-0">
                    <Check size={20} className="text-brand-yellow font-black" strokeWidth={4} />
                  </div>
                  <p className="text-lg font-medium text-gray-600 leading-relaxed">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT CARD */}
          <div className="lg:w-1/3 relative">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="course-card p-8 z-20 relative"
            >
              <div className="aspect-video neo-image-shadow bg-white overflow-hidden mb-8 border-0">
                <img 
                  src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800" 
                  alt="Course Banner" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="mb-8">
                <span className="text-4xl font-black font-display text-brand-black">FREE</span>
              </div>

              <ActionButton className="w-full h-16 bg-[#1a1914] text-white rounded-xl font-black uppercase tracking-widest hover:bg-brand-yellow hover:text-brand-black transition-all mb-10">
                Get Course
              </ActionButton>

              <div className="space-y-6">
                {[
                  { icon: User, label: "Created", value: "Wendy Chandler" },
                  { icon: BarChart, label: "Level", value: "Beginner" },
                  { icon: Clock, label: "Duration", value: "120 Hours" },
                  { icon: Video, label: "Lessons", value: "3 Video" },
                  { icon: Users, label: "Webinar", value: "4 Hours" }
                ].map((info, i) => (
                  <div key={i} className="flex items-center justify-between pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                    <div className="flex items-center gap-3">
                      <info.icon size={20} className="text-brand-yellow" />
                      <span className="text-sm font-black text-brand-black">{info.label}</span>
                    </div>
                    <span className="text-sm font-bold text-gray-600">{info.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* DESCRIPTION SECTION */}
      <section className="py-32 px-4 md:px-8 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20">
          <div className="lg:w-2/3">
            <h2 className="text-4xl font-black font-display text-brand-black mb-10">Event Description</h2>
            <p className="text-lg md:text-xl text-gray-500 font-medium leading-relaxed mb-12">
              Sagittis id consectetur purus ut faucibus pulvinar elementum integer. Sapien pellentesque habitant
              morbi tristique senectus et netus. Gravida in fermentum et sollicitudin ac orci phasellus egestas.
              Vulputate sapien nec sagittis aliquam malesuada bibendum arcu vitae. Massa sed elementum
              tempus egestas sed. Sed id semper risus in hendrerit gravida rutrum quisque
            </p>

            {/* Triple Image Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
              <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=400" alt="Work 1" className="w-full h-48 object-cover neo-image-shadow bg-white border-0" referrerPolicy="no-referrer" />
              <img src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=400" alt="Work 2" className="w-full h-48 object-cover neo-image-shadow bg-white border-0" referrerPolicy="no-referrer" />
              <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=400" alt="Work 3" className="w-full h-48 object-cover neo-image-shadow bg-white border-0" referrerPolicy="no-referrer" />
            </div>

            <h3 className="text-4xl font-black font-display text-brand-black mb-10">What you'll learn</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 mb-32">
              {learnItems.map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-6 h-6 bg-brand-yellow rounded flex items-center justify-center border border-gray-100 shadow-sm">
                    <ChevronRight size={14} strokeWidth={4} />
                  </div>
                  <span className="text-lg font-bold text-gray-700">{item}</span>
                </div>
              ))}
            </div>

            {/* OUR SPEAKERS SECTION */}
            <div className="mb-32">
              <h2 className="text-4xl font-black font-display text-brand-black mb-8">Our Speakers</h2>
              <p className="text-lg font-medium text-gray-500 leading-relaxed mb-12 max-w-3xl">
                Lectus vestibulum mattis ullamcorper velit sed ullamcorper morbi. Nisl pretium fusce id velit. 
                Tellus orci ac auctor augue mauris. Sed id semper risus in. Nam aliquam sem et tortor. 
                Habitant morbi tristique senectus et netus et malesuada
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  { name: "Carolyn Jackson", role: "Fullstack developer", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=300" },
                  { name: "William Morgan", role: "Python Mentor", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300" },
                  { name: "Christine Nelson", role: "AQ/Mentor", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300" }
                ].map((speaker, i) => (
                  <div key={i} className="course-card p-6 flex flex-col items-center text-center group">
                    <div className="w-full aspect-square neo-image-shadow bg-white overflow-hidden mb-6 border-0">
                      <img src={speaker.img} alt={speaker.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                    </div>
                    <h4 className="text-2xl font-black text-brand-black mb-2">{speaker.name}</h4>
                    <p className="text-gray-400 font-bold text-sm uppercase tracking-widest">{speaker.role}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* STUDENT FEEDBACK SECTION */}
            <div className="mb-32">
              <h2 className="text-4xl font-black font-display text-brand-black mb-12">Student Feedback</h2>
              <div className="space-y-8">
                {[
                  { name: "Carolyn Wallace", date: "January 27, 2023", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100" },
                  { name: "Ray Cooper", date: "January 27, 2023", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100" },
                  { name: "Marrion Willsoriam", date: "January 27, 2023", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100" }
                ].map((reviewer, i) => (
                  <div key={i} className="bg-[#fbfbfb] p-10 rounded-[2.5rem]">
                    <div className="flex items-center justify-between mb-8">
                      <div className="flex items-center gap-5">
                        <div className="w-16 h-16 neo-image-shadow bg-white overflow-hidden border-0">
                          <img src={reviewer.img} alt={reviewer.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h5 className="text-xl font-black text-brand-black mb-1">{reviewer.name}</h5>
                          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">{reviewer.date}</p>
                        </div>
                      </div>
                      <ActionButton className="flex items-center gap-2 text-brand-black font-black uppercase text-sm tracking-widest hover:text-brand-yellow transition-colors">
                        <BarChart className="rotate-90" size={16} /> {/* Using BarChart as a placeholder for a reply icon if needed, but the screenshot shows a standard reply arrow */}
                        <Share2 size={16} className="rotate-180" /> 
                        Reply
                      </ActionButton>
                    </div>
                    <p className="text-lg font-medium text-gray-500 leading-relaxed">
                      Platea dictumst vestibulum rhoncus est pellentesque elit ullamcorper dignissim cras. Vitae
                      ultricies leo integer malesuada nunc vel. Nibh cras pulvinar mattis nunc sed. Convallis a cras
                      semper auctor neque vitae tempus. Mattis molestie a iaculis at erat pellentesque adipiscing.
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* LEAVE A REPLY SECTION */}
            <div className="mb-20">
              <h2 className="text-4xl font-black font-display text-brand-black mb-10">Leave a Reply</h2>
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-brand-black mb-4">Message</label>
                  <textarea 
                    placeholder="Message"
                    className="w-full h-48 px-10 py-8 bg-[#fbfbfb] border-2 border-transparent rounded-[2rem] outline-none focus:border-brand-black transition-all font-bold text-brand-black placeholder:text-gray-400"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-brand-black mb-4">Name</label>
                    <input 
                      type="text"
                      placeholder="Your Name"
                      className="w-full h-20 px-10 bg-[#fbfbfb] border-2 border-transparent rounded-2xl outline-none focus:border-brand-black transition-all font-bold text-brand-black placeholder:text-gray-400"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-brand-black mb-4">Email</label>
                    <input 
                      type="email"
                      placeholder="Your Email"
                      className="w-full h-20 px-10 bg-[#fbfbfb] border-2 border-transparent rounded-2xl outline-none focus:border-brand-black transition-all font-bold text-brand-black placeholder:text-gray-400"
                    />
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="mt-1 w-6 h-6 flex-shrink-0 bg-brand-yellow rounded border-2 border-brand-black flex items-center justify-center cursor-pointer">
                    <Check size={14} strokeWidth={4} />
                  </div>
                  <p className="text-lg font-bold text-gray-500">
                    Save my name, email, and website in this browser for the next time I comment.
                  </p>
                </div>

                <ActionButton className="h-20 px-12 bg-[#1a1914] text-white rounded-2xl font-black uppercase tracking-widest hover:bg-brand-yellow hover:text-brand-black transition-all shadow-xl">
                  Submit Comment
                </ActionButton>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FLEXIBILITY SECTION */}
      <section className="py-32 px-4 md:px-8 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-black font-display text-brand-black mb-24 text-center">
            Flexibility in Planning and Teaching
          </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {[
              {
                title: "Allocate the time for study",
                desc: "Etiam sit amet nisl purus in mollis nunc sed. Viverra nibh cras pulvinar mattis nunc sed blandit libero volutpat",
                icon: BookOpen
              },
              {
                title: "Alternative learning formats",
                desc: "Posuere ac ut consequat semper viverra nam libero justo. Semper feugiat nibh sed pulvinar proin gravida hendrerit",
                icon: Network
              },
              {
                title: "Mentors with over 5 years of experience",
                desc: "Nunc sed velit dignissim sodales ut eu sem. Id faucibus nisl tincidunt eget. Nunc non blandit massa enim",
                icon: MessageCircle
              },
              {
                title: "Follow the Training Program",
                desc: "Tincidunt vitae semper quis lectus nulla at. Eget lorem dolor sed viverra ipsum nunc. Tellus at urna condimentum",
                icon: GraduationCap
              }
            ].map((feature, i) => (
              <div key={i} className="course-card p-8 flex flex-col group">
                <div className="flex items-center gap-6 mb-8 underline-offset-4 decoration-brand-yellow">
                  <div className="w-16 h-16 bg-brand-black rounded-2xl flex items-center justify-center shrink-0 shadow-xl group-hover:bg-brand-yellow transition-colors">
                    <feature.icon size={28} className="text-brand-yellow group-hover:text-brand-black transition-colors" strokeWidth={2.5} />
                  </div>
                  <h4 className="text-2xl font-black text-brand-black leading-tight group-hover:text-brand-yellow transition-colors">
                    {feature.title}
                  </h4>
                </div>
                <p className="text-lg font-medium text-gray-500 leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

