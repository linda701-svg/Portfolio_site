import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="about-section">
      <Container>
        <Row className="g-5 align-items-center">
          <Col lg={5}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="eyebrow">Get to Know Saira</div>
              <h2 className="section-title">
                The Story Behind <br />
                <span className="text-gradient">the Designs</span>
              </h2>
            </motion.div>
          </Col>
          <Col lg={7}>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="about-content">
                <p className="description-text mb-4">
                  At urna enim a massa suspendisse cursus lectus aliquet mattis. Metus nam quam urna facilisi. 
                  Consectetur a congue id eu. Volutpat a eu mi arcu. Sodales facilisis et integer elementum 
                  quis sapien. Tempor et a ac dignissim sed sed sit turpis nibh. Arcu eget turpis libero 
                  lacus mattis vestibulum pretium. Urna vulputate integer cursus gravida lacus odio. 
                  Porttitor diam est lacinia.
                </p>
                <p className="description-text">
                  Et tristique elementum quis turpis. Turpis nibh luctus vitae et leo nibh. Tellus cras 
                  nunc eu non lorem ipsum vitae viverra pretium. Et natoque ut quisque amet consequat. 
                  Duis malesuada ut lacus a bibendum ultricies suscipit. Eu ac augue tincidunt mauris 
                  arcu. Et faucibus vulputate nibh dictumst nibh diam. Egestas euismod libero ultrices sit.
                </p>
              </div>
            </motion.div>
          </Col>
        </Row>
      </Container>
      <style>{`
        .about-section {
          background-color: var(--bg-main);
          overflow: hidden;
        }
        .description-text {
          font-size: 1.15rem;
          color: var(--text-secondary);
          line-height: 1.8;
        }
        @media (max-width: 991px) {
          .about-section { padding: 80px 0; }
          .section-title { margin-bottom: 1rem; }
        }
      `}</style>
    </section>
  );
};

export default About;
