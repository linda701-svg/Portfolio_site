import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';

const skillList = [
  "User Interface", "User Experience", "Wireframing", 
  "Interaction Design", "Adobe XD", "Design Systems Development", 
  "Usability Testing", "Visual Design"
];

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <Container>
        <Row className="g-5">
          <Col lg={4}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="eyebrow">Skills</div>
              <p className="description-text">
                Amet aenean leo turpis convallis lorem curabitur ut felis bibendum. 
                Quam erat blandit nunc pellentesque vulputate viverra amet sit tellus. 
                Egestas egestas odio tortor sem.
              </p>
            </motion.div>
          </Col>
          <Col lg={8}>
            <Row className="g-3">
              {skillList.map((skill, index) => (
                <Col md={6} key={index}>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    className="skill-pill"
                  >
                    <h3 className="fs-5 fw-700 m-0">{skill}</h3>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
      </Container>
      <style>{`
        .skills-section {
          background-color: var(--bg-main);
          padding: 120px 0;
        }
        .skill-pill {
          background: white;
          border: 1px solid var(--border);
          padding: 25px 35px;
          border-radius: 20px;
          transition: all 0.3s ease;
          height: 100%;
          display: flex;
          align-items: center;
        }
        .skill-pill:hover {
          background: var(--bg-accent);
          border-color: var(--primary);
          transform: translateY(-5px);
          box-shadow: var(--shadow-md);
        }
        .description-text {
          font-size: 1.15rem;
          color: var(--text-secondary);
          line-height: 1.8;
        }
        @media (max-width: 991px) {
          .skills-section { padding: 80px 0; }
        }
      `}</style>
    </section>
  );
};

export default Skills;

