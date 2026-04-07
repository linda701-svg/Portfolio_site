import React from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { 
  Mail, Phone, MapPin, ChevronRight, 
  Linkedin, Twitter, Facebook, Instagram, Github, Send
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section position-relative overflow-hidden">
      {/* Decorative Glows */}
      <div className="ft-glow ft-glow-1" />
      <div className="ft-glow ft-glow-2" />

      <Container className="position-relative pt-5">
        <Row className="mb-5 g-4">
          {/* Brand & Socials */}
          <Col lg={4} md={6} className="mb-4 mb-lg-0">
            <div className="footer-brand mb-4">
              <img src="/logo.png" alt="Saira" height="42" className="mb-3" />
              <p className="footer-desc mt-3">
                Empowering brands through sophisticated UI/UX design and high-performance web development. Let's build something extraordinary together.
              </p>
            </div>
            <div className="footer-socials d-flex gap-3">
              {[
                { icon: Linkedin, link: '#' },
                { icon: Twitter, link: '#' },
                { icon: Facebook, link: '#' },
                { icon: Instagram, link: '#' },
                { icon: Github, link: '#' }
              ].map((social, i) => (
                <a key={i} href={social.link} className="social-pill" target="_blank" rel="noopener noreferrer">
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </Col>

          {/* Quick Links */}
          <Col lg={2} md={6} xs={6} className="mb-4 mb-lg-0 ps-lg-5">
            <h5 className="footer-title">Navigation</h5>
            <ul className="footer-list list-unstyled mt-4">
              {[
                { name: 'Home', link: '/' },
                { name: 'Services', link: '/services' },
                { name: 'Portfolio', link: '/portfolio' },
                { name: 'About', link: '/about' },
                { name: 'Resume', link: '/resume' }
              ].map((item, i) => (
                <li key={i} className="mb-2">
                  <Link to={item.link} className="footer-link">
                    <ChevronRight size={14} className="link-arrow" /> {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </Col>

          {/* Contact Info */}
          <Col lg={3} md={6} xs={6} className="mb-4 mb-lg-0 ps-lg-4">
            <h5 className="footer-title">Connect</h5>
            <ul className="footer-list list-unstyled mt-4">
              <li className="contact-item d-flex gap-3 mb-3">
                <div className="contact-icon-bg"><Phone size={16} /></div>
                <div>
                  <span className="d-block contact-label">Call Now</span>
                  <span className="contact-value">+(234) 567-8910</span>
                </div>
              </li>
              <li className="contact-item d-flex gap-3 mb-3">
                <div className="contact-icon-bg"><Mail size={16} /></div>
                <div>
                  <span className="d-block contact-label">Email Me</span>
                  <span className="contact-value">hello@saira.com</span>
                </div>
              </li>
              <li className="contact-item d-flex gap-3">
                <div className="contact-icon-bg"><MapPin size={16} /></div>
                <div>
                  <span className="d-block contact-label">Location</span>
                  <span className="contact-value">Kazipur, Sirajgan, BD</span>
                </div>
              </li>
            </ul>
          </Col>

          {/* Newsletter */}
          <Col lg={3} md={6} className="mb-4 mb-lg-0">
            <h5 className="footer-title">Newsletter</h5>
            <p className="footer-desc mt-4 mb-4">Subscribe to receive the latest updates and project insights.</p>
            <div className="newsletter-wrapper">
              <Form className="d-flex gap-2">
                <Form.Control 
                  type="email" 
                  placeholder="name@email.com" 
                  className="newsletter-input"
                />
                <Button className="newsletter-btn">
                  <Send size={18} />
                </Button>
              </Form>
            </div>
            <p className="newsletter-hint mt-3">We respect your privacy.</p>
          </Col>
        </Row>

        {/* Footer Bottom Bar */}
        <div className="footer-divider" />
        <div className="footer-bottom-bar py-4 d-flex flex-wrap justify-content-between align-items-center">
          <p className="copyright-text mb-0">
            © {currentYear} <span className="text-primary-custom fw-600">Saira Portfolio.</span> Crafted with passion.
          </p>
          <div className="legal-links d-flex gap-4">
            <Link to="#" className="legal-link">Privacy Policy</Link>
            <Link to="#" className="legal-link">Terms of Service</Link>
          </div>
        </div>
      </Container>

      <style>{`
        .footer-section {
          background-color: #050505;
          border-top: 1px solid #1a1a1a;
          padding-bottom: 0;
        }

        /* Aesthetics */
        .ft-glow {
          position: absolute;
          width: 300px;
          height: 300px;
          border-radius: 50%;
          filter: blur(150px);
          opacity: 0.08;
          pointer-events: none;
        }
        .ft-glow-1 { top: -50px; left: -100px; background: var(--primary-color); }
        .ft-glow-2 { bottom: -50px; right: -100px; background: var(--secondary-color); }

        /* Typography */
        .footer-desc { color: var(--text-gray); font-size: 0.95rem; line-height: 1.7; }
        .footer-title { color: white; font-family: var(--heading-font); font-weight: 700; font-size: 1.25rem; }
        .footer-link { color: var(--text-gray); text-decoration: none; font-size: 0.95rem; transition: all 0.3s; display: flex; align-items: center; gap: 8px; }
        .footer-link:hover { color: var(--primary-color) !important; transform: translateX(5px); }
        .link-arrow { transition: all 0.3s; color: var(--primary-color); opacity: 0; }
        .footer-link:hover .link-arrow { opacity: 1; }

        /* Socials */
        .social-pill {
          width: 42px;
          height: 42px;
          background: #111;
          border: 1px solid #222;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          text-decoration: none;
        }
        .social-pill:hover {
          background: var(--primary-color);
          border-color: var(--primary-color);
          color: white;
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(255, 107, 0, 0.2);
        }

        /* Contact Items */
        .contact-label { font-size: 0.75rem; text-transform: uppercase; letter-spacing: 1px; color: #555; font-weight: 700; }
        .contact-value { color: white; font-weight: 500; font-size: 0.9rem; }
        .contact-icon-bg {
          width: 38px;
          height: 38px;
          background: rgba(255,107,0,0.05);
          border: 1px solid rgba(255,107,0,0.1);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--primary-color);
        }

        /* Newsletter */
        .newsletter-input {
          background: #111 !important;
          border: 1px solid #222 !important;
          border-radius: 12px !important;
          color: white !important;
          padding: 12px 18px !important;
          font-size: 0.9rem !important;
        }
        .newsletter-input:focus { border-color: var(--primary-color) !important; box-shadow: none !important; }
        .newsletter-btn {
          background: var(--primary-color) !important;
          border: none !important;
          border-radius: 12px !important;
          padding: 0 20px !important;
          transition: all 0.3s;
        }
        .newsletter-btn:hover { background: white !important; color: var(--primary-color) !important; }
        .newsletter-hint { font-size: 0.8rem; color: #444; }

        /* Bottom Bar */
        .footer-divider { width: 100%; height: 1px; background: linear-gradient(90deg, transparent, #222, transparent); margin-top: 20px; }
        .copyright-text { color: #666; font-size: 0.85rem; }
        .legal-link { color: #666; font-size: 0.85rem; text-decoration: none; transition: 0.3s; }
        .legal-link:hover { color: white; }

        @media (max-width: 768px) {
          .footer-bottom-bar { justify-content: center; text-align: center; gap: 20px; }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
