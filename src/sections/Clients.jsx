import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';

const stats = [
  { label: "Website Design", value: 120, suffix: "+" },
  { label: "Mobile App", value: 80, suffix: "+" },
  { label: "Brand Identity", value: 260, suffix: "+" },
];

const Statistics = () => {
  return (
    <section className="stats-section">
      <Container>
        <div className="stats-glass-card">
          <Row className="align-items-center g-4">
            <Col lg={4}>
              <div className="stats-info">
                <h3 className="fs-2 fw-800 mb-3">Project Statistic</h3>
                <p className="text-secondary mb-0">
                  Feugiat nunc diam gravida a orci. Vivamus porta interdum molestie sed in dictum sit massa.
                </p>
              </div>
            </Col>
            <Col lg={8}>
              <Row className="text-center">
                {stats.map((stat, index) => (
                  <Col md={4} key={index}>
                    <div className="stat-item">
                      <motion.h4 
                        initial={{ scale: 0.5, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="stat-number"
                      >
                        {stat.value}{stat.suffix}
                      </motion.h4>
                      <p className="stat-label">{stat.label}</p>
                    </div>
                  </Col>
                ))}
              </Row>
            </Col>
          </Row>
          
          <img 
            src="https://hirealea.tokotema.xyz/wp-content/uploads/2025/10/Decoration-Elipse.png" 
            alt="decoration" 
            className="stats-decoration rotate-slow"
          />
        </div>
      </Container>
      <style>{`
        .stats-section {
          padding: 60px 0;
          margin-top: -60px;
          z-index: 10;
        }
        .stats-glass-card {
          position: relative;
          background: white;
          border: 1px solid var(--border);
          padding: 60px;
          border-radius: 40px;
          box-shadow: var(--shadow-xl);
          overflow: hidden;
        }
        .stat-number {
          font-size: 3.5rem;
          font-weight: 800;
          margin-bottom: 5px;
          color: var(--text-primary);
        }
        .stat-label {
          color: var(--text-secondary);
          font-weight: 600;
          text-transform: uppercase;
          font-size: 0.8rem;
          letter-spacing: 1px;
        }
        .stats-decoration {
          position: absolute;
          top: -30px;
          right: -30px;
          width: 150px;
          opacity: 0.1;
          pointer-events: none;
        }
        .rotate-slow {
          animation: rotation 20s infinite linear;
        }
        @keyframes rotation {
          from { transform: rotate(0deg); }
          to { transform: rotate(359deg); }
        }
        @media (max-width: 991px) {
          .stats-glass-card { padding: 40px 30px; text-align: center; }
          .stat-item { margin-bottom: 30px; }
        }
      `}</style>
    </section>
  );
};

export default Statistics;

