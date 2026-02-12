import React from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Booking } from "./components/Booking";
import { About } from "./components/About";
import { Rooms } from "./components/Rooms";
import { Banquet } from "./components/Banquet";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Toaster } from "sonner";

export default function App() {
  return (
    <div className="font-sans text-slate-900 bg-white">
      <Navbar />
      <Hero />
      <Booking />
      <About />
      <Rooms />
      <Banquet />
      <Contact />
      <Footer />
      <Toaster position="bottom-right" />
    </div>
  );
}
