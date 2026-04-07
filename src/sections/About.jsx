import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { ArrowUpRight, CloudDownload } from 'lucide-react';

const About = () => {
  const stats = [
    { label: "Successful Projects", value: "250+" },
    { label: "Years Experience", value: "10+" },
    { label: "Happy Clients", value: "180+" },
  ];

  return (
    <section id="about" className="about-section py-section">
      <Container>
        <Row className="g-5 align-items-center">
          <Col lg={6}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="about-image-frame"
            >
              <img 
                src="https://kits.roxthemes.com/saira/wp-content/uploads/elementor/thumbs/About-me-r4fsz7vrbfincxsykszffubz95weun8m2q906v18js.webp" 
                alt="About Saira" 
                className="img-fluid"
              />
              <div className="experience-badge">
                <h3>10+</h3>
                <p>Years</p>
                <span className="exp-glow"></span>
              </div>
            </motion.div>
          </Col>
          <Col lg={6}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="section-header text-start mb-4">
                <span className="eyebrow">About Saira Karim</span>
                <h2 className="title-modern mt-3">
                  Turning Complex Idea into <span className="text-gradient">Simple Designs</span>
                </h2>
              </div>
              <p className="text-gray mb-5 fs-5">
                With over a decade of experience in the design industry, I focus on 
                creating intuitive digital products that bridge the gap between 
                business goals and user needs.
              </p>
              
              <div className="stats-bento mb-5">
                {stats.map((stat, index) => (
                  <div key={index} className="bento-stat-item">
                    <h4 className="stat-value text-gradient">{stat.value}</h4>
                    <p className="stat-label">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="d-flex flex-wrap gap-4">
                <a href="#contact" className="btn-primary-custom">
                  Hire Me <ArrowUpRight size={18} />
                </a>
                <a 
                  href="/resume.pdf" 
                  download="Saira_Karim_Resume.pdf" 
                  className="btn-secondary-custom"
                >
                  Download CV <CloudDownload size={18} />
                </a>
              </div>
            </motion.div>
          </Col>
        </Row>
      </Container>
      <style>{`
        .py-section {
          padding: 120px 0;
        }
        .about-image-frame {
          position: relative;
          padding: 15px;
          border: 1px solid var(--border);
          border-radius: 40px;
          background: var(--bg-card);
          box-shadow: 0 10px 40px rgba(0,0,0,0.05);
        }
        .about-image-frame img {
          border-radius: 30px;
          width: 100%;
          height: 500px;
          object-fit: cover;
        }
        .experience-badge {
          position: absolute;
          bottom: 20px;
          right: -20px;
          background: var(--bg-accent);
          border: 1px solid var(--border);
          color: var(--text-white);
          padding: 25px 30px;
          border-radius: 24px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.08);
          text-align: center;
          overflow: hidden;
        }
        .exp-glow {
          position: absolute;
          top: -50px;
          left: -50px;
          width: 100px;
          height: 100px;
          background: var(--primary-color);
          filter: blur(50px);
          opacity: 0.15;
          z-index: 0;
        }
        .experience-badge h3 {
          position: relative;
          z-index: 1;
          font-size: 3rem;
          margin-bottom: 0;
          color: var(--text-white);
          font-weight: 900;
        }
        .experience-badge p {
          position: relative;
          z-index: 1;
          margin-bottom: 0;
          font-weight: 600;
          font-size: 1rem;
          color: var(--primary-color);
          text-transform: uppercase;
          letter-spacing: 2px;
        }
        .eyebrow {
          display: inline-block;
          padding: 6px 16px;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 50px;
          color: var(--primary-color);
          text-transform: uppercase;
          letter-spacing: 2px;
          font-weight: 700;
          font-size: 0.75rem;
        }
        .title-modern {
          font-size: 3.5rem;
          font-weight: 800;
          line-height: 1.1;
          color: var(--text-white);
          letter-spacing: -1px;
        }
        .stats-bento {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }
        .bento-stat-item {
          background: var(--bg-card);
          padding: 25px 20px;
          border-radius: 24px;
          border: 1px solid var(--border);
          text-align: center;
          transition: all 0.3s ease;
        }
        .bento-stat-item:hover {
          background: var(--bg-accent);
          border-color: var(--primary-color);
          transform: translateY(-5px);
        }
        .stat-value {
          font-size: 2.5rem;
          font-weight: 800;
          margin-bottom: 8px;
        }
        .stat-label {
          color: var(--text-gray);
          font-size: 0.85rem;
          margin-bottom: 0;
          text-transform: uppercase;
          font-weight: 600;
          letter-spacing: 1px;
        }
        @media (max-width: 991px) {
          .stats-bento { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
};

export default About;
