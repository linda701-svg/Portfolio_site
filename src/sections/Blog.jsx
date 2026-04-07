import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { ArrowUpRight, Calendar, User } from 'lucide-react';

const blogs = [
  {
    title: "Many desktop publishing packages and web page editors",
    date: "September 25, 2024",
    author: "satec",
    image: "https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/Graphic.webp",
    excerpt: "The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as..."
  },
  {
    title: "There are many variations of passages of Lorem Ipsum available, but the",
    date: "September 25, 2024",
    author: "satec",
    image: "https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/erft-1-1024x681.png",
    excerpt: "It is a long established fact that a reader will be distracted by the readable content of..."
  },
  {
    title: "The standard chunk of Lorem Ipsum used since the 1500s is reproduced",
    date: "September 25, 2024",
    author: "satec",
    image: "https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/blog-2.webp",
    excerpt: "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece..."
  }
];

const Blog = () => {
  return (
    <section id="blog">
      <Container>
        <div className="d-flex flex-wrap justify-content-between align-items-end mb-5">
          <div className="section-title text-start mb-0">
            <h2 className="display-5 fw-bold">From My <span className="text-primary-custom">Blog Post</span></h2>
            <p className="text-gray" style={{ maxWidth: '600px' }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
            </p>
          </div>
          <a href="#" className="btn-primary-custom mb-3 mb-lg-0">
            See All <ArrowUpRight size={18} />
          </a>
        </div>
        <Row>
          {blogs.map((blog, index) => (
            <Col lg={4} md={6} key={index} className="mb-4">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="blog-card rounded-4 overflow-hidden bg-dark-card h-100"
              >
                <div className="blog-image position-relative">
                  <img src={blog.image} alt={blog.title} className="img-fluid w-100 h-100 object-fit-cover" style={{ height: '240px' }} />
                  <div className="blog-date-badge position-absolute bg-primary-custom p-2 text-center text-white">
                    <span className="d-block fw-bold fs-5">25</span>
                    <span className="d-block small">Sep</span>
                  </div>
                </div>
                <div className="p-4">
                  <div className="d-flex gap-3 mb-3 text-gray small">
                    <span className="d-flex align-items-center gap-1"><User size={14} /> {blog.author}</span>
                    <span className="d-flex align-items-center gap-1"><Calendar size={14} /> {blog.date}</span>
                  </div>
                  <h4 className="fw-bold mb-3 blog-title h5">{blog.title}</h4>
                  <p className="text-gray small mb-4">{blog.excerpt}</p>
                  <a href="#" className="text-white fw-bold text-decoration-none d-flex align-items-center gap-2 learn-more-link">
                    Learn More <ArrowUpRight size={18} className="learn-more-icon" />
                  </a>
                </div>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
      <style>{`
        .bg-dark-card {
          background-color: #1a1a1a;
          border: 1px solid #333;
        }
        .blog-card:hover {
          border-color: var(--primary-color);
          transform: translateY(-5px);
          transition: all 0.3s ease;
        }
        .blog-date-badge {
          bottom: 20px;
          right: 20px;
          border-radius: 10px;
          min-width: 60px;
        }
        .blog-title {
          line-height: 1.4;
          transition: color 0.3s ease;
        }
        .blog-card:hover .blog-title {
          color: var(--primary-color);
        }
        .learn-more-link {
          transition: all 0.3s ease;
        }
        .learn-more-icon {
          transition: transform 0.3s ease;
        }
        .learn-more-link:hover {
          color: var(--primary-color) !important;
        }
        .learn-more-link:hover .learn-more-icon {
          transform: translate(3px, -3px);
        }
      `}</style>
    </section>
  );
};

export default Blog;
