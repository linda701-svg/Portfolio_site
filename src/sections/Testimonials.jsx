import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Alex Rivera",
    role: "CEO at TechFlow",
    text: "Saira's design intuition is unparalleled. She transformed our complex product into an incredibly intuitive experience.",
    image: "https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/avatar-3-150x150.png"
  },
  {
    name: "Sarah Chen",
    role: "Product Lead at Bloom",
    text: "The level of detail and care in her work is amazing. Our users are loving the new interface design.",
    image: "https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/avatar-1-150x150.png"
  },
  {
    name: "James Wilson",
    role: "Founder of Nova Labs",
    text: "Exceptional design work and professional communication. Saira is our go-to designer for all digital products.",
    image: "https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/avatar-2-150x150.png"
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="testimonials-section py-section">
      <Container>
        <div className="section-header text-center mb-5 pb-4">
          <span className="eyebrow">Client Love</span>
          <h2 className="title-modern mt-3">What they <span className="text-gradient">Say</span></h2>
        </div>
        
        <Row className="g-4">
          {testimonials.map((testimonial, index) => (
            <Col lg={4} md={6} key={index}>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="testimonial-bento-card h-100"
              >
                <div className="quote-wrap">
                  <Quote size={40} className="quote-icon" />
                </div>
                <p className="testimonial-text">"{testimonial.text}"</p>
                <div className="testimonial-author">
                  <div className="author-img-wrap">
                    <img src={testimonial.image} alt={testimonial.name} className="author-img" />
                    <div className="img-glow"></div>
                  </div>
                  <div className="author-info">
                    <h5 className="author-name">{testimonial.name}</h5>
                    <p className="author-role">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
      <style>{`
        .testimonial-bento-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          padding: 40px;
          border-radius: 32px;
          display: flex;
          flex-direction: column;
          position: relative;
          transition: all 0.4s ease;
          overflow: hidden;
        }
        .testimonial-bento-card:hover {
          background: var(--bg-accent);
          border-color: var(--primary-color);
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.05);
        }
        .quote-wrap {
          margin-bottom: 25px;
        }
        .quote-icon {
          color: var(--primary-color);
          opacity: 0.2;
          transition: all 0.4s ease;
        }
        .testimonial-bento-card:hover .quote-icon {
          opacity: 0.5;
          transform: scale(1.1);
        }
        .testimonial-text {
          font-size: 1.15rem;
          line-height: 1.7;
          color: var(--text-gray);
          margin-bottom: 30px;
          flex-grow: 1;
        }
        .testimonial-bento-card:hover .testimonial-text {
          color: var(--text-white);
        }
        .testimonial-author {
          display: flex;
          align-items: center;
          gap: 15px;
          border-top: 1px solid var(--border);
          padding-top: 25px;
        }
        .author-img-wrap {
          position: relative;
          width: 50px;
          height: 50px;
        }
        .author-img {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          position: relative;
          z-index: 1;
        }
        .img-glow {
          position: absolute;
          inset: -5px;
          background: var(--primary-color);
          border-radius: 50%;
          filter: blur(10px);
          opacity: 0;
          transition: opacity 0.4s ease;
        }
        .testimonial-bento-card:hover .img-glow {
          opacity: 0.1;
        }
        .author-name {
          font-size: 1.1rem;
          font-weight: 800;
          margin-bottom: 2px;
          color: var(--text-white);
        }
        .author-role {
          font-size: 0.85rem;
          color: var(--primary-color);
          margin-bottom: 0;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
      `}</style>
    </section>
  );
};

export default Testimonials;
