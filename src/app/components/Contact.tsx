import React from "react";
import { useForm } from "react-hook-form";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { toast } from "sonner";

export function Contact() {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data: any) => {
    // Simulate form submission
    console.log(data);
    toast.success("Message sent successfully! We will get back to you shortly.");
    reset();
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-stone-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-amber-600 font-semibold tracking-wider uppercase text-sm">Get in Touch</span>
          <h2 className="text-3xl md:text-5xl font-['Playfair_Display'] font-bold text-slate-800 mt-3">
            Contact Us
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Contact Info Cards */}
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex items-start gap-4">
              <div className="bg-amber-50 p-3 rounded-full text-amber-600">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-lg text-slate-800">Phone</h4>
                <p className="text-slate-500 mt-1">+1 (555) 123-4567</p>
                <p className="text-slate-500">+1 (555) 987-6543</p>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex items-start gap-4">
              <div className="bg-amber-50 p-3 rounded-full text-amber-600">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-lg text-slate-800">Email</h4>
                <p className="text-slate-500 mt-1">reservations@luxuria.com</p>
                <p className="text-slate-500">events@luxuria.com</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex items-start gap-4">
              <div className="bg-amber-50 p-3 rounded-full text-amber-600">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-lg text-slate-800">Location</h4>
                <p className="text-slate-500 mt-1">123 Luxury Avenue, Paradise City, CA 90210, United States</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white p-10 rounded-3xl shadow-lg border border-slate-100">
            <h3 className="text-2xl font-['Playfair_Display'] font-bold text-slate-800 mb-6">Send us a Message</h3>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">First Name</label>
                  <input 
                    {...register("firstName", { required: true })}
                    type="text" 
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Last Name</label>
                  <input 
                    {...register("lastName", { required: true })}
                    type="text" 
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all"
                    placeholder="Doe"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                  <input 
                    {...register("email", { required: true })}
                    type="email" 
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Phone</label>
                  <input 
                    {...register("phone")}
                    type="tel" 
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Subject</label>
                <select 
                  {...register("subject")}
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all"
                >
                  <option>Room Reservation Inquiry</option>
                  <option>Event/Banquet Inquiry</option>
                  <option>Restaurant Reservation</option>
                  <option>General Inquiry</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                <textarea 
                  {...register("message", { required: true })}
                  rows={4} 
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-slate-900 text-white font-bold py-4 rounded-lg hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
              >
                Send Message
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
