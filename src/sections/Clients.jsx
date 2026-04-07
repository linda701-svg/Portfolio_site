import React from 'react';
import { Container } from 'react-bootstrap';

const logos = [
  "https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/logoipsum-216.png",
  "https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/logoipsum-250-1.png",
  "https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/logoipsum-212.png",
  "https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/new-logoipsum-254-2.png",
  "https://kits.roxthemes.com/saira/wp-content/uploads/2024/09/logoipsum-286-1.png"
];

const Clients = () => {
  return (
    <section className="py-5 border-bottom border-secondary border-opacity-10">
      <Container>
        <div className="d-flex flex-wrap justify-content-center justify-content-lg-between align-items-center gap-5 opacity-50 grayscale-hover transition-all">
          {logos.map((logo, index) => (
            <img 
              key={index} 
              src={logo} 
              alt={`Client ${index + 1}`} 
              height="30" 
              className="client-logo"
            />
          ))}
        </div>
      </Container>
      <style>{`
        .grayscale-hover {
          filter: grayscale(100%);
        }
        .grayscale-hover:hover {
          filter: grayscale(0%);
          opacity: 1 !important;
        }
        .client-logo {
          transition: all 0.3s ease;
        }
      `}</style>
    </section>
  );
};

export default Clients;
