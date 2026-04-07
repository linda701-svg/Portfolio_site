import React, { useState, useEffect, useRef } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion, useInView } from 'framer-motion';
import {
  ChevronRight, ArrowUpRight, Download, Star, Quote,
  ChevronLeft, Phone, Mail, Twitter
} from 'lucide-react';

/* ─── Data ─── */
const personalInfo = [
  { label: 'Name', value: 'Saira Karim' },
  { label: 'Phone', value: '+(234) 567-8910' },
  { label: 'Email', value: 'example@domain.com' },
  { label: 'Twitter', value: 'Sairakarim0011' },
];

const skills = [
  { name: 'Figma', level: 99, icon: 'https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/figma.png' },
  { name: 'WordPress', level: 99, icon: 'https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/wordpress.png' },
  { name: 'Web Development', level: 95, icon: 'https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/app-development.png' },
  { name: 'Web Design', level: 97, icon: 'https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/graphic-designer.png' },
  { name: 'Sketch', level: 93, icon: 'https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/sketch.png' },
  { name: 'Xd', level: 99, icon: 'https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/experience.png' },
  { name: 'Video Editing', level: 94, icon: 'https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/montage.png' },
  { name: 'Mobile App', level: 90, icon: 'https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/user-interface.png' },
];

const services = [
  { title: 'UI/ UX Design', image: 'https://kits.roxthemes.com/saira/wp-content/uploads/elementor/thumbs/marketing-strategy-r4fsz7vud2gfbsbfn46p3p0uynztkhq6t72wwk7uts.jpg' },
  { title: 'Web Design', image: 'https://kits.roxthemes.com/saira/wp-content/uploads/elementor/thumbs/Website-design-r4fsz7vud2gfbsbfn46p3p0uynztkhq6t72wwk7uts.jpg' },
  { title: 'Web Development', image: 'https://kits.roxthemes.com/saira/wp-content/uploads/elementor/thumbs/Programing-r4fsz7vud2gfbsbfn46p3p0uynztkhq6t72wwk7uts.jpg' },
  { title: 'WordPress', image: 'https://kits.roxthemes.com/saira/wp-content/uploads/elementor/thumbs/Website-design-r4fsz7vud2gfbsbfn46p3p0uynztkhq6t72wwk7uts.jpg' },
  { title: 'SEO', image: 'https://kits.roxthemes.com/saira/wp-content/uploads/elementor/thumbs/erft-1-r4fsz7vud2gfbsbfn46p3p0uynztkhq6t72wwk7uts.webp' },
  { title: 'Digital Marketing', image: 'https://kits.roxthemes.com/saira/wp-content/uploads/elementor/thumbs/Graphic-r4fsz7vud2gfbsbfn46p3p0uynztkhq6t72wwk7uts.jpg' },
];

const stats = [
  { value: 10, suffix: '+', label: 'Years of Experience' },
  { value: 6, suffix: 'k+', label: 'Project Completed' },
  { value: 12, suffix: 'k+', label: 'Happy Customers' },
];

