import React from 'react';
import { Hero } from '@/components/public/Hero';
import { Countdown } from '@/components/public/Countdown';
import { EventIntro } from '@/components/public/EventIntro';
import { EventDetails } from '@/components/public/EventDetails';
import { Gallery } from '@/components/public/Gallery';
import { LocationSection } from '@/components/public/LocationSection';
import { RSVPForm } from '@/components/public/RSVPForm';
import { Footer } from '@/components/public/Footer';

export default function HomePage() {
  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Restrained Countdown */}
      <Countdown />

      {/* 3. Celebration Introduction */}
      <EventIntro />

      {/* 4. Event Details */}
      <EventDetails />

      {/* 5. Moments in Time / Gallery */}
      <Gallery />

      {/* 6. Venue Location & OpenStreetMap Directions */}
      <LocationSection />

      {/* 7. Public RSVP Form */}
      <RSVPForm />

      {/* 8. Footer */}
      <Footer />
    </main>
  );
}
