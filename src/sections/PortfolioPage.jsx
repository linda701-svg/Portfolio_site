import React, { useState, useEffect, useRef } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ChevronRight, ExternalLink, ZoomIn, Star, Quote, ChevronLeft } from 'lucide-react';

/* ─── Data ─── */
const categories = ['All', 'UI/UX Design', 'Product Design', 'Web Design', 'Animation', 'Web Development'];

const projects = [
  {
    id: 1,
    title: 'Marketing Strategy',
    image: 'https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/marketing-strategy.jpg',
    categories: ['UI/UX Design', 'Web Design', 'Web Development'],
  },
  {
    id: 2,
    title: 'Concept Design',
    image: 'https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/concept-1024x625.jpg',
    categories: ['Product Design', 'Animation'],
  },
  {
    id: 3,
    title: 'Blog Creative',
    image: 'https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/blog-2.webp',
    categories: ['Web Design'],
  },
  {
    id: 4,
    title: 'Website Design',
    image: 'https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/Website-design-1024x574.jpg',
    categories: ['Web Design'],
  },
  {
    id: 5,
    title: 'Graphic Design',
    image: 'https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/Graphic.webp',
    categories: ['UI/UX Design', 'Product Design', 'Web Design'],
  },
  {
    id: 6,
    title: 'Programming',
    image: 'https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/Programing.jpg',
    categories: ['Web Development'],
  },
];

