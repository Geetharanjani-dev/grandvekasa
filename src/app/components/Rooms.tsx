import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Users, Maximize, Wifi, X, Coffee, Tv, Wind, ShieldCheck } from "lucide-react";

const rooms = [
  {
    id: 1,
    name: "Deluxe Ocean Suite",
    price: "$450",
    image: "https://images.unsplash.com/photo-1709187516056-d4929b67e89f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMGJlZHJvb20lMjBzdWl0ZSUyMG9jZWFuJTIwdmlld3xlbnwxfHx8fDE3NzA3ODM2MTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    size: "65 m²",
    guests: "2 Adults, 1 Child",
    features: ["Ocean View", "King Bed", "Jacuzzi"]
  },
  {
    id: 2,
    name: "Executive Room",
    price: "$320",
    image: "https://images.unsplash.com/photo-1765547090903-348b711f0eee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3RlbCUyMHJvb20lMjBpbnRlcmlvciUyMGNvenl8ZW58MXx8fHwxNzcwNzgzNjE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    size: "45 m²",
    guests: "2 Adults",
    features: ["City View", "Work Desk", "Rain Shower"]
  },
  {
    id: 3,
    name: "Presidential Suite",
    price: "$1,200",
    image: "https://images.unsplash.com/photo-1762417422532-7bdaaf7d457a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMGV4dGVyaW9yJTIwbmlnaHQlMjBhcmNoaXRlY3R1cmV8ZW58MXx8fHwxNzcwNzgzNjE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    size: "120 m²",
    guests: "4 Adults",
    features: ["Panoramic View", "Private Pool", "Butler Service"]
  }
];

export function Rooms() {
  const [selectedRoom, setSelectedRoom] = useState<any>(null);

  return (
    <section id="rooms" className="py-20 md:py-32 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-amber-600 font-semibold tracking-wider uppercase text-sm">Accommodation</span>
          <h2 className="text-3xl md:text-5xl font-['Playfair_Display'] font-bold text-slate-800 mt-3">
            Rooms & Suites
          </h2>
          <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
            Choose from our range of exquisitely designed rooms, each offering a unique blend of comfort and style.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {rooms.map((room, index) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-100 group hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative overflow-hidden h-64">
                <img 
                  src={room.image} 
                  alt={room.name} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full text-slate-800 font-bold text-sm">
                  {room.price} <span className="text-xs font-normal text-slate-500">/ night</span>
                </div>
              </div>
              
              <div className="p-8">
                <h3 className="text-2xl font-['Playfair_Display'] font-bold text-slate-800 mb-2">{room.name}</h3>
                
                <div className="flex items-center gap-4 text-slate-500 text-sm mb-6 border-b border-slate-100 pb-6">
                  <div className="flex items-center gap-1">
                    <Maximize className="w-4 h-4" />
                    {room.size}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {room.guests}
                  </div>
                  <div className="flex items-center gap-1">
                    <Wifi className="w-4 h-4" />
                    Free Wifi
                  </div>
                </div>

                <div className="space-y-3 mb-8">
                  {room.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                      <span className="text-slate-600 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <button 
                  onClick={() => setSelectedRoom(room)}
                  className="w-full py-3 border border-slate-800 text-slate-800 font-semibold rounded-lg hover:bg-slate-800 hover:text-white transition-colors duration-300"
                >
                  View Details
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Room Detail Modal */}
      <AnimatePresence>
        {selectedRoom && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative"
            >
              <button 
                onClick={() => setSelectedRoom(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-white/80 backdrop-blur rounded-full hover:bg-white transition-colors shadow-sm"
              >
                <X className="w-6 h-6 text-slate-800" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="h-64 md:h-full relative">
                  <img 
                    src={selectedRoom.image} 
                    alt={selectedRoom.name} 
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent md:hidden" />
                  <div className="absolute bottom-4 left-4 text-white md:hidden">
                    <p className="text-xl font-bold">{selectedRoom.name}</p>
                    <p className="opacity-90">{selectedRoom.price} / night</p>
                  </div>
                </div>

                <div className="p-8 md:p-10">
                  <div className="hidden md:block mb-6">
                    <h3 className="text-3xl font-['Playfair_Display'] font-bold text-slate-800">{selectedRoom.name}</h3>
                    <p className="text-amber-600 font-bold text-xl mt-2">{selectedRoom.price} <span className="text-sm font-normal text-slate-500">/ night</span></p>
                  </div>

                  <p className="text-slate-600 leading-relaxed mb-8">
                    Experience the epitome of comfort in our {selectedRoom.name}. 
                    Designed with modern elegance and equipped with premium amenities, 
                    this room offers a serene retreat from the city's bustle. 
                    Perfect for travelers seeking both luxury and functionality.
                  </p>

                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="flex items-center gap-2 text-slate-700">
                      <Maximize className="w-5 h-5 text-amber-500" />
                      <span>{selectedRoom.size}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-700">
                      <Users className="w-5 h-5 text-amber-500" />
                      <span>{selectedRoom.guests}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-700">
                      <Wifi className="w-5 h-5 text-amber-500" />
                      <span>Free High-Speed Wifi</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-700">
                      <Coffee className="w-5 h-5 text-amber-500" />
                      <span>Coffee Machine</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-700">
                      <Tv className="w-5 h-5 text-amber-500" />
                      <span>55" Smart TV</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-700">
                      <Wind className="w-5 h-5 text-amber-500" />
                      <span>Climate Control</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-700">
                      <ShieldCheck className="w-5 h-5 text-amber-500" />
                      <span>In-room Safe</span>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button className="flex-1 bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 rounded-xl transition-colors">
                      Book This Room
                    </button>
                    <button 
                      onClick={() => setSelectedRoom(null)}
                      className="flex-1 border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-3 rounded-xl transition-colors"
                    >
                      Close
                    </button>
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
