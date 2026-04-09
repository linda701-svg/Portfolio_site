import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';

const services = [
  {
    title: "UI Design",
    description: "Molestie sed viverra turpis sit nulla id enim cras adipiscing elit vestibulum.",
    image: "https://hirealea.tokotema.xyz/wp-content/uploads/2025/10/team-of-ui-ux-web-designer-are-working-together-to-2024-02-16-02-58-23-utc-1.jpg",
  },
  {
    title: "Graphic Design",
    description: "Molestie sed viverra turpis sit nulla id enim cras adipiscing elit vestibulum.",
    image: "https://hirealea.tokotema.xyz/wp-content/uploads/2025/10/business-team-working-on-a-plan-2023-11-27-05-27-35-utc-1.jpg",
  },
  {
    title: "Web Development",
    description: "Molestie sed viverra turpis sit nulla id enim cras adipiscing elit vestibulum.",
    image: "https://hirealea.tokotema.xyz/wp-content/uploads/2025/10/website-development-2023-11-27-05-15-23-utc-1.jpg",
  }
];

const Services = () => {
  return (
    <section id="services" className="services-section">
      <Container>
        <div className="d-flex flex-wrap justify-content-between align-items-end mb-5 gap-4">
          <div className="section-header mb-0">
            <div className="eyebrow">Services Offered</div>
            <h2 className="section-title mb-0">High-End Digital <br /><span className="text-gradient">Solutions</span></h2>
          </div>
          <a href="#contact" className="btn-primary-custom mb-2">
            <Mail size={18} /> Hire Me
          </a>
        </div>
        
        <Row className="g-4">
          {services.map((service, index) => (
            <Col lg={4} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="service-card-new"
              >
                <div className="service-image-wrap">
                  <img src={service.image} alt={service.title} className="service-img" />
                </div>
                <div className="service-body">
                  <h3 className="fs-4 fw-800 mb-3">{service.title}</h3>
                  <p className="text-secondary mb-4">{service.description}</p>
                  <a href="#" className="btn-secondary-custom w-100 justify-content-center">Know More</a>
                </div>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
      <style>{`
        .service-card-new {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 32px;
          overflow: hidden;
          height: 100%;
          transition: all 0.4s ease;
        }
        .service-card-new:hover {
          transform: translateY(-10px);
          box-shadow: var(--shadow-xl);
          border-color: var(--primary);
        }
        .service-image-wrap {
          height: 250px;
          overflow: hidden;
        }
        .service-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }
        .service-card-new:hover .service-img {
          transform: scale(1.1);
        }
        .service-body {
          padding: 40px;
        }
        @media (max-width: 991px) {
          .service-body { padding: 30px; }
        }
      `}</style>
    </section>
  );
};

export default Services;

