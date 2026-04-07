import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { ArrowUpRight, Layout, Code, Smartphone, Rocket, Search, Edit3 } from 'lucide-react';

const services = [
  {
    title: "UI/UX Design",
    description: "Creating beautiful, intuitive, and user-centered digital experiences for web and mobile.",
    icon: <Layout size={32} />,
  },
  {
    title: "Web Design",
    description: "Modern and responsive website designs that convert visitors into loyal customers.",
    icon: <Edit3 size={32} />,
  },
  {
    title: "Development",
    description: "Building fast, scalable, and secure web applications using the latest technologies.",
    icon: <Code size={32} />,
  },
  {
    title: "App Design",
    description: "Sleek and functional mobile application designs for both iOS and Android platforms.",
    icon: <Smartphone size={32} />,
  },
  {
    title: "Digital Growth",
    description: "Strategic solutions to help your business scale and reach new heights in the digital space.",
    icon: <Rocket size={32} />,
  },
  {
    title: "SEO Strategy",
    description: "Optimizing your digital presence to rank higher and attract more organic traffic.",
    icon: <Search size={32} />,
  }
];

const Services = () => {
  return (
    <section id="services" className="services-section py-section">
      <Container>
        <div className="section-header text-center mb-5 pb-4">
          <span className="eyebrow">Solutions</span>
          <h2 className="title-modern mt-3">Digital <span className="text-gradient">Services</span></h2>
        </div>
        
        <Row className="g-4">
          {services.map((service, index) => (
            <Col lg={4} md={6} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="service-bento-card h-100"
              >
                <div className="service-icon-wrap">
                  <div className="icon-glow"></div>
                  {service.icon}
                </div>
                <h3 className="service-title-modern">{service.title}</h3>
                <p className="service-desc">{service.description}</p>
                <div className="service-footer">
                  <a href="/services" className="learn-more">
                    Explore <ArrowUpRight size={18} />
                  </a>
                </div>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
      <style>{`
        .service-bento-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          padding: 40px;
          border-radius: 32px;
          transition: all 0.4s ease;
          display: flex;
          flex-direction: column;
          position: relative;
          overflow: hidden;
        }
        .service-bento-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 4px;
          background: var(--primary-color);
          opacity: 0;
          transition: opacity 0.4s ease;
        }
        .service-bento-card:hover {
          background: var(--bg-accent);
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.4);
        }
        .service-bento-card:hover::before {
          opacity: 1;
        }
        .service-icon-wrap {
          margin-bottom: 35px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 60px;
          height: 60px;
          background: var(--bg-accent);
          border: 1px solid var(--border);
          border-radius: 16px;
          position: relative;
          color: var(--primary-color);
          z-index: 1;
        }
        .icon-glow {
          position: absolute;
          width: 100%;
          height: 100%;
          background: var(--primary-color);
          filter: blur(20px);
          opacity: 0;
          border-radius: 50%;
          transition: opacity 0.4s ease;
          z-index: -1;
        }
        .service-bento-card:hover .icon-glow {
          opacity: 0.3;
        }
        .service-bento-card:hover .service-icon-wrap {
          color: var(--text-white);
          border-color: var(--primary-color);
        }
        .service-title-modern {
          font-size: 1.6rem;
          font-weight: 800;
          margin-bottom: 15px;
          color: var(--text-white);
        }
        .service-desc {
          color: var(--text-gray);
          line-height: 1.6;
          margin-bottom: 30px;
          flex-grow: 1;
        }
        .service-footer {
          margin-top: auto;
        }
        .learn-more {
          color: var(--text-white);
          text-decoration: none;
          font-weight: 700;
          font-size: 0.95rem;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s ease;
        }
        .learn-more:hover {
          color: var(--primary-color);
          gap: 12px;
        }
      `}</style>
    </section>
  );
};

export default Services;
