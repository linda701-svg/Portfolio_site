import React, { useState, useEffect, useRef } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion, useInView } from 'framer-motion';
import {
  ChevronRight, ArrowUpRight, Download, Star, Quote,
  Phone, Mail, Globe, MapPin, Facebook, Twitter, Youtube, Linkedin, Instagram
} from 'lucide-react';

/* ─── Data ─── */
const stats = [
  { value: 220, suffix: '+', label: 'Projects Completed' },
  { value: 190, suffix: '+', label: 'Happy Clients' },
  { value: 90, suffix: '%', label: 'Positive Feedback' },
];

const experience = [
  { role: 'Senior UI/UX Designer', company: 'Creative Minds Studio', year: '2022 - Present' },
  { role: 'Lead Product Designer', company: 'Innova Labs', year: '2020 - 2022' },
  { role: 'UI Designer', company: 'Pixel Craft Agency', year: '2018 - 2020' },
  { role: 'Graphic Designer', company: 'Artistic Solutions', year: '2017 - 2018' },
  { role: 'Junior UI/UX Designer', company: 'DesignHub', year: '2016 - 2017' },
];

const skillCategories = [
  ['User Interface', 'User Experience', 'Wireframing'],
  ['Interaction Design', 'Adobe XD', 'Design Systems Development'],
  ['Usability Testing', 'Visual Design']
];

const team = [
  { name: 'Vernon Kiehn', image: 'https://hirealea.tokotema.xyz/wp-content/uploads/2025/10/Team-1.png' },
  { name: 'Andrew Strosin', image: 'https://hirealea.tokotema.xyz/wp-content/uploads/2025/10/Team-2.png' },
  { name: 'Anthony O\'Conner', image: 'https://hirealea.tokotema.xyz/wp-content/uploads/2025/10/Team-3.png' },
];

/* ─── Components ─── */
const AnimCounter = ({ value, suffix }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setCount(Math.floor(p * value));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, value]);
  return <span ref={ref}>{count}{suffix}</span>;
};

const SectionHeading = ({ subtitle, title, centered = false }) => (
  <div className={`mb-5 ${centered ? 'text-center' : ''}`}>
    <div className="eyebrow">{subtitle}</div>
    <h2 className="section-title">{title}</h2>
  </div>
);

/* ═══════════════════════════════════════════════
   ABOUT PAGE
   ═══════════════════════════════════════════════ */
