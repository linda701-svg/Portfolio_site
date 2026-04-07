import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';

const skills = [
  { name: "Figma", level: "99%", icon: "https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/figma.png" },
  { name: "WordPress", level: "95%", icon: "https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/wordpress.png" },
  { name: "Development", level: "92%", icon: "https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/app-development.png" },
  { name: "Web Design", level: "98%", icon: "https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/graphic-designer.png" },
  { name: "Sketch", level: "90%", icon: "https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/sketch.png" },
  { name: "Xd", level: "96%", icon: "https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/experience.png" },
];

const Skills = () => {
  return (
    <section id="skills" className="skills-section py-section">
      <Container>
        <div className="section-header text-center mb-5 pb-4">
          <span className="eyebrow">Expertise</span>
          <h2 className="title-modern mt-3">Technical <span className="text-gradient">Proficiency</span></h2>
        </div>
        
        <Row className="g-4">
          {skills.map((skill, index) => (
            <Col lg={4} md={6} key={index}>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="skill-bento-card"
              >
                <div className="skill-icon-bento">
                  <div className="skill-glow"></div>
                  <img src={skill.icon} alt={skill.name} />
                </div>
                <div className="skill-info-bento">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <h4 className="skill-name-bento">{skill.name}</h4>
                    <span className="skill-percent-bento">{skill.level}</span>
                  </div>
                  <div className="skill-bar-container">
                    <div className="skill-bar-fill" style={{ width: skill.level }}></div>
                  </div>
                </div>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
      <style>{`
        .skill-bento-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          padding: 30px;
          border-radius: 24px;
          display: flex;
          align-items: center;
          gap: 20px;
          transition: all 0.4s ease;
          position: relative;
          overflow: hidden;
        }
        .skill-bento-card:hover {
          background: var(--bg-accent);
          border-color: var(--primary-color);
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(0,0,0,0.05);
        }
        .skill-icon-bento {
          width: 50px;
          height: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--bg-dark);
          border-radius: 12px;
          padding: 10px;
          position: relative;
          z-index: 1;
        }
        .skill-glow {
          position: absolute;
          width: 100%;
          height: 100%;
          background: var(--primary-color);
          filter: blur(15px);
          opacity: 0;
          transition: opacity 0.4s ease;
          z-index: -1;
        }
        .skill-bento-card:hover .skill-glow {
          opacity: 0.4;
        }
        .skill-icon-bento img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }
        .skill-info-bento {
          flex-grow: 1;
        }
        .skill-name-bento {
          font-size: 1.1rem;
          font-weight: 700;
          margin-bottom: 0;
          color: var(--text-white);
        }
        .skill-bar-container {
          height: 6px;
          background: var(--bg-dark);
          border-radius: 10px;
          overflow: hidden;
        }
        .skill-bar-fill {
          height: 100%;
          background: var(--primary-color);
          border-radius: 10px;
        }
        .skill-percent-bento {
          font-weight: 800;
          color: var(--primary-color);
          font-size: 0.9rem;
        }
      `}</style>
    </section>
  );
};

export default Skills;
