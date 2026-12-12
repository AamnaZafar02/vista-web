import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Eye, ShieldCheck, Cpu, Network, HeartPulse, Link2, HandHelping, ChevronDown, ChevronUp } from 'lucide-react';
import Card from '../components/UI/Card';
import { Link } from 'react-router-dom';
import Button from '../components/UI/Button';

const areas = [
  {
    id: 'ai-ml',
    title: 'Artificial Intelligence & Machine Learning',
    icon: <Brain size={40} color="var(--color-accent-2)" />,
    boxClass: 'icon-box-pink',
    desc: 'Developing cutting-edge AI frameworks, neural architectures, and learning algorithms that enable intelligent reasoning, autonomous decision-making, and natural understanding of complex data.',
    topics: ['Deep Learning and Neural Networks','Explainable and Responsible AI','Computer Vision and Pattern Recognition','Natural Language Processing'],
  },
  {
    id: 'vision',
    title: 'Intelligent Vision Systems',
    icon: <Eye size={40} color="var(--color-accent-1)" />,
    boxClass: 'icon-box-purple',
    desc: 'Advancing machine visual perception through intelligent surveillance, video analytics, and real-time scene understanding for safety-critical and transportation applications.',
    topics: ['Video Summarization and Analytics','Object Detection and Tracking','Surveillance and Security Systems','Intelligent Transportation Systems','Human Activity Recognition'],
  },
  {
    id: 'multimedia',
    title: 'Multimedia & Visual Computing',
    icon: <Cpu size={40} color="var(--color-accent-2)" />,
    boxClass: 'icon-box-pink',
    desc: 'Pioneering research in advanced video coding, multimedia security, image forensics, and real-time visual data processing for next-generation communication systems.',
    topics: ['Video Coding and Compression','Multimedia Security','Image Forgery Detection','Real-Time Video Processing','Visual Communication Systems'],
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity & Privacy',
    icon: <ShieldCheck size={40} color="var(--color-accent-1)" />,
    boxClass: 'icon-box-purple',
    desc: 'Securing intelligent systems, cloud infrastructures, and IoT environments against adversarial threats through advanced detection, authentication, and forensic mechanisms.',
    topics: ['Network and Cloud Security','IoT and IIoT Security','Insider Threat Detection','Authentication and Trust Management','Blockchain Security','Adversarial AI Defense Mechanisms','Digital Forensics and Threat Intelligence'],
  },
  {
    id: 'healthcare',
    title: 'Smart Healthcare & Bioinformatics',
    icon: <HeartPulse size={40} color="var(--color-accent-2)" />,
    boxClass: 'icon-box-pink',
    desc: 'Applying AI and intelligent analytics to improve disease diagnosis, medical imaging, healthcare IoT, and assistive technologies for enhanced patient outcomes.',
    topics: ['AI-based Disease Diagnosis','Medical Imaging, Diagnostics and Analysis','Healthcare IoT Systems','Assistive Technologies for Special Needs','Health Data Analytics'],
  },
  {
    id: 'iot',
    title: 'Internet of Things (IoT) & Smart Systems',
    icon: <Network size={40} color="var(--color-accent-1)" />,
    boxClass: 'icon-box-purple',
    desc: 'Designing interconnected smart environments, industrial IoT frameworks, and cyber-physical systems for intelligent automation and sustainable urban infrastructure.',
    topics: ['Smart Cities and Intelligent Infrastructure','Industrial IoT (IIoT)','Sensor Networks and Edge Computing','Smart Transportation and VANETs','Automation and Robotics','Cyber Physical Systems'],
  },
  {
    id: 'blockchain',
    title: 'Blockchain & Distributed Technologies',
    icon: <Link2 size={40} color="var(--color-accent-2)" />,
    boxClass: 'icon-box-pink',
    desc: 'Building decentralized, trust-enabled frameworks for secure distributed applications, identity management, digital governance, and blockchain-powered smart systems.',
    topics: ['Blockchain-enabled Smart Applications','Secure Distributed Systems','Trust and Identity Management','Decentralized Security Frameworks','Smart Contracts and Digital Governance'],
  },
  {
    id: 'human',
    title: 'Human-Centered & Assistive Computing',
    icon: <HandHelping size={40} color="var(--color-accent-1)" />,
    boxClass: 'icon-box-purple',
    desc: 'Designing intelligent assistive technologies and human-computer interaction systems that improve accessibility, quality of life, and cognitive engagement for diverse users.',
    topics: ['Assistive Technologies for Visually Impaired Individuals','Human-Computer Interaction','Cognitive and Intelligent Robotics','Sentiment and Behavioral Analytics','User Experience Intelligence'],
  },
];

