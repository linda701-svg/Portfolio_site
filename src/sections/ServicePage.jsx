import React, { useState, useEffect, useRef } from 'react';
import { Container, Row, Col, ProgressBar } from 'react-bootstrap';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, Star, Quote, ChevronRight, ChevronLeft } from 'lucide-react';

/* ───────────────── data ───────────────── */
const services = [
  { title: "UI/ UX Design", image: "https://kits.roxthemes.com/saira/wp-content/uploads/elementor/thumbs/marketing-strategy-r4fsz7vud2gfbsbfn46p3p0uynztkhq6t72wwk7uts.jpg" },
  { title: "Web Design", image: "https://kits.roxthemes.com/saira/wp-content/uploads/elementor/thumbs/Website-design-r4fsz7vud2gfbsbfn46p3p0uynztkhq6t72wwk7uts.jpg" },
  { title: "Web Development", image: "https://kits.roxthemes.com/saira/wp-content/uploads/elementor/thumbs/Programing-r4fsz7vud2gfbsbfn46p3p0uynztkhq6t72wwk7uts.jpg" },
  { title: "WordPress", image: "https://kits.roxthemes.com/saira/wp-content/uploads/elementor/thumbs/Website-design-r4fsz7vud2gfbsbfn46p3p0uynztkhq6t72wwk7uts.jpg" },
  { title: "SEO", image: "https://kits.roxthemes.com/saira/wp-content/uploads/elementor/thumbs/erft-1-r4fsz7vud2gfbsbfn46p3p0uynztkhq6t72wwk7uts.webp" },
  { title: "Digital Marketing", image: "https://kits.roxthemes.com/saira/wp-content/uploads/elementor/thumbs/Graphic-r4fsz7vud2gfbsbfn46p3p0uynztkhq6t72wwk7uts.jpg" },
];

const stats = [
  { value: 10, suffix: "+", label: "Years of Experience" },
  { value: 6, suffix: "k", label: "Project Completed" },
  { value: 12, suffix: "k", label: "Happy Customers" },
];

const skills = [
  { name: "Figma", level: 99, icon: "https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/figma.png" },
  { name: "WordPress", level: 99, icon: "https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/wordpress.png" },
  { name: "Web Development", level: 95, icon: "https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/app-development.png" },
  { name: "Web Design", level: 97, icon: "https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/graphic-designer.png" },
  { name: "Sketch", level: 93, icon: "https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/sketch.png" },
  { name: "Xd", level: 99, icon: "https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/experience.png" },
  { name: "Video Editing", level: 94, icon: "https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/montage.png" },
  { name: "Mobile App", level: 90, icon: "https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/user-interface.png" },
];

