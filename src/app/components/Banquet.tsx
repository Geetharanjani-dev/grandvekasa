import React from "react";
import { motion } from "motion/react";
import { Calendar, Wine, Music } from "lucide-react";

export function Banquet() {
  return (
    <section id="banquet" className="py-20 md:py-32 bg-stone-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "30px 30px" }}></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
          
          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 w-full"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-amber-600/20 transform rotate-3 rounded-2xl"></div>
              <img 
                src="https://images.unsplash.com/photo-1759519238029-689e99c6d19e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwcmVjZXB0aW9uJTIwaGFsbCUyMGJhbGxyb29tfGVufDF8fHx8MTc3MDc4MzYyNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                alt="Banquet Hall" 
                className="relative rounded-2xl shadow-2xl w-full object-cover h-[500px]"
              />
            </div>
          </motion.div>

          {/* Text */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <span className="text-amber-500 font-semibold tracking-wider uppercase text-sm">Events & Weddings</span>
            <h2 className="text-3xl md:text-5xl font-['Playfair_Display'] font-bold mt-3 mb-6">
              Grand Celebrations in the Grand Ballroom
            </h2>
            <p className="text-stone-300 text-lg leading-relaxed mb-10">
              Host your dream wedding, corporate gala, or private party in our magnificent banquet halls. 
              With soaring ceilings, crystal chandeliers, and a dedicated events team, we ensure your special moments are nothing short of spectacular.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-stone-800 p-3 rounded-lg">
                  <Wine className="w-6 h-6 text-amber-500" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1">Catering Excellence</h4>
                  <p className="text-stone-400 text-sm">Customized menus prepared by our award-winning chefs.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-stone-800 p-3 rounded-lg">
                  <Music className="w-6 h-6 text-amber-500" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1">State-of-the-art AV</h4>
                  <p className="text-stone-400 text-sm">Premium sound systems and lighting for immersive experiences.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-stone-800 p-3 rounded-lg">
                  <Calendar className="w-6 h-6 text-amber-500" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1">Dedicated Planning</h4>
                  <p className="text-stone-400 text-sm">From concept to execution, our planners handle every detail.</p>
                </div>
              </div>
            </div>

            <button 
              onClick={() => {
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: 'smooth' });
                  // Optional: You could focus the subject select here
                  setTimeout(() => {
                    const subjectSelect = document.querySelector('select[name="subject"]') as HTMLSelectElement;
                    if (subjectSelect) subjectSelect.value = "Event/Banquet Inquiry";
                  }, 500);
                }
              }}
              className="mt-10 bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-lg font-bold transition-colors"
            >
              Inquire for Events
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
