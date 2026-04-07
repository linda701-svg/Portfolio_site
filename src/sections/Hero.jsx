import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Twitter, Linkedin } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="hero-section position-relative">
      <div className="hero-glow"></div>
      <Container>
        <Row className="align-items-center min-vh-100">
          <Col lg={7} md={12}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <div className="badge-modern mb-4">
                <span className="live-dot"></span> Available for Projects
              </div>
              <h1 className="hero-title mb-4">
                Designing <span className="text-gradient">Digital</span> <br />
                Futures Today
              </h1>
              <p className="hero-description mb-5">
                I'm Saira Karim, a Senior UI/UX Designer dedicated to crafting 
                immersive, high-conversion interfaces for next-generation platforms.
              </p>
              
              <div className="d-flex flex-wrap gap-3 mb-5">
                <a href="#portfolio" className="btn-primary-custom">
                  Explore Work <ArrowUpRight size={20} />
                </a>
                <a href="#contact" className="btn-secondary-custom">
                  Let's Talk
                </a>
              </div>

              <div className="social-links d-flex gap-4">
                <a href="#"><Twitter size={20} /></a>
                <a href="#"><Github size={20} /></a>
                <a href="#"><Linkedin size={20} /></a>
              </div>
            </motion.div>
          </Col>
          <Col lg={5} md={12} className="text-center mt-5 mt-lg-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="hero-media"
            >
              <div className="image-frame">
                <img 
                  src="https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/Hero.png" 
                  alt="Saira Karim" 
                  className="img-fluid"
                />
              </div>
            </motion.div>
          </Col>
        </Row>
      </Container>
      <style>{`
        .hero-section {
          padding: 0;
          overflow: hidden;
        }
        .hero-glow {
          position: absolute;
          top: -20%;
          right: -10%;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(244, 63, 94, 0.08) 0%, transparent 70%);
          z-index: 0;
          pointer-events: none;
        }
        .badge-modern {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 8px 20px;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 100px;
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--text-gray);
        }
        .live-dot {
          width: 8px;
          height: 8px;
          background-color: var(--primary-color);
          border-radius: 50%;
          box-shadow: 0 0 10px var(--primary-color);
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(244, 63, 94, 0.4); }
          70% { box-shadow: 0 0 0 10px rgba(244, 63, 94, 0); }
          100% { box-shadow: 0 0 0 0 rgba(244, 63, 94, 0); }
        }
        .hero-title {
          font-size: clamp(3rem, 8vw, 5.5rem);
          line-height: 1.05;
          font-weight: 800;
          color: var(--text-white);
          letter-spacing: -2px;
        }
        .hero-description {
          font-size: 1.25rem;
          color: var(--text-gray);
          max-width: 550px;
          line-height: 1.6;
        }
        .hero-media {
          position: relative;
        }
        .image-frame {
          position: relative;
          padding: 20px;
          border-radius: 40px;
          background: var(--bg-card);
          border: 1px solid var(--border);
          display: inline-block;
          box-shadow: 0 20px 50px rgba(0,0,0,0.05);
        }
        .image-frame img {
          border-radius: 20px;
          transition: transform 0.5s ease;
        }
        .image-frame:hover img {
          transform: scale(1.02);
        }
        .social-links a {
          color: var(--text-muted);
          transition: all 0.3s ease;
          background: var(--bg-card);
          padding: 12px;
          border-radius: 50%;
          border: 1px solid var(--border);
        }
        .social-links a:hover {
          color: white;
          border-color: var(--primary-color);
          background: var(--primary-color);
          transform: translateY(-3px);
          box-shadow: 0 10px 20px rgba(244, 63, 94, 0.2);
        }
      `}</style>
    </section>
  );
};

export default Hero;
