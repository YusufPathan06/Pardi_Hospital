import React, { useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Services from './components/Services';
import Doctors from './components/Doctors';
import WhyUs from './components/WhyUs';
import Appointment from './components/Appointment';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import Emergency from './components/Emergency';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import './App.css';

function App() {
  useEffect(() => {
    document.title = 'Pardi Hospital – Your Health, Our Commitment';
  }, []);

  return (
    <div className="App">
      <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <WhyUs />
      <Doctors />
      <Appointment />
      <Testimonials />
      <Gallery />
      <Emergency />
      <Footer />
      <FloatingActions />
    </div>
  );
}

export default App;
