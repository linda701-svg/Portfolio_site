import React from 'react';
import { Container, Row, Col, ProgressBar, Badge } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { ChevronRight, GraduationCap, Briefcase, Award, CheckCircle2 } from 'lucide-react';

const ResumePage = () => {
  const education = [
    { year: '2021 - 2023', title: 'Phd in Horriblensess', place: 'University, Los Angeles' },
    { year: '2017 - 2021', title: 'Computer Science', place: 'Imperialize Los Angeles, CA' },
    { year: '2013 - 2017', title: 'Visual Arts and Design', place: 'Academy of Arts, New York' }
  ];

  const experience = [
    { year: '2019 - Present', title: 'Sr. Software Tester', place: 'Google Inc.' },
    { year: '2015 - 2017', title: 'Sr. Web Developer', place: 'ib-themes ltd.' },
    { year: '2014 - 2015', title: 'Jr. Web Developer', place: 'Creative Gigs.' }
  ];

  const awards = [
    { year: '2015 - 2017', title: 'Graphic Designer', place: 'Web Graphy, Los Angeles, CA' },
    { year: '2014 - 2015', title: 'Jr. Web Developer', place: 'Creative Gigs.' },
    { year: '2015 - 2017', title: 'Best Freelancer', place: 'Fiver & Upwork Top Rated.' }
  ];

  const skills = [
    { name: 'Web Design', value: 90 },
    { name: 'Mobile App', value: 75 },
    { name: 'Web Development', value: 92 },
    { name: 'WordPress', value: 99 }
  ];

  const knowledges = [
    'Web Design', 'Figma', 'WordPress', 'Web Development', 
    'Sketch', 'Xd', 'Video Editing', 'Mobile App', 'SEO Strategy'
  ];

  return (
    <div className="resume-page">
      {/* 1. Header Section */}
      <section className="rp-header">
        <div className="rp-glow rp-glow-l" />
        <div className="rp-glow rp-glow-r" />
        <Container>
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.7 }} 
            className="text-center"
          >
            <h1 className="rp-page-title">Resume</h1>
            <ul className="rp-breadcrumb">
              <li><a href="/">Home</a></li>
              <li className="rp-sep"><ChevronRight size={14} /></li>
              <li className="rp-active">Resume</li>
            </ul>
          </motion.div>
        </Container>
      </section>

      {/* 2. Timeline Sections */}
      <section className="rp-timeline-section">
        <Container>
          <Row className="g-4">
            {/* Education */}
            <Col lg={4}>
              <div className="rp-timeline-col">
                <div className="rp-col-header mb-4">
                  <div className="rp-icon-circle">
                    <GraduationCap size={24} />
                  </div>
                  <h3 className="rp-col-title">Education</h3>
                </div>
                <div className="rp-timeline-list">
                  {education.map((item, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="rp-timeline-item"
                    >
                      <span className="rp-item-year">{item.year}</span>
                      <h5 className="rp-item-title">{item.title}</h5>
                      <p className="rp-item-place">{item.place}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Col>

            {/* Experience */}
            <Col lg={4}>
              <div className="rp-timeline-col">
                <div className="rp-col-header mb-4">
                  <div className="rp-icon-circle">
                    <Briefcase size={24} />
                  </div>
                  <h3 className="rp-col-title">Experience</h3>
                </div>
                <div className="rp-timeline-list">
                  {experience.map((item, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="rp-timeline-item"
                    >
                      <span className="rp-item-year">{item.year}</span>
                      <h5 className="rp-item-title">{item.title}</h5>
                      <p className="rp-item-place">{item.place}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Col>

            {/* Awards */}
            <Col lg={4}>
              <div className="rp-timeline-col">
                <div className="rp-col-header mb-4">
                  <div className="rp-icon-circle">
                    <Award size={24} />
                  </div>
                  <h3 className="rp-col-title">Awards</h3>
                </div>
                <div className="rp-timeline-list">
                  {awards.map((item, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="rp-timeline-item"
                    >
                      <span className="rp-item-year">{item.year}</span>
                      <h5 className="rp-item-title">{item.title}</h5>
                      <p className="rp-item-place">{item.place}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* 3. Skills Section */}
      <section className="rp-skills-section">
        <Container>
          <Row className="g-5">
            {/* Working Skills */}
            <Col lg={6}>
              <div className="rp-skills-card">
                <h3 className="rp-sec-title mb-5">Working Skills</h3>
                {skills.map((skill, idx) => (
                  <div key={idx} className="rp-progress-item mb-4">
                    <div className="d-flex justify-content-between mb-2">
                      <span className="rp-skill-name">{skill.name}</span>
                      <span className="rp-skill-val">{skill.value}%</span>
                    </div>
                    <div className="rp-progress-wrapper">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.value}%` }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="rp-progress-fill"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Col>

            {/* Knowledge */}
            <Col lg={6}>
              <div className="rp-skills-card">
                <h3 className="rp-sec-title mb-5">Knowledge</h3>
                <div className="rp-pills-wrap">
                  {knowledges.map((k, idx) => (
                    <motion.span 
                      key={idx}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.05 }}
                      className="rp-pill"
                    >
                      <CheckCircle2 size={14} className="me-2" /> {k}
                    </motion.span>
                  ))}
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* --- Styles --- */}
      <style>{`
        .resume-page {
          --rp-primary: var(--primary-color, #f43f5e);
          --rp-secondary: var(--secondary-color, #fb7185);
          --rp-bg: var(--bg-dark, #ffffff);
          --rp-bg2: var(--bg-accent, #f1f5f9);
          --rp-card: var(--bg-card, #fafafa);
          --rp-border: var(--border, rgba(0,0,0,0.08));
          --rp-gray: var(--text-gray, #475569);
          --rp-white: var(--text-white, #0f172a);
          font-family: 'Poppins', sans-serif;
          background: var(--rp-bg);
          color: var(--rp-white);
        }

        /* Header */
        .rp-header {
          position: relative;
          background: var(--rp-bg2);
          padding: 120px 0 80px;
          overflow: hidden;
          border-bottom: 1px solid var(--rp-border);
        }
        .rp-glow { position: absolute; border-radius: 50%; pointer-events: none; }
        .rp-glow-l { width: 350px; height: 350px; background: var(--rp-primary); filter: blur(160px); opacity: 0.15; top: -80px; left: -100px; }
        .rp-glow-r { width: 280px; height: 280px; background: var(--rp-secondary); filter: blur(140px); opacity: 0.1; bottom: -60px; right: -80px; }
        .rp-page-title { font-family: 'Outfit', sans-serif; font-size: 4rem; font-weight: 800; margin-bottom: 16px; letter-spacing: -1px; }
        .rp-breadcrumb { list-style: none; display: flex; align-items: center; justify-content: center; gap: 8px; padding: 0; font-size: 0.95rem; }
        .rp-breadcrumb a { color: var(--rp-gray); text-decoration: none; transition: color 0.3s; }
        .rp-breadcrumb a:hover { color: var(--rp-primary); }
        .rp-sep { color: var(--rp-primary); display: flex; align-items: center; }
        .rp-active { color: var(--rp-primary); font-weight: 600; }

        /* Timeline */
        .rp-timeline-section { padding: 100px 0; }
        .rp-timeline-col { background: var(--rp-card); padding: 40px; border-radius: 24px; border: 1px solid var(--rp-border); height: 100%; transition: all 0.3s; }
        .rp-timeline-col:hover { border-color: var(--rp-primary); transform: translateY(-5px); }
        .rp-icon-circle { width: 55px; height: 55px; background: rgba(255,107,0,0.1); color: var(--rp-primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-bottom: 20px; }
        .rp-col-title { font-family: 'Outfit', sans-serif; font-size: 1.6rem; font-weight: 700; margin: 0; }
        .rp-timeline-item { position: relative; padding-bottom: 30px; padding-left: 20px; border-left: 1px solid #333; }
        .rp-timeline-item:last-child { padding-bottom: 0; border-left: 1px solid transparent; }
        .rp-timeline-item::before { content: ''; position: absolute; left: -5.5px; top: 0; width: 10px; height: 10px; border-radius: 50%; background: #333; transition: all 0.3s; }
        .rp-timeline-item:hover::before { background: var(--rp-primary); transform: scale(1.5); }
        .rp-item-year { display: inline-block; font-size: 0.85rem; color: var(--rp-primary); font-weight: 600; margin-bottom: 8px; }
        .rp-item-title { font-size: 1.15rem; font-weight: 700; margin-bottom: 6px; }
        .rp-item-place { color: var(--rp-gray); font-size: 0.9rem; margin: 0; }

        /* Skills Card */
        .rp-skills-section { padding: 0 0 100px; }
        .rp-skills-card { background: var(--rp-card); padding: 50px; border-radius: 24px; border: 1px solid var(--rp-border); height: 100%; }
        .rp-sec-title { font-family: 'Outfit', sans-serif; font-size: 2rem; font-weight: 700; }
        .rp-skill-name { font-weight: 600; font-size: 1rem; }
        .rp-skill-val { color: var(--rp-primary); font-weight: 700; }
        .rp-progress-wrapper { height: 10px; background: #222; border-radius: 10px; overflow: hidden; }
        .rp-progress-fill { height: 100%; background: linear-gradient(90deg, var(--rp-primary), var(--rp-secondary)); border-radius: 10px; }

        /* Pills */
        .rp-pills-wrap { display: flex; flex-wrap: wrap; gap: 12px; }
        .rp-pill { background: #1a1a1a; padding: 12px 24px; border-radius: 50px; font-size: 0.9rem; font-weight: 500; display: flex; align-items: center; border: 1px solid #333; transition: all 0.3s; cursor: default; }
        .rp-pill:hover { border-color: var(--rp-primary); color: var(--rp-primary); transform: translateY(-3px); }

        @media (max-width: 991px) {
          .rp-page-title { font-size: 3rem; }
          .rp-timeline-col, .rp-skills-card { padding: 30px; }
        }
      `}</style>
    </div>
  );
};

export default ResumePage;