const testimonials = [
  { name: "Robert J.", role: "Ceo at Acme", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.", image: "https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/avatar-3-150x150.png" },
  { name: "Janica Z.", role: "Designation", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.", image: "https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/avatar-1-150x150.png" },
  { name: "Justin B.", role: "Designation", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.", image: "https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/avatar-2-150x150.png" },
  { name: "Robert J.", role: "Ceo at Acme", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.", image: "https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/avatar-3-150x150.png" },
  { name: "Janica Z.", role: "Designation", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.", image: "https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/avatar-1-150x150.png" },
  { name: "Justin B.", role: "Designation", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.", image: "https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/avatar-2-150x150.png" },
];

/* ───────────── Animated Counter ───────────── */
const AnimatedCounter = ({ value, suffix }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      setCount(Math.floor(progress * value));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isInView, value]);

  return <span ref={ref}>{count}{suffix}</span>;
};

/* ───────────── Testimonial Carousel ───────────── */
const TestimonialCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slidesPerView, setSlidesPerView] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) setSlidesPerView(1);
      else if (window.innerWidth < 1024) setSlidesPerView(2);
      else setSlidesPerView(3);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxSlide = Math.max(0, testimonials.length - slidesPerView);
  const next = () => setCurrentSlide((p) => Math.min(p + 1, maxSlide));
  const prev = () => setCurrentSlide((p) => Math.max(p - 1, 0));

  return (
    <div className="sp-carousel-wrapper">
      <div className="sp-carousel-track" style={{ transform: `translateX(-${currentSlide * (100 / slidesPerView)}%)` }}>
        {testimonials.map((t, i) => (
          <div key={i} className="sp-carousel-slide" style={{ flex: `0 0 ${100 / slidesPerView}%` }}>
            <div className="sp-testimonial-card">
              <div className="sp-stars">
                {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="#fcb900" stroke="#fcb900" />)}
              </div>
              <div className="sp-testimonial-body">
                <div className="sp-testimonial-bio">
                  <div className="sp-bio-details">
                    <img src={t.image} alt={t.name} className="sp-avatar" />
                    <span className="sp-profile-info">
                      <strong>{t.name}</strong>
                      <p>{t.role}</p>
                    </span>
                  </div>
                  <Quote size={36} className="sp-quote-icon" />
                </div>
                <p className="sp-testimonial-text">"{t.text}"</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      {maxSlide > 0 && (
        <div className="sp-carousel-controls">
          <button onClick={prev} disabled={currentSlide === 0} className="sp-carousel-btn" aria-label="Previous testimonial">
            <ChevronLeft size={20} />
          </button>
          <div className="sp-carousel-dots">
            {Array.from({ length: maxSlide + 1 }).map((_, i) => (
              <button key={i} className={`sp-dot ${currentSlide === i ? 'active' : ''}`} onClick={() => setCurrentSlide(i)} aria-label={`Go to slide ${i + 1}`} />
            ))}
          </div>
          <button onClick={next} disabled={currentSlide === maxSlide} className="sp-carousel-btn" aria-label="Next testimonial">
            <ChevronRight size={20} />
          </button>
        </div>
      )}
    </div>
  );
};

/* ═══════════════════════════════════════════════
   SERVICE PAGE – Full dedicated page
   ═══════════════════════════════════════════════ */
const ServicePage = () => {
  return (
    <div className="service-page">

      {/* ──────── 1. Page Header / Breadcrumb ──────── */}
      <section className="sp-page-header">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center"
          >
            <h1 className="sp-page-title">Services</h1>
            <ul className="sp-breadcrumb">
              <li><a href="/">Home</a></li>
              <li className="sp-separator"><ChevronRight size={14} /></li>
              <li className="sp-active">Services</li>
            </ul>
          </motion.div>
        </Container>
        <div className="sp-header-gradient-left" />
        <div className="sp-header-gradient-right" />
      </section>

      {/* ──────── 2. What Services I'm Providing ──────── */}
      <section className="sp-services-section">
        <Container>
          <div className="text-center mb-5">
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="sp-section-heading"
            >
              What <span className="sp-highlight">Services</span> i'm providing
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="sp-subtitle"
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
            </motion.p>
          </div>

          <Row className="g-4">
            {services.map((service, index) => (
              <Col lg={4} md={6} key={index}>
                <motion.div
                  initial={{ opacity: 0, x: index % 3 === 0 ? -40 : index % 3 === 2 ? 40 : 0, y: index % 3 === 1 ? 30 : 0 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="sp-service-card"
                >
                  <div className="sp-card-header">
                    <h4 className="sp-card-title">{service.title}</h4>
                  </div>
                  <div className="sp-card-dividers">
                    <span className="sp-divider sp-divider-primary" />
                    <span className="sp-divider sp-divider-dark" />
                  </div>
                  <div className="sp-card-image-wrapper">
                    <img src={service.image} alt={service.title} className="sp-card-image" loading="lazy" />
                  </div>
                  <div className="sp-card-arrow-wrap">
                    <a href="#" className="sp-card-arrow" aria-label={`View ${service.title}`}>
                      <ArrowUpRight size={20} />
                    </a>
                  </div>
                </motion.div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* ──────── 3. Why Hire Me ──────── */}
      <section className="sp-why-hire-section">
        <Container>
          <Row className="align-items-center">
            <Col lg={6} className="mb-5 mb-lg-0 order-2 order-lg-1">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="sp-section-heading sp-heading-left">
                  Why <span className="sp-highlight">Hire Me?</span>
                </h2>
                <p className="sp-body-text mb-4">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. 
                  Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus elit sed risus. 
                  Maecenas eget condimentum velit, sit amet feugiat lectus Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
                  Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan
                </p>

                <Row className="mb-4 g-3">
                  {stats.map((stat, index) => (
                    <Col sm={4} key={index}>
                      <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.1 * (index + 1) }}
                        className="sp-stat-box"
                      >
                        <h2 className="sp-stat-value">
                          <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                        </h2>
                        <p className="sp-stat-label">{stat.label}</p>
                      </motion.div>
                    </Col>
                  ))}
                </Row>

                <motion.a
                  href="#"
                  className="sp-btn-primary"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Hire Me <ArrowUpRight size={18} />
                </motion.a>
              </motion.div>
            </Col>
            <Col lg={6} className="order-1 order-lg-2 mb-5 mb-lg-0">
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="sp-hire-image-wrapper"
              >
                <img
                  src="https://kits.roxthemes.com/saira/wp-content/uploads/elementor/thumbs/why-me-r4fsz7vrbfincxsykszffubz95weun8m2q906v18js.webp"
                  alt="Why Hire Me"
                  className="sp-hire-image"
                />
                <motion.div
                  className="sp-blob sp-blob-orange"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                />
                <motion.div
                  className="sp-blob sp-blob-yellow"
                  initial={{ opacity: 0, y: -30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                />
              </motion.div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ──────── 4. My Work Skills ──────── */}
      <section className="sp-skills-section">
        <Container>
          <div className="text-center mb-5">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="sp-section-heading"
            >
              My Work <span className="sp-highlight">Skills</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="sp-subtitle"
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
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="sp-skill-card"
                >
                  <img src={skill.icon} alt={skill.name} className="sp-skill-icon" />
                  <h4 className="sp-skill-name">{skill.name}</h4>
                  <div className="sp-skill-bar-wrapper">
                    <div className="sp-skill-bar">
                      <motion.div
                        className="sp-skill-track"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1.5, delay: 0.2 + index * 0.1 }}
                      />
                    </div>
                    <span className="sp-skill-percent">{skill.level}%</span>
                  </div>
                </motion.div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* ──────── 5. Testimonials ──────── */}
      <section className="sp-testimonials-section">
        <Container>
          <div className="text-center mb-5">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="sp-section-heading"
            >
              What My <span className="sp-highlight">Clients Say</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="sp-subtitle"
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.7 }}
          >
            <TestimonialCarousel />
          </motion.div>
        </Container>
      </section>

      {/* ====== All page styles ====== */}
      <style>{`
        /* ─── Variables ─── */
        .service-page {
          --sp-primary: var(--primary-color, #f43f5e);
          --sp-secondary: var(--secondary-color, #fb7185);
          --sp-bg: var(--bg-dark, #ffffff);
          --sp-bg2: var(--bg-accent, #f1f5f9);
          --sp-card: var(--bg-card, #fafafa);
          --sp-border: var(--border, rgba(0,0,0,0.08));
          --sp-gray: var(--text-gray, #475569);
          --sp-white: var(--text-white, #0f172a);
          font-family: 'Poppins', sans-serif;
        }

        /* ─── Page Header ─── */
        .sp-page-header {
          position: relative;
          background: var(--sp-bg2);
          padding: 100px 0 60px;
          overflow: hidden;
          border-bottom: 1px solid var(--sp-border);
        }
        .sp-header-gradient-left {
          position: absolute;
          left: -120px;
          top: -60px;
          width: 350px;
          height: 350px;
          background: var(--sp-primary);
          filter: blur(160px);
          opacity: 0.12;
          border-radius: 50%;
          pointer-events: none;
        }
        .sp-header-gradient-right {
          position: absolute;
          right: -100px;
          bottom: -80px;
          width: 280px;
          height: 280px;
          background: var(--sp-secondary);
          filter: blur(140px);
          opacity: 0.1;
          border-radius: 50%;
          pointer-events: none;
        }
        .sp-page-title {
          font-family: 'Outfit', sans-serif;
          font-size: 3.8rem;
          font-weight: 800;
          color: var(--sp-white);
          margin-bottom: 16px;
          letter-spacing: -1px;
        }
        .sp-breadcrumb {
          list-style: none;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 0;
          margin: 0;
          font-size: 0.95rem;
        }
        .sp-breadcrumb a {
          color: var(--sp-gray);
          text-decoration: none;
          transition: color 0.3s;
        }
        .sp-breadcrumb a:hover { color: var(--sp-primary); }
        .sp-separator { color: var(--sp-primary); display: flex; align-items: center; }
        .sp-active { color: var(--sp-primary); font-weight: 600; }

        /* ─── Section Common ─── */
        .sp-section-heading {
          font-family: 'Outfit', sans-serif;
          font-size: 2.6rem;
          font-weight: 800;
          color: var(--sp-white);
          margin-bottom: 12px;
        }
        .sp-heading-left { text-align: left; }
        .sp-highlight {
          background: linear-gradient(135deg, var(--sp-primary), var(--sp-secondary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .sp-subtitle {
          color: var(--sp-gray);
          max-width: 600px;
          margin: 0 auto;
          font-size: 0.95rem;
          line-height: 1.7;
        }
        .sp-body-text {
          color: var(--sp-gray);
          font-size: 0.95rem;
          line-height: 1.8;
        }

        /* ─── Services Grid ─── */
        .sp-services-section {
          background: var(--sp-bg);
          padding: 100px 0;
        }
        .sp-service-card {
          background: var(--sp-card);
          border: 1px solid var(--sp-border);
          border-radius: 20px;
          padding: 28px 24px;
          position: relative;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(.25,.8,.25,1);
          height: 100%;
          display: flex;
          flex-direction: column;
        }
        .sp-service-card:hover {
          border-color: var(--sp-primary);
          transform: translateY(-8px);
          box-shadow: 0 20px 50px rgba(255,107,0,0.08);
        }
        .sp-card-header {
          margin-bottom: 16px;
        }
        .sp-card-title {
          font-family: 'Outfit', sans-serif;
          font-size: 1.35rem;
          font-weight: 700;
          color: var(--sp-white);
          margin: 0;
        }
        .sp-card-dividers {
          display: flex;
          gap: 6px;
          margin-bottom: 20px;
        }
        .sp-divider {
          height: 3px;
          border-radius: 3px;
          flex: 1;
        }
        .sp-divider-primary { background: var(--sp-primary); }
        .sp-divider-dark { background: #333; }
        .sp-card-image-wrapper {
          width: 100%;
          height: 200px;
          border-radius: 14px;
          overflow: hidden;
          flex-grow: 1;
        }
        .sp-card-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .sp-service-card:hover .sp-card-image {
          transform: scale(1.08);
        }
        .sp-card-arrow-wrap {
          position: absolute;
          bottom: 24px;
          right: 24px;
          z-index: 2;
        }
        .sp-card-arrow {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: var(--sp-primary);
          color: var(--sp-white);
          text-decoration: none;
          transition: all 0.35s ease;
          box-shadow: 0 4px 15px rgba(255,107,0,0.35);
        }
        .sp-card-arrow:hover {
          background: var(--sp-white);
          color: var(--sp-primary);
          transform: rotate(45deg);
        }

        /* ─── Why Hire Me ─── */
        .sp-why-hire-section {
          background: var(--sp-bg2);
          padding: 100px 0;
        }
        .sp-stat-box {
          padding: 12px 0;
        }
        .sp-stat-value {
          font-family: 'Outfit', sans-serif;
          font-size: 2.4rem;
          font-weight: 800;
          background: linear-gradient(135deg, var(--sp-primary), var(--sp-secondary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 2px;
        }
        .sp-stat-label {
          color: var(--sp-gray);
          font-size: 0.85rem;
          margin: 0;
        }
        .sp-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: var(--sp-primary);
          color: var(--sp-white);
          border: 2px solid var(--sp-primary);
          padding: 14px 32px;
          border-radius: 50px;
          font-weight: 600;
          font-size: 0.95rem;
          text-decoration: none;
          transition: all 0.35s ease;
          cursor: pointer;
        }
        .sp-btn-primary:hover {
          background: var(--sp-white);
          color: var(--sp-primary);
          border-color: var(--sp-white);
          transform: translateY(-3px);
        }

        /* hire image */
        .sp-hire-image-wrapper {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .sp-hire-image {
          width: 100%;
          max-width: 500px;
          border-radius: 20px;
          position: relative;
          z-index: 2;
        }
        .sp-blob {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          z-index: 1;
        }
        .sp-blob-orange {
          width: 190px;
          height: 190px;
          background: var(--sp-primary);
          opacity: 0.5;
          bottom: -30px;
          left: 20px;
        }
        .sp-blob-yellow {
          width: 130px;
          height: 130px;
          background: var(--sp-secondary);
          opacity: 0.5;
          top: -20px;
          right: 30px;
        }

        /* ─── Skills ─── */
        .sp-skills-section {
          background: var(--sp-bg);
          padding: 100px 0;
        }
        .sp-skill-card {
          background: var(--sp-card);
          border: 1px solid var(--sp-border);
          border-radius: 20px;
          padding: 30px 24px;
          text-align: center;
          transition: all 0.35s ease;
          height: 100%;
        }
        .sp-skill-card:hover {
          border-color: var(--sp-primary);
          transform: translateY(-6px);
          box-shadow: 0 16px 40px rgba(255,107,0,0.06);
        }
        .sp-skill-icon {
          width: 56px;
          height: 56px;
          margin-bottom: 14px;
          object-fit: contain;
        }
        .sp-skill-name {
          font-family: 'Outfit', sans-serif;
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--sp-white);
          margin-bottom: 18px;
        }
        .sp-skill-bar-wrapper {
          position: relative;
        }
        .sp-skill-bar {
          height: 8px;
          background: #2a2a2a;
          border-radius: 8px;
          overflow: hidden;
        }
        .sp-skill-track {
          height: 100%;
          background: linear-gradient(90deg, var(--sp-primary), var(--sp-secondary));
          border-radius: 8px;
        }
        .sp-skill-percent {
          position: absolute;
          right: 0;
          top: -26px;
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--sp-primary);
        }

        /* ─── Testimonials ─── */
        .sp-testimonials-section {
          background: var(--sp-bg2);
          padding: 100px 0;
        }
        .sp-carousel-wrapper {
          overflow: hidden;
          position: relative;
        }
        .sp-carousel-track {
          display: flex;
          transition: transform 0.5s cubic-bezier(.25,.8,.25,1);
        }
        .sp-carousel-slide {
          padding: 0 12px;
          box-sizing: border-box;
        }
        .sp-testimonial-card {
          background: var(--sp-card);
          border: 1px solid var(--sp-border);
          border-radius: 20px;
          padding: 30px 28px;
          transition: all 0.35s ease;
          height: 100%;
        }
        .sp-testimonial-card:hover {
          border-color: var(--sp-primary);
          transform: translateY(-5px);
        }
        .sp-stars {
          display: flex;
          gap: 3px;
          margin-bottom: 18px;
        }
        .sp-testimonial-body {}
        .sp-testimonial-bio {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 18px;
        }
        .sp-bio-details {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .sp-avatar {
          width: 52px;
          height: 52px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid var(--sp-border);
        }
        .sp-profile-info strong {
          color: var(--sp-white);
          font-family: 'Outfit', sans-serif;
          font-size: 1rem;
          display: block;
        }
        .sp-profile-info p {
          color: var(--sp-gray);
          font-size: 0.8rem;
          margin: 0;
        }
        .sp-quote-icon {
          color: var(--sp-primary);
          opacity: 0.25;
        }
        .sp-testimonial-text {
          color: var(--sp-gray);
          font-size: 0.92rem;
          line-height: 1.7;
          font-style: italic;
          margin: 0;
        }
        .sp-carousel-controls {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          margin-top: 36px;
        }
        .sp-carousel-btn {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          border: 1px solid var(--sp-border);
          background: var(--sp-card);
          color: var(--sp-white);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .sp-carousel-btn:hover:not(:disabled) {
          background: var(--sp-primary);
          border-color: var(--sp-primary);
        }
        .sp-carousel-btn:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }
        .sp-carousel-dots {
          display: flex;
          gap: 8px;
        }
        .sp-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          border: none;
          background: #333;
          cursor: pointer;
          transition: all 0.3s ease;
          padding: 0;
        }
        .sp-dot.active {
          background: var(--sp-primary);
          width: 28px;
          border-radius: 10px;
        }

        /* ─── Responsive ─── */
        @media (max-width: 991px) {
          .sp-page-title { font-size: 2.8rem; }
          .sp-section-heading { font-size: 2rem; }
          .sp-stat-value { font-size: 1.8rem; }
          .sp-hire-image { max-width: 100%; }
        }
        @media (max-width: 767px) {
          .sp-page-title { font-size: 2.2rem; }
          .sp-section-heading { font-size: 1.6rem; }
          .sp-page-header { padding: 80px 0 40px; }
          .sp-services-section,
          .sp-why-hire-section,
          .sp-skills-section,
          .sp-testimonials-section { padding: 60px 0; }
          .sp-stat-value { font-size: 1.5rem; }
          .sp-card-image-wrapper { height: 180px; }
        }
      `}</style>
    </div>
  );
};

export default ServicePage;