const steps = [
  {
    step: 'STEP 01',
    title: 'Concept',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper.',
    icon: '💡',
  },
  {
    step: 'STEP 02',
    title: 'Design',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper.',
    icon: '✏️',
  },
  {
    step: 'STEP 03',
    title: 'Development',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper.',
    icon: '🚀',
  },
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

const testimonials = [
  { name: 'Robert J.', role: 'CEO at Acme', text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.', image: 'https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/avatar-3-150x150.png' },
  { name: 'Janica Z.', role: 'Designation', text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.', image: 'https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/avatar-1-150x150.png' },
  { name: 'Justin B.', role: 'Designation', text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.', image: 'https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/avatar-2-150x150.png' },
  { name: 'Robert J.', role: 'CEO at Acme', text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.', image: 'https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/avatar-3-150x150.png' },
  { name: 'Janica Z.', role: 'Designation', text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.', image: 'https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/avatar-1-150x150.png' },
  { name: 'Justin B.', role: 'Designation', text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.', image: 'https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/avatar-2-150x150.png' },
];

/* ─── Lightbox Modal ─── */
const Lightbox = ({ project, onClose }) => {
  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <motion.div
      className="pp-lightbox-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="pp-lightbox-content"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="pp-lightbox-close" onClick={onClose}>✕</button>
        <img src={project.image} alt={project.title} className="pp-lightbox-img" />
        <div className="pp-lightbox-info">
          <h4>{project.title}</h4>
          <p>{project.categories.join(', ')}</p>
        </div>
      </motion.div>
    </motion.div>
  );
};

/* ─── Testimonial Carousel ─── */
const TestimonialCarousel = () => {
  const [slide, setSlide] = useState(0);
  const [perView, setPerView] = useState(3);

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 768) setPerView(1);
      else if (window.innerWidth < 1024) setPerView(2);
      else setPerView(3);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const maxSlide = Math.max(0, testimonials.length - perView);

  return (
    <div className="pp-carousel">
      <div className="pp-carousel-track" style={{ transform: `translateX(-${slide * (100 / perView)}%)` }}>
        {testimonials.map((t, i) => (
          <div key={i} className="pp-carousel-slide" style={{ flex: `0 0 ${100 / perView}%` }}>
            <div className="pp-testi-card">
              <div className="pp-testi-stars">
                {[...Array(5)].map((_, j) => <Star key={j} size={14} fill="#fcb900" stroke="#fcb900" />)}
              </div>
              <div className="pp-testi-bio">
                <div className="pp-testi-bio-left">
                  <img src={t.image} alt={t.name} className="pp-testi-avatar" />
                  <div>
                    <strong className="pp-testi-name">{t.name}</strong>
                    <p className="pp-testi-role">{t.role}</p>
                  </div>
                </div>
                <Quote size={32} className="pp-testi-quote-icon" />
              </div>
              <p className="pp-testi-text">"{t.text}"</p>
            </div>
          </div>
        ))}
      </div>
      {maxSlide > 0 && (
        <div className="pp-carousel-controls">
          <button onClick={() => setSlide(s => Math.max(s - 1, 0))} disabled={slide === 0} className="pp-carousel-btn" aria-label="Previous">
            <ChevronLeft size={18} />
          </button>
          <div className="pp-carousel-dots">
            {Array.from({ length: maxSlide + 1 }).map((_, i) => (
              <button key={i} className={`pp-dot${slide === i ? ' active' : ''}`} onClick={() => setSlide(i)} aria-label={`Slide ${i + 1}`} />
            ))}
          </div>
          <button onClick={() => setSlide(s => Math.min(s + 1, maxSlide))} disabled={slide === maxSlide} className="pp-carousel-btn" aria-label="Next">
            <ChevronRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
};

/* ═══════════════════════════════════════════════
   PORTFOLIO PAGE
═══════════════════════════════════════════════ */
const PortfolioPage = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightbox, setLightbox] = useState(null);

  const filtered = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.categories.includes(activeFilter));

  return (
    <div className="portfolio-page">

      {/* ── 1. Page Header ── */}
      <section className="pp-page-header">
        <div className="pp-header-glow pp-glow-left" />
        <div className="pp-header-glow pp-glow-right" />
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center"
          >
            <h1 className="pp-page-title">Portfolio</h1>
            <ul className="pp-breadcrumb">
              <li><a href="/">Home</a></li>
              <li className="pp-sep"><ChevronRight size={14} /></li>
              <li className="pp-active">Portfolio</li>
            </ul>
          </motion.div>
        </Container>
      </section>

      {/* ── 2. Filterable Gallery ── */}
      <section className="pp-gallery-section">
        <Container>
          <div className="text-center mb-5">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="pp-section-heading"
            >
              Look at My <span className="pp-highlight">Portfolio</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="pp-subtitle"
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
            </motion.p>
          </div>

          {/* Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="pp-filter-tabs"
          >
            {categories.map(cat => (
              <button
                key={cat}
                className={`pp-filter-btn${activeFilter === cat ? ' active' : ''}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Gallery Grid */}
          <motion.div layout className="pp-grid">
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="pp-grid-item"
                >
                  <div className="pp-project-card">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="pp-project-img"
                      loading="lazy"
                    />
                    <div className="pp-project-overlay">
                      <div className="pp-project-actions">
                        <button
                          className="pp-project-btn"
                          onClick={() => setLightbox(project)}
                          aria-label={`View ${project.title}`}
                        >
                          <ZoomIn size={20} />
                        </button>
                        <button className="pp-project-btn" aria-label="Open link">
                          <ExternalLink size={20} />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </Container>
      </section>

      {/* ── 3. Work Process ── */}
      <section className="pp-process-section">
        <Container>
          <div className="text-center mb-5">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="pp-section-heading"
            >
              Our Work <span className="pp-highlight">Process</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="pp-subtitle"
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
            </motion.p>
          </div>

          <Row className="g-4">
            {steps.map((step, index) => (
              <Col lg={4} md={12} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="pp-step-card"
                >
                  <div className="pp-step-badge">{step.step}</div>
                  <div className="pp-step-icon">{step.icon}</div>
                  <h4 className="pp-step-title">{step.title}</h4>
                  <p className="pp-step-desc">{step.desc}</p>
                  {index < steps.length - 1 && (
                    <div className="pp-step-connector" />
                  )}
                </motion.div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* ── 4. Skills ── */}
      <section className="pp-skills-section">
        <Container>
          <div className="text-center mb-5">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="pp-section-heading"
            >
              My Work <span className="pp-highlight">Skills</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="pp-subtitle"
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
            </motion.p>
          </div>

          <Row className="g-4">
            {skills.map((skill, index) => (
              <Col lg={3} md={4} sm={6} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="pp-skill-card"
                >
                  <img src={skill.icon} alt={skill.name} className="pp-skill-icon" />
                  <h5 className="pp-skill-name">{skill.name}</h5>
                  <div className="pp-skill-bar-wrap">
                    <div className="pp-skill-bar">
                      <motion.div
                        className="pp-skill-fill"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1.4, delay: 0.2 + index * 0.08 }}
                      />
                    </div>
                    <span className="pp-skill-pct">{skill.level}%</span>
                  </div>
                </motion.div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* ── 5. Testimonials ── */}
      <section className="pp-testi-section">
        <Container>
          <div className="text-center mb-5">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="pp-section-heading"
            >
              What My <span className="pp-highlight">Clients Say</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="pp-subtitle"
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
            </motion.p>
          </div>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.7 }}>
            <TestimonialCarousel />
          </motion.div>
        </Container>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && <Lightbox project={lightbox} onClose={() => setLightbox(null)} />}
      </AnimatePresence>

      {/* ─── All Styles ─── */}
      <style>{`
        .portfolio-page {
          --pp-primary: var(--primary-color, #f43f5e);
          --pp-secondary: var(--secondary-color, #fb7185);
          --pp-bg: var(--bg-dark, #ffffff);
          --pp-bg2: var(--bg-accent, #f1f5f9);
          --pp-card: var(--bg-card, #fafafa);
          --pp-border: var(--border, rgba(0,0,0,0.08));
          --pp-gray: var(--text-gray, #475569);
          --pp-white: var(--text-white, #0f172a);
          font-family: 'Poppins', sans-serif;
          background: var(--pp-bg);
        }

        /* ── Page Header ── */
        .pp-page-header {
          position: relative;
          background: var(--pp-bg2);
          padding: 100px 0 60px;
          overflow: hidden;
          border-bottom: 1px solid var(--pp-border);
        }
        .pp-header-glow {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
        }
        .pp-glow-left {
          width: 350px; height: 350px;
          background: var(--pp-primary);
          filter: blur(160px);
          opacity: 0.12;
          top: -80px; left: -100px;
        }
        .pp-glow-right {
          width: 280px; height: 280px;
          background: var(--pp-secondary);
          filter: blur(140px);
          opacity: 0.1;
          bottom: -60px; right: -80px;
        }
        .pp-page-title {
          font-family: 'Outfit', sans-serif;
          font-size: 3.8rem;
          font-weight: 800;
          color: var(--pp-white);
          margin-bottom: 16px;
          letter-spacing: -1px;
        }
        .pp-breadcrumb {
          list-style: none;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 0; margin: 0;
          font-size: 0.95rem;
        }
        .pp-breadcrumb a { color: var(--pp-gray); text-decoration: none; transition: color 0.3s; }
        .pp-breadcrumb a:hover { color: var(--pp-primary); }
        .pp-sep { color: var(--pp-primary); display: flex; align-items: center; }
        .pp-active { color: var(--pp-primary); font-weight: 600; }

        /* ── Section Headings ── */
        .pp-section-heading {
          font-family: 'Outfit', sans-serif;
          font-size: 2.6rem;
          font-weight: 800;
          color: var(--pp-white);
          margin-bottom: 12px;
        }
        .pp-highlight {
          background: linear-gradient(135deg, var(--pp-primary), var(--pp-secondary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .pp-subtitle {
          color: var(--pp-gray);
          max-width: 600px;
          margin: 0 auto;
          font-size: 0.95rem;
          line-height: 1.7;
        }

        /* ── Gallery ── */
        .pp-gallery-section {
          background: var(--pp-bg);
          padding: 100px 0;
        }
        .pp-filter-tabs {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 10px;
          margin-bottom: 48px;
        }
        .pp-filter-btn {
          padding: 10px 24px;
          border-radius: 50px;
          border: 1px solid var(--pp-border);
          background: var(--pp-card);
          color: var(--pp-gray);
          font-size: 0.88rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
          font-family: 'Poppins', sans-serif;
        }
        .pp-filter-btn:hover {
          border-color: var(--pp-primary);
          color: var(--pp-white);
        }
        .pp-filter-btn.active {
          background: var(--pp-primary);
          border-color: var(--pp-primary);
          color: var(--pp-white);
          box-shadow: 0 4px 15px rgba(255,107,0,0.3);
        }
        .pp-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        .pp-grid-item {}
        .pp-project-card {
          position: relative;
          border-radius: 16px;
          overflow: hidden;
          aspect-ratio: 4/3;
          cursor: pointer;
          border: 1px solid var(--pp-border);
        }
        .pp-project-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .pp-project-card:hover .pp-project-img {
          transform: scale(1.08);
        }
        .pp-project-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.1) 60%);
          opacity: 0;
          transition: opacity 0.35s ease;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          padding-bottom: 28px;
        }
        .pp-project-card:hover .pp-project-overlay {
          opacity: 1;
        }
        .pp-project-actions {
          display: flex;
          gap: 12px;
          transform: translateY(20px);
          transition: transform 0.35s ease;
        }
        .pp-project-card:hover .pp-project-actions {
          transform: translateY(0);
        }
        .pp-project-btn {
          width: 44px; height: 44px;
          border-radius: 50%;
          border: none;
          background: var(--pp-primary);
          color: var(--pp-white);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 14px rgba(255,107,0,0.4);
        }
        .pp-project-btn:hover {
          background: var(--pp-white);
          color: var(--pp-primary);
          transform: scale(1.1);
        }

        /* ── Process ── */
        .pp-process-section {
          background: var(--pp-bg2);
          padding: 100px 0;
        }
        .pp-step-card {
          background: var(--pp-card);
          border: 1px solid var(--pp-border);
          border-radius: 20px;
          padding: 40px 32px;
          position: relative;
          text-align: left;
          transition: all 0.35s ease;
          height: 100%;
        }
        .pp-step-card:hover {
          border-color: var(--pp-primary);
          transform: translateY(-6px);
          box-shadow: 0 16px 40px rgba(255,107,0,0.07);
        }
        .pp-step-badge {
          display: inline-block;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 2px;
          color: var(--pp-primary);
          background: rgba(255,107,0,0.1);
          padding: 5px 14px;
          border-radius: 50px;
          margin-bottom: 20px;
          border: 1px solid rgba(255,107,0,0.2);
        }
        .pp-step-icon {
          font-size: 2.4rem;
          margin-bottom: 16px;
        }
        .pp-step-title {
          font-family: 'Outfit', sans-serif;
          font-size: 1.4rem;
          font-weight: 700;
          color: var(--pp-white);
          margin-bottom: 12px;
        }
        .pp-step-desc {
          color: var(--pp-gray);
          font-size: 0.9rem;
          line-height: 1.7;
          margin: 0;
        }
        .pp-step-connector {
          display: none;
        }

        /* ── Skills ── */
        .pp-skills-section {
          background: var(--pp-bg);
          padding: 100px 0;
        }
        .pp-skill-card {
          background: var(--pp-card);
          border: 1px solid var(--pp-border);
          border-radius: 20px;
          padding: 30px 24px;
          text-align: center;
          transition: all 0.35s ease;
          height: 100%;
        }
        .pp-skill-card:hover {
          border-color: var(--pp-primary);
          transform: translateY(-6px);
          box-shadow: 0 16px 40px rgba(255,107,0,0.06);
        }
        .pp-skill-icon {
          width: 54px; height: 54px;
          margin-bottom: 14px;
          object-fit: contain;
        }
        .pp-skill-name {
          font-family: 'Outfit', sans-serif;
          font-size: 1rem;
          font-weight: 700;
          color: var(--pp-white);
          margin-bottom: 18px;
        }
        .pp-skill-bar-wrap { position: relative; }
        .pp-skill-bar {
          height: 8px;
          background: #2a2a2a;
          border-radius: 8px;
          overflow: hidden;
        }
        .pp-skill-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--pp-primary), var(--pp-secondary));
          border-radius: 8px;
        }
        .pp-skill-pct {
          position: absolute;
          right: 0; top: -26px;
          font-size: 0.82rem;
          font-weight: 700;
          color: var(--pp-primary);
        }

        /* ── Testimonials ── */
        .pp-testi-section {
          background: var(--pp-bg2);
          padding: 100px 0;
        }
        .pp-carousel {
          overflow: hidden;
        }
        .pp-carousel-track {
          display: flex;
          transition: transform 0.5s cubic-bezier(.25,.8,.25,1);
        }
        .pp-carousel-slide {
          padding: 0 12px;
          box-sizing: border-box;
        }
        .pp-testi-card {
          background: var(--pp-card);
          border: 1px solid var(--pp-border);
          border-radius: 20px;
          padding: 28px 26px;
          transition: all 0.35s ease;
          height: 100%;
        }
        .pp-testi-card:hover {
          border-color: var(--pp-primary);
          transform: translateY(-5px);
        }
        .pp-testi-stars {
          display: flex;
          gap: 3px;
          margin-bottom: 16px;
        }
        .pp-testi-bio {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }
        .pp-testi-bio-left {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .pp-testi-avatar {
          width: 50px; height: 50px;
          border-radius: 50%;
          border: 2px solid var(--pp-border);
          object-fit: cover;
        }
        .pp-testi-name {
          color: var(--pp-white);
          font-family: 'Outfit', sans-serif;
          font-size: 0.95rem;
          display: block;
        }
        .pp-testi-role {
          color: var(--pp-gray);
          font-size: 0.78rem;
          margin: 0;
        }
        .pp-testi-quote-icon {
          color: var(--pp-primary);
          opacity: 0.25;
        }
        .pp-testi-text {
          color: var(--pp-gray);
          font-size: 0.88rem;
          line-height: 1.7;
          font-style: italic;
          margin: 0;
        }
        .pp-carousel-controls {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          margin-top: 36px;
        }
        .pp-carousel-btn {
          width: 40px; height: 40px;
          border-radius: 50%;
          border: 1px solid var(--pp-border);
          background: var(--pp-card);
          color: var(--pp-white);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .pp-carousel-btn:hover:not(:disabled) {
          background: var(--pp-primary);
          border-color: var(--pp-primary);
        }
        .pp-carousel-btn:disabled { opacity: 0.3; cursor: not-allowed; }
        .pp-carousel-dots { display: flex; gap: 8px; }
        .pp-dot {
          width: 10px; height: 10px;
          border-radius: 50%;
          border: none;
          background: #333;
          cursor: pointer;
          transition: all 0.3s ease;
          padding: 0;
        }
        .pp-dot.active {
          background: var(--pp-primary);
          width: 26px;
          border-radius: 10px;
        }

        /* ── Lightbox ── */
        .pp-lightbox-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.9);
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }
        .pp-lightbox-content {
          position: relative;
          max-width: 800px;
          width: 100%;
          background: var(--pp-card);
          border-radius: 20px;
          overflow: hidden;
          border: 1px solid var(--pp-border);
        }
        .pp-lightbox-close {
          position: absolute;
          top: 16px; right: 16px;
          width: 36px; height: 36px;
          border-radius: 50%;
          border: none;
          background: rgba(0,0,0,0.5);
          color: var(--pp-white);
          font-size: 1rem;
          cursor: pointer;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.3s;
        }
        .pp-lightbox-close:hover { background: var(--pp-primary); }
        .pp-lightbox-img { width: 100%; display: block; max-height: 60vh; object-fit: cover; }
        .pp-lightbox-info { padding: 20px 24px; }
        .pp-lightbox-info h4 { color: var(--pp-white); font-family: 'Outfit', sans-serif; margin-bottom: 4px; }
        .pp-lightbox-info p { color: var(--pp-gray); font-size: 0.85rem; margin: 0; }

        /* ── Responsive ── */
        @media (max-width: 991px) {
          .pp-page-title { font-size: 2.8rem; }
          .pp-section-heading { font-size: 2rem; }
          .pp-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 767px) {
          .pp-page-title { font-size: 2.2rem; }
          .pp-section-heading { font-size: 1.6rem; }
          .pp-page-header { padding: 80px 0 40px; }
          .pp-gallery-section, .pp-process-section,
          .pp-skills-section, .pp-testi-section { padding: 60px 0; }
          .pp-grid { grid-template-columns: 1fr; }
          .pp-filter-tabs { gap: 8px; }
          .pp-filter-btn { padding: 8px 16px; font-size: 0.82rem; }
        }
      `}</style>
    </div>
  );
};

export default PortfolioPage;
