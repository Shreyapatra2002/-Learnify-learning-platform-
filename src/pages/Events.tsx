import { Link } from 'react-router-dom';
import { ChevronRight, Calendar, MapPin, Clock, ArrowRight, User } from 'lucide-react';
import { motion } from 'motion/react';

export default function Events() {
  const events = [
    {
      id: 1,
      title: "Engineering Management in Large Organization",
      speaker: "Wendy Chandler",
      date: "Mon, February 15, 2023 5:30 PM",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 2,
      title: "Advances in Software and Computing Technologies",
      speaker: "Roberta Lane",
      date: "Wed, March 16, 2023 7:30 PM",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 3,
      title: "Social Media Marketing World 2023",
      speaker: "Roberta Lane",
      date: "Mon, February 26, 2023 5:00 PM",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 4,
      title: "Brand Identity Design for Startups",
      speaker: "Wendy Chandler",
      date: "Fri, April 14, 2023 4:00 PM",
      image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 5,
      title: "Modern Website Architecture & UX",
      speaker: "Roberta Lane",
      date: "Thu, May 18, 2023 6:30 PM",
      image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 6,
      title: "Advanced Programming Languages 2023",
      speaker: "Wendy Chandler",
      date: "Tue, June 20, 2023 5:30 PM",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800",
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* HERO SECTION */}
      <section className="pt-32 pb-20 bg-[#fbfbfb] px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:flex-1 text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-8">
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
              <span className="text-brand-black">Events</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black font-display text-brand-black mb-8 leading-[0.95] tracking-tight">
              Our Events
            </h1>

            <p className="text-lg md:text-xl text-gray-500 font-medium leading-relaxed max-w-xl mx-auto lg:mx-0 mb-12">
              Join our upcoming workshops, webinars, and bootcamps to stay ahead in your career. 
              Learn from industry experts and network with peers.
            </p>
          </div>

          <div className="lg:flex-1 relative flex justify-center lg:justify-end">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative z-10 w-full max-w-[600px] neo-image-shadow bg-white overflow-hidden"
            >
              <img 
                src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80&w=800" 
                alt="Events" 
                className="w-full h-auto"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* EVENTS LIST */}
      <section className="py-32 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event, i) => (
              <Link to="/event-details" key={i} className="group flex flex-col h-full">
                <div className="relative bg-white border border-gray-200 rounded-xl overflow-hidden transition-all group-hover:shadow-lg flex-1 flex flex-col">
                  {/* Image Container */}
                  <div className="aspect-[16/10] overflow-hidden relative neo-image-shadow bg-white border-0 rounded-none">
                    <img 
                      src={event.image} 
                      alt={event.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-8 flex-1 flex flex-col">
                    <h3 className="text-2xl font-bold text-brand-black mb-6 leading-tight group-hover:text-brand-yellow transition-colors">
                      {event.title}
                    </h3>
                    
                    <div className="space-y-3 mt-auto">
                      <div className="flex items-center gap-3 text-gray-500 font-medium">
                        <User size={18} className="text-brand-yellow" />
                        <span>{event.speaker}</span>
                      </div>
                      <div className="flex items-center gap-3 text-gray-500 font-medium">
                        <Calendar size={18} className="text-brand-yellow" />
                        <span>{event.date}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
