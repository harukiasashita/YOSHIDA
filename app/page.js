'use client';

import { useState } from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import GallerySection from '../components/GallerySection';
import StylistsSection from '../components/StylistsSection';
import BookingSection from '../components/BookingSection';
import InfoSection from '../components/InfoSection';
import Footer from '../components/Footer';
import SuccessModal from '../components/SuccessModal';

export default function Home() {
  const [successBooking, setSuccessBooking] = useState(null);

  return (
    <>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <GallerySection />
      <StylistsSection />
      <BookingSection onBookingSuccess={(booking) => setSuccessBooking(booking)} />
      <InfoSection />
      <Footer />
      {successBooking && (
        <SuccessModal
          booking={successBooking}
          onClose={() => setSuccessBooking(null)}
        />
      )}
    </>
  );
}
