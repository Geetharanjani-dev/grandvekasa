import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle, Star, X } from "lucide-react";

export function About() {
  const [showStory, setShowStory] = useState(false);

  return (
    <section id="about" className="py-20 md:py-32 bg-stone-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image Grid */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1758448500688-3ababa93fd67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHJlY2VwdGlvbiUyMGxvYmJ5JTIwbHV4dXJ5JTIwbW9kZXJufGVufDF8fHx8MTc3MDc4MzYxN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                alt="Hotel Lobby" 
                className="w-full h-[500px] object-cover"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-amber-100 rounded-full z-0 opacity-50" />
            <div className="absolute -top-10 -right-10 w-60 h-60 bg-stone-200 rounded-full z-0 opacity-50" />
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl z-20 max-w-[200px]">
              <div className="flex text-amber-500 mb-2">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="font-bold text-slate-800">5-Star Experience</p>
              <p className="text-xs text-slate-500 mt-1">Voted best luxury hotel of 2025</p>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <span className="text-amber-600 font-semibold tracking-wider uppercase text-sm">About Us</span>
            <h2 className="text-3xl md:text-5xl font-['Playfair_Display'] font-bold text-slate-800 mt-3 mb-6">
              Redefining Luxury Hospitality
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              Founded in 1998, Luxuria has established itself as an icon of elegance and comfort. 
              Our philosophy is simple: to provide an unforgettable experience where every detail is curated to perfection. 
              From our world-class architecture to our warm, personalized service, we invite you to step into a world of refined luxury.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {[
                "24/7 Room Service",
                "Wellness Spa & Gym",
                "Gourmet Dining",
                "High-Speed Wi-Fi",
                "Private Beach Access",
                "Concierge Service"
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-amber-500 flex-shrink-0" />
                  <span className="text-slate-700">{item}</span>
                </div>
              ))}
            </div>

            <button 
              onClick={() => setShowStory(true)}
              className="text-amber-700 font-bold border-b-2 border-amber-600 hover:text-amber-800 transition-colors pb-1"
            >
              Read Our Story
            </button>
          </motion.div>

        </div>
      </div>

      {/* Story Modal */}
      <AnimatePresence>
        {showStory && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl"
            >
              <button 
                onClick={() => setShowStory(false)}
                className="absolute top-4 right-4 p-2 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>
              
              <div className="p-8 md:p-12">
                <span className="text-amber-600 font-semibold tracking-wider uppercase text-xs mb-2 block">Our Heritage</span>
                <h3 className="text-3xl font-['Playfair_Display'] font-bold text-slate-800 mb-6">The Luxuria Legacy</h3>
                
                <div className="prose prose-slate text-slate-600 leading-relaxed space-y-4">
                  <p>
                    The story of Luxuria began over two decades ago with a singular vision: to create a sanctuary where modern luxury meets timeless hospitality. What started as a boutique establishment has grown into a landmark destination, celebrated for its architectural grandeur and warm, personalized service.
                  </p>
                  <p>
                    Built on the grounds of a historic estate, our hotel seamlessly blends the charm of the past with the innovations of the present. Every corner of Luxuria tells a story—from the hand-carved woodwork in our lobby to the curated art collection that adorns our halls.
                  </p>
                  <p>
                    But our true legacy lies in our people. We believe that true luxury is not just about opulent surroundings, but about how you feel when you are with us. Our dedicated team of concierges, chefs, and housekeepers work tirelessly to anticipate your needs and ensure that your stay is nothing short of magical.
                  </p>
                  <p className="font-medium text-slate-800">
                    "We don't just host guests; we welcome family." — <span className="italic">Founder, Elizabeth Sterling</span>
                  </p>
                </div>

                <div className="mt-8 pt-8 border-t border-slate-100 flex items-center gap-4">
                  <img 
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHdvbWFuJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc1NzgzNjE3fDA&ixlib=rb-4.1.0&q=80&w=200" 
                    alt="Founder" 
                    className="w-16 h-16 rounded-full object-cover" 
                  />
                  <div>
                    <p className="font-bold text-slate-800">Elizabeth Sterling</p>
                    <p className="text-sm text-slate-500">Founder & CEO</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
