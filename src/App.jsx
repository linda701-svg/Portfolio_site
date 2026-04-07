import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Hero from './sections/Hero';
import Clients from './sections/Clients';
import About from './sections/About';
import Services from './sections/Services';
import WhyHireMe from './sections/WhyHireMe';
import Skills from './sections/Skills';
import Portfolio from './sections/Portfolio';
import Testimonials from './sections/Testimonials';
import Blog from './sections/Blog';
import Contact from './sections/Contact';
import Footer from './components/common/Footer';
import ServicePage from './sections/ServicePage';
import PortfolioPage from './sections/PortfolioPage';
import AboutPage from './sections/AboutPage';
import ContactPage from './sections/ContactPage';
import ResumePage from './sections/ResumePage';

const HomePage = () => (
  <main id="content">
    <Hero />
    <Clients />
    <About />
    <Services />
    <WhyHireMe />
    <Skills />
    <Portfolio />
    <Testimonials />
    <Blog />
    <Contact />
  </main>
);

const App = () => {
  return (
    <Router>
      <div className="saira-portfolio">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicePage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/resume" element={<ResumePage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
