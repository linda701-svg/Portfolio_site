import React, { useState, useEffect } from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const CustomNavbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Navbar 
      expand="lg" 
      sticky="top" 
      className={`py-3 transition-all duration-300 custom-dark-nav ${scrolled ? 'scrolled-nav shadow' : ''}`}
      variant="dark"
    >
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold fs-3">
          <img 
            src="/logo.png" 
            alt="Saira" 
            height="40" 
            className="d-inline-block align-top"
          />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="mx-auto fw-medium nav-links-dark">
            <Nav.Link as={Link} to="/" className="px-3" onClick={() => isHomePage && scrollToSection('home')}>Home</Nav.Link>
            <Nav.Link as={Link} to="/services" className="px-3">Services</Nav.Link>
            <Nav.Link as={Link} to="/portfolio" className="px-3">Portfolio</Nav.Link>
            <Nav.Link as={Link} to="/about" className="px-3">About</Nav.Link>
            <Nav.Link as={Link} to="/contact" className="px-3">Contact</Nav.Link>
          </Nav>
          <Nav className="gap-2 align-items-center">
            <Link to="/resume" className="btn-secondary-custom text-decoration-none d-none d-xl-flex">
              Resume
            </Link>
            <Link to="/contact" className="btn-primary-custom text-decoration-none">
              Let's Talk <ArrowUpRight size={18} />
            </Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
      <style>{`
        .custom-dark-nav {
          background-color: #1a1c21 !important;
        }
        .custom-dark-nav.scrolled-nav {
          background-color: #14161a !important;
        }
        .nav-links-dark .nav-link {
          color: #a0a5aa !important;
          font-weight: 600;
          transition: color 0.3s ease;
        }
        .nav-links-dark .nav-link:hover,
        .nav-links-dark .nav-link.active {
          color: #ffffff !important;
        }
      `}</style>
    </Navbar>
  );
};

export default CustomNavbar;
