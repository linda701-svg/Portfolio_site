import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';

const experiences = [
  { role: "Senior UI/UX Designer", company: "Creative Minds Studio", period: "2022 - Present" },
  { role: "Lead Product Designer", company: "Innova Labs", period: "2020 - 2022" },
  { role: "UI Designer", company: "Pixel Craft Agency", period: "2018 - 2020" },
  { role: "Graphic Designer", company: "Artistic Solutions", period: "2017 - 2018" },
  { role: "Junior UI/UX Designer", company: "DesignHub", period: "2016 - 2017" }
];

const Experience = () => {
  return (
    <section id="experience" className="experience-section">
      <Container>
        <div className="section-header text-center mb-5 pb-4">
          <div className="eyebrow">Professional Experience</div>
          <h2 className="section-title">My Journey <br /><span className="text-gradient">Through The Years</span></h2>
        </div>
        
        <div className="experience-list">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="experience-item"
            >
              <Row className="align-items-center">
                <Col md={5}>
                  <h3 className="fs-4 fw-800 mb-2 mb-md-0">{exp.role}</h3>
                </Col>
                <Col md={4}>
                  <p className="text-secondary fs-5 mb-2 mb-md-0">{exp.company}</p>
                </Col>
                <Col md={3} className="text-md-end">
                  <span className="period-badge">{exp.period}</span>
                </Col>
              </Row>
            </motion.div>
          ))}
        </div>
      </Container>
      <style>{`
        .experience-section {
          background-color: var(--bg-accent);
          padding: 120px 0;
        }
        .experience-list {
          max-width: 1000px;
          margin: 0 auto;
        }
        .experience-item {
          padding: 40px 0;
          border-bottom: 1px solid var(--border);
          transition: all 0.3s ease;
        }
        .experience-item:last-child {
          border-bottom: none;
        }
        .experience-item:hover {
          transform: translateX(10px);
        }
        .experience-item:hover h3 {
          color: var(--primary);
        }
        .period-badge {
          display: inline-block;
          padding: 8px 20px;
          background: white;
          border: 1px solid var(--border);
          border-radius: 100px;
          font-weight: 700;
          font-size: 0.9rem;
          color: var(--text-primary);
        }
        .experience-item:hover .period-badge {
          background: var(--text-primary);
          color: white;
          border-color: var(--text-primary);
        }
        @media (max-width: 767px) {
          .experience-item { padding: 30px 0; }
          .experience-item:hover { transform: none; }
        }
      `}</style>
    </section>
  );
};

export default Experience;

