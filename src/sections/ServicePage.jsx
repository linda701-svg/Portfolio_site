import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { 
  ChevronRight, ArrowUpRight, Palette, Layout, Code, Monitor, 
  Smartphone, Search, CheckCircle2, Star, Quote
} from 'lucide-react';

/* ─── Data ─── */
const services = [
  {
    title: 'UI Design',
    desc: 'Molestie sed viverra turpis sit nulla id enim cras adipiscing elit vestibulum.',
    image: 'https://hirealea.tokotema.xyz/wp-content/uploads/2025/10/team-of-ui-ux-web-designer-are-working-together-to-2024-02-16-02-58-23-utc-1.jpg',
    icon: <Palette size={32} />
  },
  {
    title: 'Graphic Design',
    desc: 'Molestie sed viverra turpis sit nulla id enim cras adipiscing elit vestibulum.',
    image: 'https://hirealea.tokotema.xyz/wp-content/uploads/2025/10/business-team-working-on-a-plan-2023-11-27-05-27-35-utc-1.jpg',
    icon: <Layout size={32} />
  },
  {
    title: 'Web Development',
    desc: 'Molestie sed viverra turpis sit nulla id enim cras adipiscing elit vestibulum.',
    image: 'https://hirealea.tokotema.xyz/wp-content/uploads/2025/10/website-development-2023-11-27-05-15-23-utc-1.jpg',
    icon: <Code size={32} />
  }
];



const benefits = [
  'Modern & Clean Design Patterns',
  'Responsive across all devices',
  'High-speed performance optimization',
  'User-centric research & analysis',
  'Scalable architecture for growth',
  'Post-launch support & maintenance'
];

/* ─── Components ─── */
const SectionHeading = ({ subtitle, title, centered = false }) => (
  <div className={`mb-5 ${centered ? 'text-center' : ''}`}>
    <div className="eyebrow">{subtitle}</div>
    <h2 className="section-title">{title}</h2>
  </div>
);

/* ═══════════════════════════════════════════════
   SERVICE PAGE
   ═══════════════════════════════════════════════ */
