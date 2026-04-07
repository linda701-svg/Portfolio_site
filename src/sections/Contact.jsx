import React from 'react';
import { Container, Row, Col, Form } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="contact-section py-section position-relative">
      <div className="contact-glow"></div>
      <Container>
        <Row className="g-5">
          <Col lg={5}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="eyebrow">Get in Touch</span>
              <h2 className="title-modern mb-4 mt-3">Ready to start your <span className="text-gradient">Project?</span></h2>
              <p className="text-gray fs-5 mb-5">
                Have a vision? Let's bring it to life together. Reach out for 
                collaborations or just a friendly chat about design.
              </p>
              
              <div className="contact-methods">
                <div className="method-item">
                  <p>Email me at</p>
                  <h3>hello@sairakarim.com</h3>
                </div>
                <div className="method-item">
                  <p>Follow me</p>
                  <div className="d-flex gap-4 mt-2">
                    <a href="#" className="link-hover">Twitter</a>
                    <a href="#" className="link-hover">Dribbble</a>
                    <a href="#" className="link-hover">LinkedIn</a>
                  </div>
                </div>
              </div>
            </motion.div>
          </Col>
          <Col lg={7}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="contact-bento-card"
            >
              <Form>
                <div className="form-grid">
                  <div className="form-field">
                    <input type="text" placeholder="Full Name" required className="bento-input" />
                  </div>
                  <div className="form-field">
                    <input type="email" placeholder="Email Address" required className="bento-input" />
                  </div>
                  <div className="form-field full-width">
                    <textarea placeholder="Tell me about your project" rows="4" required className="bento-input"></textarea>
                  </div>
                </div>
                
                <button type="submit" className="btn-primary-custom w-100 mt-4 justify-content-center">
                  Send Message <Send size={18} />
                </button>
              </Form>
            </motion.div>
          </Col>
        </Row>
      </Container>
      <style>{`
        .contact-glow {
          position: absolute;
          bottom: -10%;
          left: -10%;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(6, 182, 212, 0.15) 0%, transparent 70%);
          z-index: 0;
          pointer-events: none;
        }
        .contact-bento-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          padding: 50px;
          border-radius: 40px;
          box-shadow: 0 30px 60px rgba(0,0,0,0.05);
          position: relative;
        }
        .contact-bento-card::before {
          content: "";
          position: absolute;
          top: -1px;
          left: 50px;
          right: 50px;
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--primary-color), transparent);
          opacity: 0.5;
        }
        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        .form-field.full-width {
          grid-column: span 2;
        }
        .bento-input {
          width: 100%;
          background: var(--bg-dark);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 18px 25px;
          color: var(--text-white);
          outline: none;
          transition: all 0.3s ease;
          font-family: var(--body-font);
        }
        .bento-input::placeholder {
          color: var(--text-muted);
        }
        .bento-input:focus {
          border-color: var(--primary-color);
          background: var(--bg-accent);
          box-shadow: 0 0 0 4px rgba(6, 182, 212, 0.1);
        }
        .method-item {
          margin-bottom: 30px;
        }
        .method-item p {
          color: var(--text-muted);
          margin-bottom: 5px;
          text-transform: uppercase;
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 1px;
        }
        .method-item h3 {
          font-size: 1.8rem;
          font-weight: 800;
        }
        .link-hover {
          color: var(--text-gray);
          text-decoration: none;
          font-weight: 600;
          transition: all 0.3s ease;
        }
        .link-hover:hover {
          color: var(--text-white);
        }
        @media (max-width: 768px) {
          .form-grid { grid-template-columns: 1fr; }
          .form-field.full-width { grid-column: span 1; }
          .contact-bento-card { padding: 30px; }
        }
      `}</style>
    </section>
  );
};

export default Contact;
