import React from 'react';
import { motion } from 'framer-motion';
import {
  Target, Lightbulb, Shield, Users, HeartHandshake, GraduationCap,
  Building2, Microscope, Cpu, Landmark, CheckCircle, Globe,
  Rocket, BookOpen, FlaskConical, Network, Award
} from 'lucide-react';
import Card from '../components/UI/Card';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const missionPoints = [
    'To conduct high-impact research in emerging computing technologies.',
    'To bridge the gap between academia and industry through collaborative innovation.',
    'To develop smart, secure, and scalable solutions for real-world problems.',
    'To empower researchers and students with advanced research, development, and entrepreneurial opportunities.',
    'To promote ethical, responsible, and human-centered technology development for sustainable digital transformation.'
  ];

  const objectives = [
    { text: 'Establish a collaborative research ecosystem involving academia, industry, and society.', icon: <Users size={20} color="var(--color-primary)" /> },
    { text: 'Conduct cutting-edge research in AI, Cybersecurity, Smart Systems, and Emerging Technologies.', icon: <Cpu size={20} color="var(--color-primary)" /> },
    { text: 'Develop intelligent and secure solutions for healthcare, transportation, smart cities, industrial automation, and digital infrastructures.', icon: <Rocket size={20} color="var(--color-primary)" /> },
    { text: 'Encourage interdisciplinary innovation through collaborative projects and industrial partnerships.', icon: <Network size={20} color="var(--color-primary)" /> },
    { text: 'Mentor undergraduate and postgraduate students in research and development activities.', icon: <GraduationCap size={20} color="var(--color-primary)" /> },
    { text: 'Publish high-quality research in reputed international journals and conferences.', icon: <BookOpen size={20} color="var(--color-primary)" /> },
    { text: 'Develop prototypes, frameworks, and practical systems with real-world applicability.', icon: <FlaskConical size={20} color="var(--color-primary)" /> },
    { text: 'Contribute toward national and international technological advancement and digital transformation.', icon: <Globe size={20} color="var(--color-primary)" /> },
    { text: 'Promote innovation, entrepreneurship, and commercialization of research outcomes.', icon: <Lightbulb size={20} color="var(--color-primary)" /> },
    { text: 'Organize workshops, seminars, trainings, and collaborative research activities for capacity building.', icon: <Award size={20} color="var(--color-primary)" /> },
  ];

  const keyFeatures = [
    { title: 'Interdisciplinary Research', icon: <Microscope size={28} color="var(--color-secondary)" />, desc: 'Uniting diverse computing domains under one collaborative research umbrella.' },
    { title: 'Academia–Industry Linkages', icon: <Building2 size={28} color="var(--color-secondary)" />, desc: 'Bridging the gap between academic research and industrial real-world applications.' },
    { title: 'Real-World Problem Solving', icon: <CheckCircle size={28} color="var(--color-secondary)" />, desc: 'Directing research toward impactful, societal, and industrial challenges.' },
    { title: 'Innovation & Prototype Development', icon: <Rocket size={28} color="var(--color-secondary)" />, desc: 'Building functional prototypes, frameworks, and deployable technological systems.' },
    { title: 'Student Research Mentorship', icon: <GraduationCap size={28} color="var(--color-secondary)" />, desc: 'Guiding UG and PG students in research, development, and entrepreneurship.' },
    { title: 'International Collaborations', icon: <Globe size={28} color="var(--color-secondary)" />, desc: 'Engaging with global institutions, partners, and research networks.' },
    { title: 'Publication & Grant Development', icon: <BookOpen size={28} color="var(--color-secondary)" />, desc: 'Advancing scientific knowledge through high-impact publications and grant proposals.' },
    { title: 'Emerging Technology Incubation', icon: <Cpu size={28} color="var(--color-secondary)" />, desc: 'Nurturing early-stage technologies including AI, Blockchain, IoT, and smart systems.' },
    { title: 'Ethical & Sustainable Tech', icon: <HeartHandshake size={28} color="var(--color-secondary)" />, desc: 'Ensuring responsible, human-centered, and ethically governed technology development.' },
  ];

  const collaborations = [
    { title: 'Partner Universities', icon: <GraduationCap size={32} color="var(--color-accent-1)" />, boxClass: 'icon-box-purple' },
    { title: 'Industry Partners', icon: <Building2 size={32} color="var(--color-accent-2)" />, boxClass: 'icon-box-pink' },
    { title: 'Research Institutes', icon: <Microscope size={32} color="var(--color-accent-1)" />, boxClass: 'icon-box-purple' },
    { title: 'Tech Companies', icon: <Cpu size={32} color="var(--color-accent-2)" />, boxClass: 'icon-box-pink' },
    { title: 'Funding Agencies', icon: <Landmark size={32} color="var(--color-accent-1)" />, boxClass: 'icon-box-purple' },
  ];

  return (
    <div>
      {/* Header */}
      <section className="about-hero-section about-container">
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <h1 className="page-hero-title">
            About <span className="text-gradient">VISTA</span>
          </h1>
          <p className="page-hero-subtitle" style={{ maxWidth: '900px' }}>
            Vision, Intelligence &amp; Secure Technologies Alliance — an interdisciplinary R&amp;D group committed to
            developing intelligent, innovative, and secure computing solutions for real-world challenges.
          </p>
        </motion.div>
      </section>

      {/* Overview + Vision/Mission Card */}
      <section className="about-overview-section about-container">
        <div className="about-overview-grid">
          <motion.div className="about-who-col" initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.15 }}>
            <h2 className="section-heading-responsive" style={{ marginBottom: '1.25rem' }}>Who We Are</h2>
            <p style={{ fontSize: 'clamp(0.98rem, 0.92rem + 0.3vw, 1.08rem)', lineHeight: '1.8', marginBottom: '1.35rem' }}>
              VISTA serves as a collaborative bridge between academia and industry by bringing together academicians,
              researchers, practitioners, and industry experts from diverse computing domains.
            </p>
            <p style={{ fontSize: 'clamp(0.98rem, 0.92rem + 0.3vw, 1.08rem)', lineHeight: '1.8', marginBottom: 0 }}>
              The alliance focuses on the research, design, development, and deployment of cutting-edge technologies
              including Artificial Intelligence, Cybersecurity, Computer Vision, IoT, Blockchain, Smart Systems,
              Data Analytics, and other emerging computing paradigms.
            </p>
          </motion.div>

          <motion.div className="about-vm-col" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.25 }}>
            <Card className="about-vm-card" hoverEffect={false}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1rem' }}>
                <Lightbulb size={28} color="var(--color-primary)" style={{ flexShrink: 0 }} />
                <h3 style={{ margin: 0, fontSize: 'clamp(1.3rem, 1.15rem + 0.6vw, 1.6rem)' }}>Our Vision</h3>
              </div>
              <p style={{ marginBottom: '2rem', fontStyle: 'italic', lineHeight: '1.75' }}>
                To become a leading interdisciplinary research and innovation alliance that develops intelligent, secure,
                and sustainable technological solutions for addressing global and societal challenges through
                academia–industry collaboration.
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1rem' }}>
                <Target size={28} color="var(--color-primary)" style={{ flexShrink: 0 }} />
                <h3 style={{ margin: 0, fontSize: 'clamp(1.3rem, 1.15rem + 0.6vw, 1.6rem)' }}>Our Mission</h3>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {missionPoints.map((pt, i) => (
                  <li key={i} style={{ display: 'flex', gap: '0.75rem', marginBottom: i === missionPoints.length - 1 ? 0 : '0.85rem', alignItems: 'flex-start' }}>
                    <CheckCircle size={16} color="var(--color-primary)" style={{ marginTop: '4px', flexShrink: 0 }} />
                    <span style={{ fontSize: '0.95rem', lineHeight: '1.65' }}>{pt}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Objectives */}
      <section className="section" style={{ backgroundColor: 'rgba(0, 0, 128, 0.025)' }}>
        <div className="about-container">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 'some' }}>
            <h2 className="section-heading-responsive" style={{ textAlign: 'center', marginBottom: '0.75rem' }}>Our Objectives</h2>
            <p style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 2.75rem auto', fontSize: 'clamp(0.95rem, 0.9rem + 0.3vw, 1.08rem)' }}>
              Guiding principles that drive every initiative, collaboration, and innovation at VISTA.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
            className="responsive-cards-grid"
          >
            {objectives.map((obj, idx) => (
              <motion.div key={idx} variants={itemVariants} style={{ height: '100%' }}>
                <Card style={{ padding: 'clamp(1.2rem, 2.5vw, 1.5rem)', height: '100%', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{ backgroundColor: 'rgba(0,0,128,0.08)', width: '42px', height: '42px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {obj.icon}
                  </div>
                  <p style={{ margin: 0, fontSize: '0.95rem', lineHeight: '1.6' }}>{obj.text}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Key Features */}
      <section className="section about-container">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 'some' }}>
          <h2 className="section-heading-responsive" style={{ textAlign: 'center', marginBottom: '0.75rem' }}>Key Features of VISTA</h2>
          <p style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 2.75rem auto', fontSize: 'clamp(0.95rem, 0.9rem + 0.3vw, 1.08rem)' }}>
            What makes VISTA a distinctive force in interdisciplinary research and innovation.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
          className="responsive-cards-grid"
        >
          {keyFeatures.map((feat, idx) => (
            <motion.div key={idx} variants={itemVariants} style={{ height: '100%' }}>
              <Card style={{ padding: 'clamp(1.35rem, 2.5vw, 2rem)', height: '100%', display: 'flex', flexDirection: 'column', borderTop: '3px solid var(--color-primary)' }}>
                <div style={{ marginBottom: '1.2rem', backgroundColor: 'rgba(255,179,0,0.14)', width: '56px', height: '56px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', flexShrink: 0 }}>
                  {feat.icon}
                </div>
                <h3 style={{ fontSize: '1.18rem', marginBottom: '0.75rem', color: 'var(--color-text)' }}>{feat.title}</h3>
                <p style={{ margin: 0, fontSize: '0.95rem', lineHeight: '1.6' }}>{feat.desc}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Research Collaborations */}
      <section className="section" style={{ backgroundColor: 'rgba(0, 0, 128, 0.025)' }}>
        <div className="about-container" style={{ paddingBottom: '1.5rem' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 'some' }}>
            <h2 className="section-heading-responsive" style={{ textAlign: 'center', marginBottom: '1rem' }}>Research Collaborations</h2>
            <p style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 2.75rem auto', fontSize: 'clamp(0.95rem, 0.9rem + 0.3vw, 1.08rem)' }}>
              Our research is strengthened through collaborations with academic institutions, industry partners,
              and research organizations worldwide.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
            className="grid"
            style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 190px), 1fr))', gap: '1.5rem', alignItems: 'stretch' }}
          >
            {collaborations.map((collab, idx) => (
              <motion.div key={idx} variants={itemVariants} style={{ height: '100%' }}>
                <Card style={{ padding: '1.75rem 1.35rem', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', justifyContent: 'center' }}>
                  <div className={collab.boxClass} style={{ marginBottom: '1.25rem', width: '70px', height: '70px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%' }}>
                    {collab.icon}
                  </div>
                  <h3 style={{ fontSize: '1.08rem', margin: 0, color: 'var(--color-text)' }}>{collab.title}</h3>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
