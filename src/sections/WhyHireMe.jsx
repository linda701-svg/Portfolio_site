import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const stats = [
  { value: "10+", label: "Years of Experience" },
  { value: "6k+", label: "Project Completed" },
  { value: "12k+", label: "Happy Customers" }
];

const WhyHireMe = () => {
  return (
    <section className="why-hire-section">
      <Container>
        <Row className="align-items-center">
          <Col lg={6} className="mb-5 mb-lg-0">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="display-4 fw-bold mb-4">Why <span className="text-highlight">Hire Me?</span></h2>
              <p className="text-gray mb-5" style={{ fontSize: '1rem', lineHeight: '1.8' }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus elit sed risus. Maecenas eget condimentum velit, ut amet feugiat lectus.
              </p>
              
              <div className="whm-stats-card mb-5">
                <Row className="text-center">
                  {stats.map((stat, index) => (
                    <Col key={index} xs={4} className="border-end border-secondary border-opacity-10 last-border-none">
                      <h2 className="fw-800 mb-1 stat-val">{stat.value}</h2>
                      <p className="text-muted small mb-0">{stat.label}</p>
                    </Col>
                  ))}
                </Row>
              </div>

              <a href="#contact" className="btn-hire-me">
                Hire Me <ArrowUpRight size={18} className="ms-2" />
              </a>
            </motion.div>
          </Col>
          <Col lg={6} className="text-center">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="whm-image-wrapper"
            >
              <div className="whm-circular-container">
                <img 
                  src="https://kits.roxthemes.com/saira/wp-content/uploads/elementor/thumbs/why-me-r4fsz7vrbfincxsykszffubz95weun8m2q906v18js.webp" 
                  alt="Why Hire Me" 
                  className="whm-main-img"
                />
              </div>
              <div className="blob-tl"></div>
              <div className="blob-br"></div>
            </motion.div>
          </Col>
        </Row>
      </Container>
      <style>{`
        .why-hire-section {
          padding: 100px 0;
          background-color: #0b0b0b;
        }
        .text-highlight {
          color: var(--primary-color);
        }
        .whm-stats-card {
          background-color: #0d0d14;
          border: 1px solid #1a1a25;
          border-radius: 16px;
          padding: 30px 20px;
        }
        .stat-val {
          font-family: 'Outfit', sans-serif;
          font-size: 2.2rem;
          color: white;
        }
        .whm-stats-card .col-xs-4:nth-child(2) .stat-val {
          color: var(--primary-color);
        }
        .last-border-none:last-child {
          border-right: none !important;
        }
        .btn-hire-me {
          background-color: var(--primary-color);
          color: white;
          padding: 14px 40px;
          border-radius: 50px;
          font-weight: 700;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          transition: all 0.3s ease;
        }
        .btn-hire-me:hover {
          background-color: white;
          color: var(--primary-color);
          transform: translateY(-3px);
        }
        .whm-image-wrapper {
          position: relative;
          display: inline-block;
          margin-top: 20px;
        }
        .whm-circular-container {
          width: 450px;
          height: 450px;
          border-radius: 50%;
          border: 10px solid var(--primary-color);
          overflow: hidden;
          position: relative;
          z-index: 2;
        }
        .whm-main-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .blob-tl {
          position: absolute;
          width: 130px;
          height: 130px;
          background-color: var(--primary-color);
          border-radius: 50%;
          top: -10px;
          left: -10px;
          z-index: 1;
        }
        .blob-br {
          position: absolute;
          width: 100px;
          height: 100px;
          background-color: var(--secondary-color);
          border-radius: 50%;
          bottom: 40px;
          right: -30px;
          z-index: 3;
        }
        .fw-800 { font-weight: 800; }
        @media (max-width: 991px) {
          .whm-circular-container { width: 320px; height: 320px; }
          .whm-image-wrapper { margin-top: 50px; }
        }
      `}</style>
    </section>
  );
};

export default WhyHireMe;
