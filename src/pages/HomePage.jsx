import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import WhyChooseUs from '../components/WhyChooseUs';
import Projects from '../components/Projects';
import WorkProcess from '../components/WorkProcess';
import Testimonials from '../components/Testimonials';
import CallToAction from '../components/CallToAction';
import Contact from '../components/Contact';

export default function HomePage({ preselectedService, onEnquireService }) {
  return (
    <>
      <Hero />
      <About />
      <Services onEnquireService={onEnquireService} />
      <WhyChooseUs />
      <Projects onEnquireService={onEnquireService} />
      <WorkProcess />
      <Testimonials />
      <CallToAction />
      <Contact preselectedService={preselectedService} />
    </>
  );
}