const AboutPage = () => (
  <div className="about-page">

    {/* ── 1. Page Header ── */}
    <section className="ap-header">
      <div className="ap-glow ap-glow-l" />
      <div className="ap-glow ap-glow-r" />
      <Container>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="text-center">
          <h1 className="display-1 fw-bold mb-3">About Me</h1>
          <ul className="ap-breadcrumb">
            <li><a href="/">Home</a></li>
            <li className="ap-sep"><ChevronRight size={14} /></li>
            <li className="ap-active">About Me</li>
          </ul>
        </motion.div>
      </Container>
    </section>

    {/* ── 2. Bio & Intro ── */}
    <section className="ap-bio-section">
      <Container>
        <Row className="align-items-center g-5">
          <Col lg={7}>
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <SectionHeading subtitle="Get to Know Alea" title="The Story Behind the Designs" />
              <p className="ap-body-text mb-4">
                At urna enim a massa suspendisse cursus lectus aliquet mattis. Metus nam quam urna facilisi. 
                Consectetur a congue id eu. Volutpat a eu mi arcu. Sodales facilisis et integer elementum quis sapien. 
                Tempor et a ac dignissim sed sed sit turpis nibh. Arcu eget turpis libero lacus mattis vestibulum pretium. 
              </p>
              <div className="d-flex gap-3 mt-4">
                <a href="#contact" className="btn-primary-custom">Let's Talk <ArrowUpRight size={18} /></a>
                <a href="#" className="btn-secondary-custom">Download CV <Download size={18} /></a>
              </div>
            </motion.div>
          </Col>
          <Col lg={5}>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="img-fancy">
              <img 
                src="https://hirealea.tokotema.xyz/wp-content/uploads/2025/10/asian-girl-walking-on-street-reading-on-tablet-an-2023-11-27-04-51-28-utc.png" 
                alt="Story" 
                className="w-100"
              />
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>

    {/* ── 3. Project Statistics ── */}
    <section className="ap-stats-bg">
      <Container>
        <Row className="g-4 align-items-center">
          <Col lg={5}>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <h2 className="section-title mb-3">Project Statistic</h2>
              <p className="ap-body-text">Feugiat nunc diam gravida a orci. Vivamus porta interdum molestie sed in dictum sit massa.</p>
            </motion.div>
          </Col>
          <Col lg={7}>
            <Row className="g-4">
              {stats.map((s, i) => (
                <Col md={4} key={i}>
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }} 
                    whileInView={{ opacity: 1, scale: 1 }} 
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="card-fancy text-center py-5"
                  >
                    <h2 className="display-4 fw-bold text-gradient mb-2">
                      <AnimCounter value={s.value} suffix={s.suffix} />
                    </h2>
                    <p className="fw-bold text-uppercase small tracking-wider mb-0">{s.label}</p>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
      </Container>
    </section>

    {/* ── 4. Experience ── */}
    <section className="ap-experience-section">
      <Container>
        <SectionHeading subtitle="Professional Experience" title="Career Journey" />
        <div className="experience-list">
          {experience.map((ex, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="experience-item d-flex justify-content-between align-items-center flex-wrap py-4 border-bottom"
            >
              <div className="role-company">
                <h4 className="mb-1">{ex.role}</h4>
                <p className="text-muted mb-0">{ex.company}</p>
              </div>
              <div className="year-tag h4 fw-bold text-gradient mb-0">{ex.year}</div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>

    {/* ── 5. Skills ── */}
    <section className="ap-skills-bg">
      <Container>
        <Row className="g-5">
          <Col lg={4}>
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
              <SectionHeading subtitle="Skills" title="Expertise & Tools" />
              <p className="ap-body-text">Amet aenean leo turpis convallis lorem curabitur ut felis bibendum. Quam erat blandit nunc pellentesque vulputate viverra amet sit tellus.</p>
            </motion.div>
          </Col>
          <Col lg={8}>
            <Row className="g-4">
              {skillCategories.map((group, gi) => (
                <Col md={4} key={gi}>
                  {group.map((skill, si) => (
                    <motion.div 
                      key={si}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: (gi * 3 + si) * 0.05 }}
                      className="mb-4"
                    >
                      <h5 className="fw-bold mb-3 d-flex align-items-center gap-2">
                        <span className="dot-primary" /> {skill}
                      </h5>
                    </motion.div>
                  ))}
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
      </Container>
    </section>

    {/* ── 6. Mission ── */}
    <section className="ap-mission-section">
      <Container>
        <Row className="g-5 align-items-center">
          <Col lg={6}>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="img-fancy">
              <img src="https://hirealea.tokotema.xyz/wp-content/uploads/2025/10/image-of-a-team-of-developers-brainstorming-ui-and-2023-11-27-04-50-40-utc-1.jpg" alt="Mission" className="w-100" />
            </motion.div>
          </Col>
          <Col lg={6}>
            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <SectionHeading subtitle="Mission" title="Commitment to Excellence" />
              <p className="ap-body-text">
                Et tristique elementum quis turpis. Turpis nibh luctus vitae et leo nibh. Tellus cras nunc eu non lorem ipsum vitae viverra pretium. Et natoque ut quisque amet consequat duis malesuada ut lacus.
              </p>
              <div className="card-fancy p-4 mt-4 bg-primary text-white">
                <h4 className="text-white mb-2">Driving Business Success</h4>
                <p className="mb-0 text-white-50">Through data-driven strategies and user-centric design approaches.</p>
              </div>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>

 

    {/* ── 8. Contact Summary ── */}
    <section className="ap-contact-bg">
      <Container>
        <div className="contact-box card-fancy p-5">
          <Row className="g-5 align-items-center">
            <Col lg={5}>
              <div className="img-fancy mb-0">
                <img src="https://hirealea.tokotema.xyz/wp-content/uploads/2025/10/portrait-of-asian-girl-with-tablet-drinks-coffee-2023-11-27-05-13-38-utc-2.png" alt="Contact" className="w-100" />
              </div>
            </Col>
            <Col lg={7}>
              <SectionHeading subtitle="Contact Me" title="Get In Touch" />
              <p className="ap-body-text mb-4">Et tristique elementum quis turpis. Turpis nibh luctus vitae et leo nibh. Tellus cras nunc eu non lorem ipsum vitae viverra pretium.</p>
              
              <Row className="g-4 mb-4">
                <Col sm={6}>
                  <div className="d-flex align-items-center gap-3">
                    <div className="icon-circle"><Mail size={20} /></div>
                    <div>
                      <p className="text-muted mb-0 small uppercase fw-bold">Email</p>
                      <p className="fw-bold mb-0">contact@alex.com</p>
                    </div>
                  </div>
                </Col>
                <Col sm={6}>
                  <div className="d-flex align-items-center gap-3">
                    <div className="icon-circle"><Phone size={20} /></div>
                    <div>
                      <p className="text-muted mb-0 small uppercase fw-bold">Phone</p>
                      <p className="fw-bold mb-0">+62 123 456 789</p>
                    </div>
                  </div>
                </Col>
                <Col sm={6}>
                  <div className="d-flex align-items-center gap-3">
                    <div className="icon-circle"><Globe size={20} /></div>
                    <div>
                      <p className="text-muted mb-0 small uppercase fw-bold">Website</p>
                      <p className="fw-bold mb-0">hirealea.com</p>
                    </div>
                  </div>
                </Col>
                <Col sm={6}>
                  <div className="d-flex align-items-center gap-3">
                    <div className="icon-circle"><MapPin size={20} /></div>
                    <div>
                      <p className="text-muted mb-0 small uppercase fw-bold">Location</p>
                      <p className="fw-bold mb-0">London, UK</p>
                    </div>
                  </div>
                </Col>
              </Row>
              <a href="#contact" className="btn-primary-custom px-5">Message Me <ArrowUpRight size={18} /></a>
            </Col>
          </Row>
        </div>
      </Container>
    </section>

    {/* ─── Page Styles ─── */}
    <style>{`
      .about-page {
        background-color: var(--bg-main);
      }

      .ap-header {
        background: var(--bg-accent);
        padding: 160px 0 100px;
        position: relative;
        overflow: hidden;
      }

      .ap-glow {
        position: absolute;
        width: 400px;
        height: 400px;
        border-radius: 50%;
        filter: blur(140px);
        opacity: 0.15;
        z-index: 0;
      }
      .ap-glow-l { background: var(--primary); top: -100px; left: -100px; }
      .ap-glow-r { background: var(--accent); bottom: -100px; right: -100px; }

      .ap-breadcrumb {
        list-style: none;
        display: flex;
        justify-content: center;
        gap: 12px;
        padding: 0;
        margin: 0;
        font-weight: 500;
        color: var(--text-secondary);
      }
      .ap-breadcrumb a { color: inherit; text-decoration: none; transition: 0.3s; }
      .ap-breadcrumb a:hover { color: var(--primary); }
      .ap-sep { color: var(--primary); }
      .ap-active { color: var(--primary); weight: 700; }

      .ap-body-text {
        font-size: 1.1rem;
        color: var(--text-secondary);
        line-height: 1.8;
      }

      .ap-stats-bg {
        background: var(--bg-card);
        padding: 100px 0;
      }

      .experience-item {
        transition: all 0.3s ease;
      }
      .experience-item:hover {
        padding-left: 20px !important;
        border-bottom-color: var(--primary) !important;
      }

      .dot-primary {
        width: 8px;
        height: 8px;
        background: var(--primary);
        border-radius: 50%;
        display: inline-block;
      }

      .ap-skills-bg {
        background: var(--bg-accent);
      }

      .team-img-wrap {
        position: relative;
        overflow: hidden;
      }
      .team-overlay {
        position: absolute;
        bottom: -60px;
        left: 0; right: 0;
        background: rgba(244, 63, 94, 0.9);
        backdrop-filter: blur(5px);
        padding: 15px;
        justify-content: center;
        transition: all 0.4s ease;
      }
      .team-overlay a { color: white; transition: 0.3s; }
      .team-overlay a:hover { transform: scale(1.2); }
      .team-card:hover .team-overlay {
        bottom: 0;
      }

      .icon-circle {
        width: 48px;
        height: 48px;
        background: var(--bg-accent);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--primary);
        border: 1px solid var(--border);
      }

      .ap-contact-bg {
        padding-bottom: 120px;
      }

      @media (max-width: 992px) {
        .ap-page-title { font-size: 3rem; }
      }
    `}</style>
  </div>
);

export default AboutPage;
