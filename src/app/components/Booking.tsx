import React, { useState } from "react";
import { Calendar, Users, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export function Booking() {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearching(true);
    // Simulate API call
    setTimeout(() => {
      setIsSearching(false);
      alert("Booking system would open here with selected dates!");
    }, 1500);
  };

  return (
    <div id="booking" className="relative z-40 -mt-24 px-6 container mx-auto">
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="bg-white rounded-3xl shadow-2xl p-6 lg:p-10 border border-slate-100"
      >
        <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-end">
          
          {/* Check In */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Check In</label>
            <div className="relative">
              <input 
                type="date" 
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 text-slate-800 font-medium px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all cursor-pointer"
                required
              />
              <Calendar className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-amber-500 pointer-events-none" />
            </div>
          </div>

          {/* Check Out */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Check Out</label>
            <div className="relative">
              <input 
                type="date" 
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 text-slate-800 font-medium px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all cursor-pointer"
                required
              />
              <Calendar className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-amber-500 pointer-events-none" />
            </div>
          </div>

          {/* Guests */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Guests</label>
            <div className="relative">
              <select 
                value={guests}
                onChange={(e) => setGuests(parseInt(e.target.value))}
                className="w-full bg-slate-50 border border-slate-200 text-slate-800 font-medium px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all appearance-none cursor-pointer"
              >
                {[1, 2, 3, 4, 5, 6].map(num => (
                  <option key={num} value={num}>{num} Guest{num > 1 ? 's' : ''}</option>
                ))}
              </select>
              <Users className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-amber-500 pointer-events-none" />
            </div>
          </div>

          {/* Submit */}
          <button 
            type="submit"
            disabled={isSearching}
            className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg hover:shadow-amber-500/30 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSearching ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              "Check Availability"
            )}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
