import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { Mail, Circle } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <Container>
        <Row className="align-items-center min-vh-100 g-5">
          <Col lg={6} className="order-2 order-lg-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="eyebrow">Welcome to Saira's World</div>
              <h1 className="section-title">
                Bringing Ideas to Life, <br />
                <span className="text-gradient">One Design at a Time</span>
              </h1>
              <p className="text-secondary mb-5 fs-5 max-w-lg">
                I am a dedicated UI/UX designer focused on creating intuitive digital 
                products that bridge the gap between business goals and user needs.
              </p>
              
              <div className="d-flex flex-wrap gap-3">
                <a href="#contact" className="btn-primary-custom">
                  <Mail size={18} /> Hire Me
                </a>
              </div>
            </motion.div>
          </Col>
          
          <Col lg={6} className="order-1 order-lg-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="hero-image-container"
            >
              <div className="main-image-wrapper">
                <img 
                  src="https://hirealea.tokotema.xyz/wp-content/uploads/2025/10/young-smiling-asia-woman-with-tablet-standing-on-2023-11-27-05-04-23-utc-1.png" 
                  alt="Saira Karim" 
                  className="img-fluid main-hero-img"
                />
                
                <motion.div 
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="floating-card info-card"
                >
                  <div className="d-flex align-items-center gap-3">
                    <img 
                      src="https://hirealea.tokotema.xyz/wp-content/uploads/2025/10/portrait-of-asian-girl-with-tablet-drinks-coffee-2023-11-27-05-13-38-utc.png" 
                      alt="Avatar"
                      className="avatar-img"
                    />
                    <div>
                      <h4 className="m-0 fs-6">Saira Karim</h4>
                      <p className="m-0 text-muted xsmall d-flex align-items-center gap-1">
                        <Circle size={8} fill="currentColor" className="text-success" /> 
                        Available for freelance
                      </p>
                    </div>
                  </div>
                </motion.div>
                
                <div className="decoration-circle pulse"></div>
              </div>
            </motion.div>
          </Col>
        </Row>
      </Container>

      <style>{`
        .hero-section {
          padding-top: 50px;
          background: radial-gradient(circle at 90% 10%, rgba(244, 63, 94, 0.05) 0%, transparent 40%);
        }
        .max-w-lg {
          max-width: 500px;
        }
        .hero-image-container {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .main-image-wrapper {
          position: relative;
          z-index: 1;
        }
        .main-hero-img {
          position: relative;
          z-index: 2;
          filter: drop-shadow(0 20px 40px rgba(0,0,0,0.1));
        }
        .floating-card {
          position: absolute;
          bottom: 10%;
          right: -5%;
          background: white;
          padding: 15px 25px;
          border-radius: 20px;
          box-shadow: 0 15px 50px rgba(0,0,0,0.1);
          z-index: 3;
          border: 1px solid rgba(0,0,0,0.05);
        }
        .avatar-img {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          object-fit: cover;
        }
        .xsmall {
          font-size: 0.7rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .decoration-circle {
          position: absolute;
          top: 10%;
          left: -5%;
          width: 120px;
          height: 120px;
          background: linear-gradient(135deg, var(--primary), var(--accent));
          border-radius: 50%;
          opacity: 0.1;
          z-index: 0;
        }
        .pulse {
          animation: pulse-animation 4s infinite;
        }
        @keyframes pulse-animation {
          0% { transform: scale(1); opacity: 0.1; }
          50% { transform: scale(1.1); opacity: 0.2; }
          100% { transform: scale(1); opacity: 0.1; }
        }
        @media (max-width: 991px) {
          .hero-section { padding-top: 100px; text-align: center; }
          .max-w-lg { margin: 0 auto; }
          .d-flex { justify-content: center; }
          .floating-card { right: 5%; bottom: 5%; }
        }
      `}</style>
    </section>
  );
};

export default Hero;

