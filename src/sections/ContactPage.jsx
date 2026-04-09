import React from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { ChevronRight, MapPin, Phone, Mail, Globe, Send, Check } from 'lucide-react';

const ContactPage = () => {
  return (
    <div className="contact-page">
      {/* 1. Page Header */}
      <section className="cp-header">
        <div className="cp-glow cp-glow-l" />
        <div className="cp-glow cp-glow-r" />
        <Container>
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.7 }} 
            className="text-center"
          >
            <h1 className="cp-page-title">Contact Us</h1>
            <ul className="cp-breadcrumb">
              <li><a href="/">Home</a></li>
              <li className="cp-sep"><ChevronRight size={14} /></li>
              <li className="cp-active">Contact Us</li>
            </ul>
          </motion.div>
        </Container>
      </section>

      {/* 2. Form and Info Section */}
      <section className="cp-content-section">
        <Container>
          <Row className="g-5">
            {/* Left Col: Form */}
            <Col lg={7}>
              <motion.div 
                initial={{ opacity: 0, x: -30 }} 
                whileInView={{ opacity: 1, x: 0 }} 
                transition={{ duration: 0.6 }}
                className="cp-form-container"
              >
                <div className="cp-section-title-wrap mb-4">
                  <h2 className="cp-section-title">Connect With <span className="cp-highlight">Us.</span></h2>
                </div>
                <Form className="cp-form">
                  <Row>
                    <Col md={6} className="mb-3">
                      <Form.Control type="text" placeholder="Full Name" className="cp-input" />
                    </Col>
                    <Col md={6} className="mb-3">
                      <Form.Control type="email" placeholder="Email Address" className="cp-input" />
                    </Col>
                  </Row>
                  <Row>
                    <Col md={6} className="mb-3">
                      <Form.Select className="cp-input cp-select">
                        <option>Select Service</option>
                        <option>UI/UX Design</option>
                        <option>Web Development</option>
                        <option>Digital Marketing</option>
                      </Form.Select>
                    </Col>
                    <Col md={6} className="mb-3">
                      <Form.Control type="text" placeholder="Subject" className="cp-input" />
                    </Col>
                  </Row>
                  <Form.Group className="mb-4">
                    <Form.Control as="textarea" rows={5} placeholder="Write Your Message" className="cp-input" />
                  </Form.Group>
                  <Button className="cp-submit-btn">
                    Send Message <Send size={18} className="ms-2" />
                  </Button>
                </Form>
              </motion.div>
            </Col>

            {/* Right Col: Info */}
            <Col lg={5}>
              <motion.div 
                initial={{ opacity: 0, x: 30 }} 
                whileInView={{ opacity: 1, x: 0 }} 
                transition={{ duration: 0.6 }}
                className="cp-info-container"
              >
                <div className="cp-info-header mb-4">
                  <p className="cp-eyebrow">Contact Us</p>
                  <h2 className="cp-section-title">Get In Touch <span className="cp-highlight">With Me.</span></h2>
                  <p className="cp-text-muted mt-3">
                    Have a project or question? Feel free to reach out anytime here directly.
                  </p>
                </div>

                <div className="cp-consultation mb-5">
                  <h5 className="cp-sub-heading mb-3">The Value of Our Consultation Service</h5>
                  <ul className="cp-check-list">
                    <li><Check size={16} className="cp-check" /> Smart IT Planning for Better Results</li>
                    <li><Check size={16} className="cp-check" /> Deep Evaluation of Your Technology Needs</li>
                    <li><Check size={16} className="cp-check" /> Expert Solutions for Every IT Challenge</li>
                    <li><Check size={16} className="cp-check" /> 24/7 Help and Reliable Ongoing Support</li>
                  </ul>
                </div>

                <Row className="g-4">
                  <Col sm={6}>
                    <div className="cp-info-box">
                      <div className="cp-icon-wrap">
                        <MapPin size={24} />
                      </div>
                      <h4 className="cp-box-title">Our Address</h4>
                      <p className="cp-box-text">Dhaka, Bangladesh<br/>Sirajgong, Kazipur, 6710.</p>
                    </div>
                  </Col>
                  <Col sm={6}>
                    <div className="cp-info-box">
                      <div className="cp-icon-wrap">
                        <Phone size={24} />
                      </div>
                      <h4 className="cp-box-title">Connect With Me</h4>
                      <p className="cp-box-text">Email : info@gmail.com<br/>Phone : +880 12345 6789</p>
                    </div>
                  </Col>
                </Row>
              </motion.div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* 3. Map Section */}
      <section className="cp-map-section">
        <iframe 
          title="Google Map"
          src="https://maps.google.com/maps?q=London%20Eye%2C%20London%2C%20United%20Kingdom&t=m&z=10&output=embed&iwloc=near"
          width="100%" 
          height="450" 
          style={{ border: 0 }} 
          allowFullScreen="" 
          loading="lazy"
        ></iframe>
      </section>

      {/* --- Styles --- */}
      <style>{`
        .contact-page {
          --cp-primary: var(--primary);
          --cp-secondary: var(--secondary);
          --cp-bg: var(--bg-main);
          --cp-bg2: var(--bg-accent);
          --cp-card: var(--bg-card);
          --cp-border: var(--border);
          --cp-gray: var(--text-secondary);
          --cp-white: var(--text-primary);
          font-family: 'Poppins', sans-serif;
          background: var(--cp-bg);
          color: var(--cp-white);
        }

        /* Header */
        .cp-header {
          position: relative;
          background: var(--cp-bg2);
          padding: 100px 0 60px;
          overflow: hidden;
          border-bottom: 1px solid var(--cp-border);
        }
        .cp-glow { position: absolute; border-radius: 50%; pointer-events: none; }
        .cp-glow-l { width: 350px; height: 350px; background: var(--cp-primary); filter: blur(160px); opacity: 0.12; top: -80px; left: -100px; }
        .cp-glow-r { width: 280px; height: 280px; background: var(--cp-secondary); filter: blur(140px); opacity: 0.1; bottom: -60px; right: -80px; }
        .cp-page-title { font-family: 'Outfit', sans-serif; font-size: 3.8rem; font-weight: 800; margin-bottom: 16px; letter-spacing: -1px; }
        .cp-breadcrumb { list-style: none; display: flex; align-items: center; justify-content: center; gap: 8px; padding: 0; font-size: 0.95rem; }
        .cp-breadcrumb a { color: var(--cp-gray); text-decoration: none; transition: color 0.3s; }
        .cp-breadcrumb a:hover { color: var(--cp-primary); }
        .cp-sep { color: var(--cp-primary); display: flex; align-items: center; }
        .cp-active { color: var(--cp-primary); font-weight: 600; }

        /* Content */
        .cp-content-section { padding: 100px 0; }
        .cp-section-title { font-family: 'Outfit', sans-serif; font-size: 2.6rem; font-weight: 800; margin-bottom: 12px; }
        .cp-highlight { background: linear-gradient(135deg, var(--cp-primary), var(--cp-secondary)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .cp-eyebrow { color: var(--cp-primary); text-transform: uppercase; letter-spacing: 2px; font-weight: 600; font-size: 0.85rem; margin-bottom: 10px; }
        .cp-text-muted { color: var(--cp-gray); font-size: 0.95rem; }

        /* Form */
        .cp-form-container { background: var(--cp-card); padding: 50px; border-radius: 24px; border: 1px solid var(--cp-border); }
        .cp-input { 
          background: var(--cp-bg2); 
          border: 1px solid var(--cp-border); 
          color: var(--cp-white); 
          padding: 15px 20px; 
          border-radius: 12px; 
          font-size: 0.9rem; 
          transition: all 0.3s ease;
        }
        .cp-input::placeholder {
          color: var(--text-muted);
          opacity: 0.8;
        }
        .cp-input:focus { 
          background: white; 
          border-color: var(--cp-primary); 
          color: var(--cp-white); 
          box-shadow: 0 0 0 4px rgba(244, 63, 94, 0.1); 
          outline: none;
        }
        .cp-select { cursor: pointer; color: var(--text-muted); }
        .cp-submit-btn { background: var(--cp-primary); border: none; padding: 15px 35px; border-radius: 50px; font-weight: 600; color: white; transition: all 0.3s; }
        .cp-submit-btn:hover { background: var(--cp-white); color: white; transform: translateY(-3px); box-shadow: var(--shadow-lg); }

        /* Info */
        .cp-sub-heading { font-family: 'Outfit', sans-serif; font-weight: 700; color: var(--cp-white); }
        .cp-check-list { list-style: none; padding: 0; }
        .cp-check-list li { display: flex; align-items: center; gap: 10px; color: var(--cp-gray); margin-bottom: 12px; font-size: 0.95rem; }
        .cp-check { color: var(--cp-primary); }
        .cp-info-box { background: var(--cp-card); padding: 30px; border-radius: 20px; border: 1px solid var(--cp-border); height: 100%; transition: all 0.3s; }
        .cp-info-box:hover { border-color: var(--cp-primary); transform: translateY(-5px); }
        .cp-icon-wrap { width: 50px; height: 50px; background: rgba(255,107,0,0.1); color: var(--cp-primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-bottom: 15px; }
        .cp-box-title { font-family: 'Outfit', sans-serif; font-size: 1.1rem; font-weight: 700; margin-bottom: 10px; }
        .cp-box-text { color: var(--cp-gray); font-size: 0.85rem; line-height: 1.6; margin: 0; }

        @media (max-width: 991px) {
          .cp-page-title { font-size: 2.8rem; }
          .cp-form-container { padding: 30px; }
        }
      `}</style>
    </div>
  );
};

export default ContactPage;
