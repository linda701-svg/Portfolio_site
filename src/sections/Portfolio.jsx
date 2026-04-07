import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: "FinTech Dashboard App",
    category: "Web App",
    image: "https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/marketing-strategy.jpg",
  },
  {
    title: "E-Commerce Mobile Experience",
    category: "Mobile Design",
    image: "https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/concept-1024x625.jpg",
  },
  {
    title: "Health & Wellness Platform",
    category: "UI/UX",
    image: "https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/blog-2.webp",
  },
  {
    title: "SaaS Marketing Website",
    category: "Web Design",
    image: "https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/Website-design-1024x574.jpg",
  }
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="portfolio-section py-section">
      <Container>
        <div className="d-flex flex-wrap justify-content-between align-items-end mb-5 pb-4">
          <div className="section-header text-start">
            <span className="eyebrow">Portfolio</span>
            <h2 className="title-modern mt-3">Selected <span className="text-gradient">Projects</span></h2>
          </div>
          <a href="#" className="btn-secondary-custom">
            View All Work <ArrowUpRight size={18} />
          </a>
        </div>
        
        <Row className="g-4">
          {projects.map((project, index) => (
            <Col lg={6} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="project-bento-card"
              >
                <div className="project-image-wrap">
                  <img src={project.image} alt={project.title} className="img-fluid w-100" />
                  <div className="project-overlay">
                    <a href="#" className="view-project-btn">
                      <ArrowUpRight size={24} />
                    </a>
                  </div>
                </div>
                <div className="project-info-bento">
                  <span className="project-cat-bento">{project.category}</span>
                  <h3 className="project-title-bento">{project.title}</h3>
                </div>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
      <style>{`
        .project-bento-card {
          border-radius: 32px;
          background: var(--bg-card);
          border: 1px solid var(--border);
          overflow: hidden;
          transition: all 0.4s ease;
          position: relative;
        }
        .project-bento-card:hover {
          transform: translateY(-8px);
          border-color: var(--primary-color);
          box-shadow: 0 20px 40px rgba(0,0,0,0.05);
        }
        .project-image-wrap {
          position: relative;
          overflow: hidden;
          background: var(--bg-accent);
          padding: 20px;
          aspect-ratio: 4/3;
        }
        .project-image-wrap img {
          border-radius: 20px;
          transition: transform 0.6s cubic-bezier(0.165, 0.84, 0.44, 1);
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .project-bento-card:hover .project-image-wrap img {
          transform: scale(1.05);
        }
        .project-overlay {
          position: absolute;
          inset: 0;
          background: rgba(9, 9, 11, 0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.4s ease;
          border-radius: 20px;
          margin: 20px;
        }
        .project-bento-card:hover .project-overlay {
          opacity: 1;
        }
        .view-project-btn {
          width: 60px;
          height: 60px;
          background: var(--primary-color);
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transform: scale(0.5);
          transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          box-shadow: 0 10px 20px rgba(244, 63, 94, 0.2);
        }
        .project-bento-card:hover .view-project-btn {
          transform: scale(1);
        }
        .view-project-btn:hover {
          color: white;
          background: var(--secondary-color);
        }
        .project-info-bento {
          padding: 30px;
        }
        .project-cat-bento {
          display: inline-block;
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--primary-color);
          text-transform: uppercase;
          letter-spacing: 2px;
          margin-bottom: 10px;
        }
        .project-title-bento {
          font-size: 1.6rem;
          font-weight: 800;
          margin-bottom: 0;
          color: var(--text-white);
        }
        @media (max-width: 768px) {
          .project-image-wrap img {
            height: 300px;
          }
        }
      `}</style>
    </section>
  );
};

export default Portfolio;