const testimonials = [
  { name: 'Robert J.', role: 'CEO at Acme', text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.', image: 'https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/avatar-3-150x150.png' },
  { name: 'Janica Z.', role: 'Designation', text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.', image: 'https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/avatar-1-150x150.png' },
  { name: 'Justin B.', role: 'Designation', text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.', image: 'https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/avatar-2-150x150.png' },
  { name: 'Robert J.', role: 'CEO at Acme', text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.', image: 'https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/avatar-3-150x150.png' },
  { name: 'Janica Z.', role: 'Designation', text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.', image: 'https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/avatar-1-150x150.png' },
];

/* ─── Animated Counter ─── */
const AnimCounter = ({ value, suffix }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / 2000, 1);
      setCount(Math.floor(p * value));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, value]);
  return <span ref={ref}>{count}{suffix}</span>;
};

/* ─── Testimonial Carousel ─── */
const TestiSlider = () => {
  const [slide, setSlide] = useState(0);
  const [per, setPer] = useState(3);
  useEffect(() => {
    const f = () => { if (window.innerWidth < 768) setPer(1); else if (window.innerWidth < 1024) setPer(2); else setPer(3); };
    f(); window.addEventListener('resize', f);
    return () => window.removeEventListener('resize', f);
  }, []);
  const max = Math.max(0, testimonials.length - per);
  return (
    <div className="ap-carousel">
      <div className="ap-car-track" style={{ transform: `translateX(-${slide * (100 / per)}%)` }}>
        {testimonials.map((t, i) => (
          <div key={i} className="ap-car-slide" style={{ flex: `0 0 ${100 / per}%` }}>
            <div className="ap-testi-card">
              <div className="ap-stars">{[...Array(5)].map((_, j) => <Star key={j} size={14} fill="#fcb900" stroke="#fcb900" />)}</div>
              <div className="ap-testi-bio">
                <div className="ap-testi-bio-l">
                  <img src={t.image} alt={t.name} className="ap-avatar" />
                  <div><strong className="ap-tname">{t.name}</strong><p className="ap-trole">{t.role}</p></div>
                </div>
                <Quote size={30} className="ap-quote-icon" />
              </div>
              <p className="ap-ttext">"{t.text}"</p>
            </div>
          </div>
        ))}
      </div>
      {max > 0 && (
        <div className="ap-car-ctrl">
          <button onClick={() => setSlide(s => Math.max(s - 1, 0))} disabled={slide === 0} className="ap-car-btn" aria-label="Prev"><ChevronLeft size={18} /></button>
          <div className="ap-dots">{Array.from({ length: max + 1 }).map((_, i) => <button key={i} className={`ap-dot${slide === i ? ' active' : ''}`} onClick={() => setSlide(i)} />)}</div>
          <button onClick={() => setSlide(s => Math.min(s + 1, max))} disabled={slide === max} className="ap-car-btn" aria-label="Next"><ChevronRight size={18} /></button>
        </div>
      )}
    </div>
  );
};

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
          <h1 className="ap-page-title">About Me</h1>
          <ul className="ap-breadcrumb">
            <li><a href="/">Home</a></li>
            <li className="ap-sep"><ChevronRight size={14} /></li>
            <li className="ap-active">About Me</li>
          </ul>
        </motion.div>
      </Container>
    </section>

    {/* ── 2. Bio Section ── */}
    <section className="ap-bio-section">
      <Container>
        <Row className="align-items-center g-5">

          {/* Image col */}
          <Col lg={5} className="order-1">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="ap-img-wrapper">
              <img
                src="https://kits.roxthemes.com/saira/wp-content/uploads/elementor/thumbs/About-me-r4fsz7vrbfincxsykszffubz95weun8m2q906v18js.webp"
                alt="About Saira"
                className="ap-profile-img"
              />
              <div className="ap-blob ap-blob-orange" />
              <div className="ap-blob ap-blob-yellow" />
            </motion.div>
          </Col>

          {/* Text col */}
          <Col lg={7} className="order-2">
            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <p className="ap-eyebrow">About Me</p>
              <h2 className="ap-bio-heading">Get a website that will make a lasting impression on your audience!!!</h2>
              <p className="ap-body-text mb-4">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
              </p>

              {/* Info grid */}
              <div className="ap-info-grid">
                {personalInfo.map((info, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="ap-info-item"
                  >
                    <span className="ap-info-label">{info.label}:</span>
                    <span className="ap-info-value">{info.value}</span>
                  </motion.div>
                ))}
              </div>

              {/* Buttons */}
              <div className="ap-btn-group">
                <motion.a href="#contact" className="ap-btn-primary" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                  Contact me <ArrowUpRight size={18} />
                </motion.a>
                <motion.a href="#" className="ap-btn-outline" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                  Download my resume <Download size={18} />
                </motion.a>
              </div>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>

    {/* ── 3. Skills ── */}
    <section className="ap-skills-section">
      <Container>
        <div className="text-center mb-5">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="ap-section-heading">
            My Work <span className="ap-highlight">Skills</span>
          </motion.h2>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.2 }} className="ap-subtitle">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
          </motion.p>
        </div>
        <Row className="g-4">
          {skills.map((skill, i) => (
            <Col lg={3} md={4} sm={6} key={i}>
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.08 }} className="ap-skill-card">
                <img src={skill.icon} alt={skill.name} className="ap-skill-icon" />
                <h5 className="ap-skill-name">{skill.name}</h5>
                <div className="ap-skill-bar-wrap">
                  <div className="ap-skill-bar">
                    <motion.div className="ap-skill-fill" initial={{ width: 0 }} whileInView={{ width: `${skill.level}%` }} transition={{ duration: 1.4, delay: 0.2 + i * 0.08 }} />
                  </div>
                  <span className="ap-skill-pct">{skill.level}%</span>
                </div>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>

    {/* ── 4. My Services ── */}
    <section className="ap-services-section">
      <Container>
        <div className="text-center mb-5">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="ap-section-heading">
            My <span className="ap-highlight">Services</span>
          </motion.h2>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.2 }} className="ap-subtitle">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
          </motion.p>
        </div>
        <Row className="g-4">
          {services.map((svc, i) => (
            <Col lg={4} md={6} key={i}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="ap-svc-card"
              >
                <div className="ap-svc-header">
                  <h4 className="ap-svc-title">{svc.title}</h4>
                </div>
                <div className="ap-svc-dividers">
                  <span className="ap-svc-div ap-div-primary" />
                  <span className="ap-svc-div ap-div-dark" />
                </div>
                <div className="ap-svc-img-wrap">
                  <img src={svc.image} alt={svc.title} className="ap-svc-img" loading="lazy" />
                </div>
                <a href="/services" className="ap-svc-arrow" aria-label={svc.title}>
                  <ArrowUpRight size={18} />
                </a>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>

    {/* ── 5. Stats ── */}
    <section className="ap-stats-section">
      <Container>
        <Row className="justify-content-center g-4">
          {stats.map((s, i) => (
            <Col lg={4} md={4} sm={12} key={i}>
              <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: i * 0.15 }} className="ap-stat-card text-center">
                <h2 className="ap-stat-value"><AnimCounter value={s.value} suffix={s.suffix} /></h2>
                <p className="ap-stat-label">{s.label}</p>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>

    {/* ── 6. Testimonials ── */}
    <section className="ap-testi-section">
      <Container>
        <div className="text-center mb-5">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="ap-section-heading">
            What My <span className="ap-highlight">Clients Say</span>
          </motion.h2>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.2 }} className="ap-subtitle">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
          </motion.p>
        </div>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.7 }}>
          <TestiSlider />
        </motion.div>
      </Container>
    </section>

    {/* ─── All Styles ─── */}
    <style>{`
      .about-page {
        --ap-primary: var(--primary-color, #f43f5e);
        --ap-secondary: var(--secondary-color, #fb7185);
        --ap-bg: var(--bg-dark, #ffffff);
        --ap-bg2: var(--bg-accent, #f1f5f9);
        --ap-card: var(--bg-card, #fafafa);
        --ap-border: var(--border, rgba(0,0,0,0.08));
        --ap-gray: var(--text-gray, #475569);
        --ap-white: var(--text-white, #0f172a);
        font-family: 'Poppins', sans-serif;
        background: var(--ap-bg);
        color: var(--ap-white);
      }

      /* ── Header ── */
      .ap-header {
        position: relative;
        background: var(--ap-bg2);
        padding: 100px 0 60px;
        overflow: hidden;
        border-bottom: 1px solid var(--ap-border);
      }
      .ap-glow {
        position: absolute;
        border-radius: 50%;
        pointer-events: none;
      }
      .ap-glow-l { width: 350px; height: 350px; background: var(--ap-primary); filter: blur(160px); opacity: 0.12; top: -80px; left: -100px; }
      .ap-glow-r { width: 280px; height: 280px; background: var(--ap-secondary); filter: blur(140px); opacity: 0.1; bottom: -60px; right: -80px; }
      .ap-page-title {
        font-family: 'Outfit', sans-serif;
        font-size: 3.8rem;
        font-weight: 800;
        color: var(--ap-white);
        margin-bottom: 16px;
        letter-spacing: -1px;
      }
      .ap-breadcrumb {
        list-style: none;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 0; margin: 0;
        font-size: 0.95rem;
      }
      .ap-breadcrumb a { color: var(--ap-gray); text-decoration: none; transition: color 0.3s; }
      .ap-breadcrumb a:hover { color: var(--ap-primary); }
      .ap-sep { color: var(--ap-primary); display: flex; align-items: center; }
      .ap-active { color: var(--ap-primary); font-weight: 600; }

      /* ── Bio Section ── */
      .ap-bio-section {
        background: var(--ap-bg);
        padding: 100px 0;
      }
      .ap-img-wrapper {
        position: relative;
        display: flex;
        justify-content: center;
      }
      .ap-profile-img {
        width: 100%;
        max-width: 460px;
        border-radius: 24px;
        position: relative;
        z-index: 2;
        box-shadow: 0 20px 60px rgba(0,0,0,0.5);
      }
      .ap-blob {
        position: absolute;
        border-radius: 50%;
        z-index: 1;
        pointer-events: none;
        filter: blur(0px);
      }
      .ap-blob-orange {
        width: 160px; height: 160px;
        background: var(--ap-primary);
        opacity: 0.5;
        bottom: -20px; left: 10px;
      }
      .ap-blob-yellow {
        width: 110px; height: 110px;
        background: var(--ap-secondary);
        opacity: 0.5;
        top: -15px; right: 20px;
      }
      .ap-eyebrow {
        font-size: 0.85rem;
        font-weight: 600;
        letter-spacing: 2px;
        text-transform: uppercase;
        color: var(--ap-primary);
        margin-bottom: 12px;
      }
      .ap-bio-heading {
        font-family: 'Outfit', sans-serif;
        font-size: 2.1rem;
        font-weight: 800;
        color: var(--ap-white);
        margin-bottom: 16px;
        line-height: 1.3;
      }
      .ap-body-text {
        color: var(--ap-gray);
        font-size: 0.95rem;
        line-height: 1.8;
      }
      .ap-info-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 14px 24px;
        margin-bottom: 32px;
        padding: 24px;
        background: var(--ap-card);
        border: 1px solid var(--ap-border);
        border-radius: 16px;
      }
      .ap-info-item {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .ap-info-label {
        font-size: 0.78rem;
        font-weight: 600;
        color: var(--ap-primary);
        text-transform: uppercase;
        letter-spacing: 1px;
      }
      .ap-info-value {
        font-size: 0.9rem;
        color: var(--ap-white);
        font-weight: 500;
      }
      .ap-btn-group {
        display: flex;
        gap: 16px;
        flex-wrap: wrap;
      }
      .ap-btn-primary {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        background: var(--ap-primary);
        color: var(--ap-white);
        border: 2px solid var(--ap-primary);
        padding: 13px 28px;
        border-radius: 50px;
        font-weight: 600;
        font-size: 0.9rem;
        text-decoration: none;
        transition: all 0.35s ease;
        cursor: pointer;
      }
      .ap-btn-primary:hover {
        background: var(--ap-white);
        color: var(--ap-primary);
        border-color: var(--ap-white);
      }
      .ap-btn-outline {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        background: transparent;
        color: var(--ap-white);
        border: 2px solid var(--ap-border);
        padding: 13px 28px;
        border-radius: 50px;
        font-weight: 600;
        font-size: 0.9rem;
        text-decoration: none;
        transition: all 0.35s ease;
        cursor: pointer;
      }
      .ap-btn-outline:hover {
        border-color: var(--ap-primary);
        color: var(--ap-primary);
      }

      /* ── Section Common ── */
      .ap-section-heading {
        font-family: 'Outfit', sans-serif;
        font-size: 2.6rem;
        font-weight: 800;
        color: var(--ap-white);
        margin-bottom: 12px;
      }
      .ap-highlight {
        background: linear-gradient(135deg, var(--ap-primary), var(--ap-secondary));
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }
      .ap-subtitle {
        color: var(--ap-gray);
        max-width: 600px;
        margin: 0 auto;
        font-size: 0.95rem;
        line-height: 1.7;
      }

      /* ── Skills ── */
      .ap-skills-section {
        background: var(--ap-bg2);
        padding: 100px 0;
      }
      .ap-skill-card {
        background: var(--ap-card);
        border: 1px solid var(--ap-border);
        border-radius: 20px;
        padding: 28px 22px;
        text-align: center;
        transition: all 0.35s ease;
        height: 100%;
      }
      .ap-skill-card:hover {
        border-color: var(--ap-primary);
        transform: translateY(-6px);
        box-shadow: 0 16px 40px rgba(255,107,0,0.06);
      }
      .ap-skill-icon { width: 52px; height: 52px; margin-bottom: 12px; object-fit: contain; }
      .ap-skill-name { font-family: 'Outfit', sans-serif; font-size: 1rem; font-weight: 700; color: var(--ap-white); margin-bottom: 16px; }
      .ap-skill-bar-wrap { position: relative; }
      .ap-skill-bar { height: 8px; background: #2a2a2a; border-radius: 8px; overflow: hidden; }
      .ap-skill-fill { height: 100%; background: linear-gradient(90deg, var(--ap-primary), var(--ap-secondary)); border-radius: 8px; }
      .ap-skill-pct { position: absolute; right: 0; top: -24px; font-size: 0.82rem; font-weight: 700; color: var(--ap-primary); }

      /* ── Services ── */
      .ap-services-section {
        background: var(--ap-bg);
        padding: 100px 0;
      }
      .ap-svc-card {
        background: var(--ap-card);
        border: 1px solid var(--ap-border);
        border-radius: 20px;
        padding: 26px 22px;
        position: relative;
        overflow: hidden;
        transition: all 0.4s ease;
        height: 100%;
        display: flex;
        flex-direction: column;
      }
      .ap-svc-card:hover {
        border-color: var(--ap-primary);
        transform: translateY(-8px);
        box-shadow: 0 20px 50px rgba(255,107,0,0.08);
      }
      .ap-svc-header { margin-bottom: 14px; }
      .ap-svc-title { font-family: 'Outfit', sans-serif; font-size: 1.25rem; font-weight: 700; color: var(--ap-white); margin: 0; }
      .ap-svc-dividers { display: flex; gap: 6px; margin-bottom: 18px; }
      .ap-svc-div { height: 3px; border-radius: 3px; flex: 1; }
      .ap-div-primary { background: var(--ap-primary); }
      .ap-div-dark { background: #333; }
      .ap-svc-img-wrap { width: 100%; height: 190px; border-radius: 12px; overflow: hidden; flex-grow: 1; }
      .ap-svc-img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease; }
      .ap-svc-card:hover .ap-svc-img { transform: scale(1.08); }
      .ap-svc-arrow {
        position: absolute;
        bottom: 22px; right: 22px;
        width: 42px; height: 42px;
        border-radius: 50%;
        background: var(--ap-primary);
        color: var(--ap-white);
        display: flex;
        align-items: center;
        justify-content: center;
        text-decoration: none;
        transition: all 0.3s ease;
        box-shadow: 0 4px 14px rgba(255,107,0,0.35);
      }
      .ap-svc-arrow:hover { background: var(--ap-white); color: var(--ap-primary); transform: rotate(45deg); }

      /* ── Stats ── */
      .ap-stats-section {
        background: var(--ap-bg2);
        padding: 80px 0;
        border-top: 1px solid var(--ap-border);
        border-bottom: 1px solid var(--ap-border);
      }
      .ap-stat-card { padding: 20px; }
      .ap-stat-value {
        font-family: 'Outfit', sans-serif;
        font-size: 3.2rem;
        font-weight: 800;
        background: linear-gradient(135deg, var(--ap-primary), var(--ap-secondary));
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        margin-bottom: 6px;
      }
      .ap-stat-label { color: var(--ap-gray); font-size: 0.9rem; margin: 0; }

      /* ── Testimonials ── */
      .ap-testi-section { background: var(--ap-bg); padding: 100px 0; }
      .ap-carousel { overflow: hidden; }
      .ap-car-track { display: flex; transition: transform 0.5s cubic-bezier(.25,.8,.25,1); }
      .ap-car-slide { padding: 0 12px; box-sizing: border-box; }
      .ap-testi-card {
        background: var(--ap-card);
        border: 1px solid var(--ap-border);
        border-radius: 20px;
        padding: 26px 24px;
        transition: all 0.35s ease;
        height: 100%;
      }
      .ap-testi-card:hover { border-color: var(--ap-primary); transform: translateY(-5px); }
      .ap-stars { display: flex; gap: 3px; margin-bottom: 14px; }
      .ap-testi-bio { display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px; }
      .ap-testi-bio-l { display: flex; align-items: center; gap: 12px; }
      .ap-avatar { width: 48px; height: 48px; border-radius: 50%; border: 2px solid var(--ap-border); object-fit: cover; }
      .ap-tname { color: var(--ap-white); font-family: 'Outfit', sans-serif; font-size: 0.92rem; display: block; }
      .ap-trole { color: var(--ap-gray); font-size: 0.78rem; margin: 0; }
      .ap-quote-icon { color: var(--ap-primary); opacity: 0.25; }
      .ap-ttext { color: var(--ap-gray); font-size: 0.88rem; line-height: 1.7; font-style: italic; margin: 0; }
      .ap-car-ctrl { display: flex; align-items: center; justify-content: center; gap: 16px; margin-top: 36px; }
      .ap-car-btn {
        width: 40px; height: 40px;
        border-radius: 50%;
        border: 1px solid var(--ap-border);
        background: var(--ap-card);
        color: var(--ap-white);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: all 0.3s ease;
      }
      .ap-car-btn:hover:not(:disabled) { background: var(--ap-primary); border-color: var(--ap-primary); }
      .ap-car-btn:disabled { opacity: 0.3; cursor: not-allowed; }
      .ap-dots { display: flex; gap: 8px; }
      .ap-dot {
        width: 10px; height: 10px;
        border-radius: 50%;
        border: none;
        background: #333;
        cursor: pointer;
        transition: all 0.3s ease;
        padding: 0;
      }
      .ap-dot.active { background: var(--ap-primary); width: 26px; border-radius: 10px; }

      /* ── Responsive ── */
      @media (max-width: 991px) {
        .ap-page-title { font-size: 2.8rem; }
        .ap-section-heading { font-size: 2rem; }
        .ap-bio-heading { font-size: 1.7rem; }
      }
      @media (max-width: 767px) {
        .ap-page-title { font-size: 2.2rem; }
        .ap-section-heading { font-size: 1.6rem; }
        .ap-header { padding: 80px 0 40px; }
        .ap-bio-section, .ap-skills-section, .ap-services-section, .ap-testi-section { padding: 60px 0; }
        .ap-info-grid { grid-template-columns: 1fr; }
        .ap-btn-group { flex-direction: column; }
        .ap-stat-value { font-size: 2.4rem; }
      }
    `}</style>
  </div>
);

export default AboutPage;