const Research = () => {
  const [openId, setOpenId] = useState(null);
  const toggle = (id) => setOpenId(openId === id ? null : id);

  return (
    <div>
      <section className="section container" style={{ paddingBottom: '2rem' }}>
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <h1 className="page-hero-title">
            Core Focus <span className="text-gradient">Research Areas</span>
          </h1>
          <p className="page-hero-subtitle">
            Exploring the cutting edge of intelligent, secure, and human-centered computing across eight interdisciplinary domains.
          </p>
        </motion.div>
      </section>

      <section className="container" style={{ paddingBottom: '4.5rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {areas.map((area, index) => (
            <motion.div
              key={area.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1], delay: (index % 4) * 0.05 }}
            >
              <Card style={{ padding: 'clamp(1.25rem, 3vw, 2.25rem)', display: 'flex', flexDirection: 'column', gap: '1.25rem', borderLeft: '4px solid var(--color-primary)' }} hoverEffect={false}>
                <div
                  role="button"
                  tabIndex={0}
                  aria-expanded={openId === area.id}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(area.id); } }}
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', gap: '1rem' }}
                  onClick={() => toggle(area.id)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'clamp(0.85rem, 2.5vw, 1.5rem)', flex: 1, minWidth: 0 }}>
                    <div className={area.boxClass} style={{ padding: 'clamp(0.65rem, 1.5vw, 1rem)', borderRadius: 'var(--radius-lg)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {area.icon}
                    </div>
                    <h2 style={{ fontSize: 'clamp(1.15rem, 2.5vw, 1.75rem)', margin: 0, lineHeight: 1.25 }}>{area.title}</h2>
                  </div>
                  <div style={{ color: 'var(--color-primary)', flexShrink: 0, padding: '0.25rem' }}>
                    {openId === area.id ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
                  </div>
                </div>

                <p style={{ fontSize: 'clamp(0.95rem, 1.5vw, 1.04rem)', maxWidth: '950px', margin: 0, lineHeight: '1.7' }}>{area.desc}</p>

                <AnimatePresence initial={false}>
                  {openId === area.id && (
                    <motion.div
                      key="topics"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div style={{ backgroundColor: 'var(--color-surface-subtle)', padding: 'clamp(1rem, 2.5vw, 1.5rem)', borderRadius: 'var(--radius-md)', borderLeft: '3px solid var(--color-primary)' }}>
                        <h3 style={{ fontSize: '0.85rem', fontWeight: '700', marginBottom: '1rem', color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                          Research Topics
                        </h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                          {area.topics.map((topic, i) => (
                            <span key={i} style={{ fontSize: '0.85rem', padding: '0.35rem 0.9rem', borderRadius: '20px', backgroundColor: 'rgba(0,0,128,0.08)', color: 'var(--color-primary)', border: '1px solid rgba(0,0,128,0.2)', fontWeight: '500' }}>
                              {topic}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div style={{ marginTop: '1.35rem' }}>
                        <Link to={`/projects?category=${area.id}`}>
                          <Button variant="outline">View Related Projects →</Button>
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Research;