const ServicePage = () => (
  <div className="service-page">

    {/* ── 1. Page Header ── */}
    <section className="sp-header">
      <div className="sp-glow sp-glow-l" />
      <div className="sp-glow sp-glow-r" />
      <Container>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="text-center">
          <h1 className="display-1 fw-bold mb-3">My Services</h1>
          <ul className="sp-breadcrumb">
            <li><a href="/">Home</a></li>
            <li className="sp-sep"><ChevronRight size={14} /></li>
            <li className="sp-active">Services</li>
          </ul>
        </motion.div>
      </Container>
    </section>

    {/* ── 2. Services Provided ── */}
    <section className="sp-services-section">
      <Container>
        <SectionHeading subtitle="Services Offered" title="Exceptional Solutions for You" centered />
        <Row className="g-4">
          {services.map((s, i) => (
            <Col lg={4} md={6} key={i}>
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="service-card-fancy"
              >
                <div className="sc-img-wrap">
                  <img src={s.image} alt={s.title} />
                  <div className="sc-icon">{s.icon}</div>
                </div>
                <div className="sc-content">
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <a href="#" className="btn-secondary-custom w-100 justify-content-center">Learn More <ArrowUpRight size={18} /></a>
                </div>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>

    {/* ── 3. Why hire me ── */}
    <section className="sp-why-hire bg-accent py-5 overflow-hidden">
      <Container className="py-5">
        <Row className="align-items-center g-5">
          <Col lg={6}>
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <SectionHeading subtitle="Why Hire Me" title="Combining Creativity with Technical Prowess" />
              <div className="benefits-list mt-4">
                {benefits.map((b, i) => (
                  <div key={i} className="benefit-item d-flex align-items-center gap-3 mb-3">
                    <div className="check-icon"><CheckCircle2 size={20} /></div>
                    <span className="fw-semibold text-secondary">{b}</span>
                  </div>
                ))}
              </div>
              <div className="d-flex align-items-center gap-4 mt-5">
                <div className="exp-box card-fancy p-4 border-primary">
                  <h2 className="display-4 fw-bold text-gradient mb-0">08+</h2>
                  <p className="mb-0 text-muted small fw-bold uppercase">Years exp</p>
                </div>
                <div className="cta-area">
                  <h4 className="mb-2">Ready to start?</h4>
                  <a href="#contact" className="text-primary fw-bold text-decoration-none d-flex align-items-center gap-2">
                    Let's discuss project <ArrowUpRight size={18} />
                  </a>
                </div>
              </div>
            </motion.div>
          </Col>
          <Col lg={6}>
            <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="img-stack position-relative">
              <div className="img-fancy main-img shadow-2xl">
                <img src="https://hirealea.tokotema.xyz/wp-content/uploads/2025/10/portrait-of-asian-girl-with-tablet-drinks-coffee-2023-11-27-05-13-38-utc-2.png" alt="Hire me" className="w-100" />
              </div>
              <div className="floating-card glass p-4 rounded-4 shadow-lg d-flex align-items-center gap-3">
                <div className="avatar-stack">
                  <img src="https://hirealea.tokotema.xyz/wp-content/uploads/2025/10/Team-1.png" alt="User" />
                  <img src="https://hirealea.tokotema.xyz/wp-content/uploads/2025/10/Team-2.png" alt="User" />
                  <img src="https://hirealea.tokotema.xyz/wp-content/uploads/2025/10/Team-3.png" alt="User" />
                </div>
                <div>
                  <h6 className="mb-0">190+ Happy Clients</h6>
                  <div className="rating text-warning d-flex gap-1 mt-1">
                    {[1, 2, 3, 4, 5].map(v => <Star key={v} size={12} fill="currentColor" />)}
                  </div>
                </div>
              </div>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>



    {/* ── 5. Testimonials ── */}
    <section className="sp-testimonials bg-dark py-5">
      <Container className="py-5">
        <Row className="justify-content-center text-center mb-5">
          <Col lg={7}>
            <div className="eyebrow border-white-10 text-white">What Clients Say</div>
            <h2 className="section-title text-white">Trusted by Global Brands</h2>
          </Col>
        </Row>
        <Row className="g-4">
          <Col md={6}>
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} className="testi-card glass p-5">
              <Quote className="text-primary mb-4" size={40} />
              <p className="text-white opacity-75 fs-5 mb-5">
                "Aliquam in tellus nascetur mattis diam. Risus auctor lacus nunc id eget elit. Pellentesque ultrices velit ultrices senectus consectetur nec in posuere ipsum."
              </p>
              <div className="d-flex align-items-center gap-3">
                <img src="https://hirealea.tokotema.xyz/wp-content/uploads/2025/10/vertical-shot-of-cute-pleasant-looking-woman-with-2023-11-27-05-01-37-utc.png" alt="User" className="rounded-circle" width="60" />
                <div>
                  <h5 className="text-white mb-0">Adrienne Flatley</h5>
                  <p className="text-primary small mb-0">CEO, Tech Innovators</p>
                </div>
              </div>
            </motion.div>
          </Col>
          <Col md={6}>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} className="testi-card glass p-5">
              <Quote className="text-primary mb-4" size={40} />
              <p className="text-white opacity-75 fs-5 mb-5">
                "Aliquam in tellus nascetur mattis diam. Risus auctor lacus nunc id eget elit. Pellentesque ultrices velit ultrices senectus consectetur nec in posuere ipsum."
              </p>
              <div className="d-flex align-items-center gap-3">
                <img src="https://hirealea.tokotema.xyz/wp-content/uploads/2025/10/glad-female-student-has-afro-hairstyle-broad-smil-2023-11-27-04-53-19-utc-1.png" alt="User" className="rounded-circle" width="60" />
                <div>
                  <h5 className="text-white mb-0">Julia McCullough</h5>
                  <p className="text-primary small mb-0">Product Manager, Future Vision</p>
                </div>
              </div>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>

    {/* ─── Page Styles ─── */}
    <style>{`
      .service-page {
        background-color: var(--bg-main);
      }

      .sp-header {
        background: var(--bg-accent);
        padding: 160px 0 100px;
        position: relative;
        overflow: hidden;
      }

      .sp-glow {
        position: absolute;
        width: 400px;
        height: 400px;
        border-radius: 50%;
        filter: blur(140px);
        opacity: 0.15;
        z-index: 0;
      }
      .sp-glow-l { background: var(--primary); top: -100px; left: -100px; }
      .sp-glow-r { background: var(--accent); bottom: -100px; right: -100px; }

      .sp-breadcrumb {
        list-style: none;
        display: flex;
        justify-content: center;
        gap: 12px;
        padding: 0;
        margin: 0;
        font-weight: 500;
        color: var(--text-secondary);
      }
      .sp-breadcrumb a { color: inherit; text-decoration: none; transition: 0.3s; }
      .sp-breadcrumb a:hover { color: var(--primary); }
      .sp-sep { color: var(--primary); }
      .sp-active { color: var(--primary); weight: 700; }

      .service-card-fancy {
        background: var(--bg-card);
        border: 1px solid var(--border);
        border-radius: 32px;
        overflow: hidden;
        height: 100%;
        transition: all 0.4s ease;
      }
      .service-card-fancy:hover {
        transform: translateY(-10px);
        box-shadow: var(--shadow-xl);
        border-color: var(--primary);
      }

      .sc-img-wrap {
        position: relative;
        height: 240px;
        overflow: hidden;
      }
      .sc-img-wrap img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.6s ease;
      }
      .service-card-fancy:hover .sc-img-wrap img {
        transform: scale(1.1);
      }
      .sc-icon {
        position: absolute;
        bottom: 20px;
        right: 20px;
        width: 64px;
        height: 64px;
        background: var(--white);
        color: var(--primary);
        border-radius: 16px;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: var(--shadow-lg);
      }

      .sc-content {
        padding: 2rem;
      }
      .sc-content h3 { margin-bottom: 1rem; }
      .sc-content p { color: var(--text-secondary); margin-bottom: 2rem; }

      .check-icon {
        color: var(--primary);
      }

      .floating-card {
        position: absolute;
        bottom: 30px;
        left: -40px;
        min-width: 260px;
      }
      .avatar-stack {
        display: flex;
        margin-left: 10px;
      }
      .avatar-stack img {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        border: 2px solid white;
        margin-left: -10px;
      }

      .pricing-card-fancy {
        background: var(--white);
        border: 1px solid var(--border);
        border-radius: 32px;
        padding: 3rem;
        height: 100%;
        position: relative;
        transition: all 0.4s ease;
      }
      .pricing-card-fancy.recommended {
        border-color: var(--primary);
        box-shadow: var(--shadow-xl);
        background: var(--bg-accent);
      }
      .rec-tag {
        position: absolute;
        top: 20px;
        right: 20px;
        background: var(--primary);
        color: white;
        padding: 4px 12px;
        border-radius: 100px;
        font-size: 0.7rem;
        font-weight: 700;
        text-transform: uppercase;
      }

      .price-tag {
        margin-bottom: 2rem;
        display: flex;
        align-items: baseline;
      }
      .currency { font-size: 1.5rem; font-weight: 700; color: var(--primary); }
      .amount { font-size: 3.5rem; font-weight: 800; line-height: 1; }
      .period { color: var(--text-muted); font-weight: 500; }

      .feat-list {
        list-style: none;
        padding: 0;
        margin: 0 0 3rem;
      }
      .feat-list li {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 1rem;
        color: var(--text-secondary);
      }
      .feat-list li svg { color: var(--primary); }

      .testi-card {
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 32px;
        height: 100%;
        backdrop-filter: blur(10px);
      }

      .bg-dark { background-color: #0f172a !important; }

      @media (max-width: 768px) {
        .floating-card { position: relative; left: 0; margin-top: 20px; }
      }
    `}</style>
  </div>
);

export default ServicePage;
