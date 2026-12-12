import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  HeartPulse, ShieldCheck, Link2, Eye, Car, Tv2, HandHelping,
  Search, ChevronRight, FlaskConical, Brain, Microscope, Activity,
  Wifi, Lock, Cloud, AlertTriangle, Truck, Code2, Film, ImageOff,
  Accessibility, Bot, MessageSquare, Smartphone, Shield, Database,
  ScanEye, Video, AlertCircle, Landmark, ParkingCircle, TrafficCone,
  Cpu, Layers, Clapperboard, Zap, Lightbulb
} from 'lucide-react';

import imgHealthcare from '../assets/projects/healthcare_ai.png';
import imgCyber from '../assets/projects/cyber_security.png';
import imgBlockchain from '../assets/projects/blockchain_smart.png';
import imgVision from '../assets/projects/vision_surveillance.png';
import imgTransport from '../assets/projects/smart_transportation.png';
import imgMultimedia from '../assets/projects/multimedia_computing.png';

const CATEGORIES = [
  {
    id: 'healthcare',
    number: '01',
    title: 'Intelligent Healthcare and AI Diagnostics Platform',
    description:
      'Development of AI-powered healthcare systems for disease diagnosis, medical image analysis, wound detection, leukemia and brain tumor classification, heart disease prediction, and pandemic management using deep learning and intelligent analytics.',
    icon: <HeartPulse size={32} />,
    color: '#8E285D',
    gradient: 'linear-gradient(135deg, #160D1E 0%, #8E285D 100%)',
    accentBg: 'rgba(142,40,93,0.1)',
    accentBorder: 'rgba(142,40,93,0.3)',
    image: imgHealthcare,
    tags: ['AI', 'Healthcare', 'Deep Learning', 'Medical Imaging', 'COVID-19'],
    projects: [
      { icon: <FlaskConical size={20} />, title: 'COVID-19 AI Diagnostics', desc: 'AI-driven COVID-19 detection and diagnostic system using chest X-ray and CT scan analysis with deep learning models.' },
      { icon: <Brain size={20} />, title: 'Brain Tumor Detection', desc: 'Automated brain tumor classification and segmentation from MRI scans using convolutional neural networks.' },
      { icon: <Microscope size={20} />, title: 'Leukemia Cell Classification', desc: 'Intelligent leukemia cell detection and classification system using microscopic blood smear image analysis.' },
      { icon: <Activity size={20} />, title: 'Heart Disease Prediction', desc: 'Machine learning-based predictive model for early heart disease risk assessment using clinical patient data.' },
      { icon: <ScanEye size={20} />, title: 'Automatic Wound Detection', desc: 'Computer vision system for automated wound assessment, classification, and healing progress monitoring.' },
      { icon: <AlertCircle size={20} />, title: 'Pandemic Monitoring Systems', desc: 'Intelligent real-time pandemic surveillance and contact tracing platform leveraging IoT and AI analytics.' },
    ],
  },
  {
    id: 'cyber',
    number: '02',
    title: 'Secure IoT, IIoT and Cyber Physical Security Frameworks',
    description:
      'Design of intelligent cybersecurity frameworks for Industrial IoT, Cyber Physical Systems, cloud infrastructures, and smart environments with focus on adversarial defense, insider threat mitigation, ransomware detection, and trust management.',
    icon: <ShieldCheck size={32} />,
    color: '#8B5CF6',
    gradient: 'linear-gradient(135deg, #1a0533 0%, #8B5CF6 100%)',
    accentBg: 'rgba(139,92,246,0.1)',
    accentBorder: 'rgba(139,92,246,0.3)',
    image: imgCyber,
    tags: ['IIoT', 'Cybersecurity', 'Cloud Security', 'Ransomware', 'Trust Management'],
    projects: [
      { icon: <AlertTriangle size={20} />, title: 'APT Detection for IIoT', desc: 'Advanced Persistent Threat detection framework for Industrial IoT using anomaly-based behavioral analysis.' },
      { icon: <Lock size={20} />, title: 'Insider Threat Detection', desc: 'Intelligent insider threat mitigation system using user behavior analytics and machine learning classifiers.' },
      { icon: <Cloud size={20} />, title: 'Cloud Security Frameworks', desc: 'Comprehensive cloud infrastructure security framework with multi-layered authentication and intrusion detection.' },
      { icon: <Shield size={20} />, title: 'Ransomware Detection', desc: 'Real-time ransomware identification and prevention engine using deep learning on file system behavior patterns.' },
      { icon: <Wifi size={20} />, title: 'IoT Security for Healthcare and Transportation', desc: 'Security protocols for IoT deployments in critical healthcare and transportation infrastructure systems.' },
      { icon: <Code2 size={20} />, title: 'Ethical Hacking and Threat Analysis', desc: 'Structured vulnerability assessment and ethical hacking frameworks for penetration testing and threat modeling.' },
    ],
  },
  {
    id: 'blockchain',
    number: '03',
    title: 'Blockchain-enabled Smart and Secure Systems',
    description:
      'Development of blockchain-based frameworks for secure communication, authentication, trust management, smart cities, transportation systems, and decentralized applications.',
    icon: <Link2 size={32} />,
    color: '#F59E0B',
    gradient: 'linear-gradient(135deg, #2a1a00 0%, #F59E0B 100%)',
    accentBg: 'rgba(245,158,11,0.1)',
    accentBorder: 'rgba(245,158,11,0.3)',
    image: imgBlockchain,
    tags: ['Blockchain', 'Smart City', 'Authentication', 'VANET', 'Decentralized'],
    projects: [
      { icon: <Landmark size={20} />, title: 'Blockchain-based Smart City Authentication', desc: 'Decentralized identity and authentication system for smart city services using blockchain ledger technology.' },
      { icon: <Lock size={20} />, title: 'Secure Key Exchange Protocols', desc: 'Lightweight blockchain-assisted cryptographic key exchange protocols for secure device-to-device communication.' },
      { icon: <Truck size={20} />, title: 'Blockchain-enabled VANET Systems', desc: 'Vehicular Ad-hoc Network trust framework secured by blockchain for authentic vehicle-to-vehicle messaging.' },
      { icon: <Database size={20} />, title: 'Pandemic Isolation and Monitoring Systems', desc: 'Blockchain-based privacy-preserving pandemic isolation compliance and contact monitoring platform.' },
    ],
  },
  {
    id: 'vision',
    number: '04',
    title: 'Intelligent Vision and Surveillance Systems',
    description:
      'Development of computer vision and intelligent surveillance solutions for object detection, tracking, transportation safety, video summarization, and automated monitoring systems.',
    icon: <Eye size={32} />,
    color: '#EC4899',
    gradient: 'linear-gradient(135deg, #2d0020 0%, #EC4899 100%)',
    accentBg: 'rgba(236,72,153,0.1)',
    accentBorder: 'rgba(236,72,153,0.3)',
    image: imgVision,
    tags: ['Computer Vision', 'Surveillance', 'Object Detection', 'Video Analytics'],
    projects: [
      { icon: <AlertCircle size={20} />, title: 'Helmet Violation Detection', desc: 'Real-time traffic surveillance AI detecting helmet law violations using object detection on roadway camera feeds.' },
      { icon: <ScanEye size={20} />, title: 'Human Detection and Tracking', desc: 'Multi-person detection and tracking framework for intelligent surveillance systems in crowded environments.' },
      { icon: <Video size={20} />, title: 'Video Summarization Frameworks', desc: 'Automated video summarization engine that extracts key frames and events from long-duration surveillance recordings.' },
      { icon: <Accessibility size={20} />, title: 'Object Recognition for Visually Impaired Individuals', desc: 'Assistive object recognition system providing real-time audio feedback for visually impaired users via camera.' },
      { icon: <AlertTriangle size={20} />, title: 'Accident Detection Systems', desc: 'Intelligent road accident detection and alert system using vision-based monitoring of traffic surveillance cameras.' },
    ],
  },
  {
    id: 'transport',
    number: '05',
    title: 'Smart Transportation and Urban Intelligence',
    description:
      'Research and development of intelligent transportation systems, smart mobility solutions, fleet security, autonomous monitoring, and urban automation technologies.',
    icon: <Car size={32} />,
    color: '#10B981',
    gradient: 'linear-gradient(135deg, #001a10 0%, #10B981 100%)',
    accentBg: 'rgba(16,185,129,0.1)',
    accentBorder: 'rgba(16,185,129,0.3)',
    image: imgTransport,
    tags: ['Smart Transport', 'VANET', 'Parking', 'Traffic Monitoring', 'Urban AI'],
    projects: [
      { icon: <Truck size={20} />, title: 'Smart Waste Management using VANET', desc: 'Vehicular network-enabled smart waste collection routing system for optimized urban sanitation management.' },
      { icon: <Shield size={20} />, title: 'Transportation Security Analysis', desc: 'Comprehensive security threat analysis and mitigation framework for modern intelligent transportation systems.' },
      { icon: <ParkingCircle size={20} />, title: 'Smart Parking Systems', desc: 'IoT-powered intelligent parking availability detection and guidance system for urban smart city environments.' },
      { icon: <AlertCircle size={20} />, title: 'Accident Detection Systems', desc: 'Sensor and vision-fusion based real-time road accident detection and emergency response notification system.' },
      { icon: <TrafficCone size={20} />, title: 'Intelligent Traffic Monitoring', desc: 'AI-powered adaptive traffic signal control and flow optimization using real-time vehicle counting and prediction.' },
    ],
  },
  {
    id: 'multimedia',
    number: '06',
    title: 'Multimedia Intelligence and Visual Computing',
    description:
      'Research in advanced video coding, multimedia analytics, image processing, compression optimization, and visual data intelligence for real-time systems.',
    icon: <Tv2 size={32} />,
    color: '#6366F1',
    gradient: 'linear-gradient(135deg, #0d0033 0%, #6366F1 100%)',
    accentBg: 'rgba(99,102,241,0.1)',
    accentBorder: 'rgba(99,102,241,0.3)',
    image: imgMultimedia,
    tags: ['HEVC', 'H.264', 'Image Forensics', 'Video Processing', 'Light Field'],
    projects: [
      { icon: <Cpu size={20} />, title: 'HEVC and H.264 Video Coding Optimization', desc: 'Algorithm-level optimization of HEVC and H.264 video encoding for improved compression efficiency and quality.' },
      { icon: <Film size={20} />, title: 'Real-time Video Processing', desc: 'Low-latency real-time video processing pipeline for streaming and broadcast applications on embedded hardware.' },
      { icon: <ImageOff size={20} />, title: 'Image Forgery Detection', desc: 'Digital forensics framework for detecting and localizing image tampering and manipulation using deep learning.' },
      { icon: <Layers size={20} />, title: 'Motion Compensation Optimization', desc: 'Enhanced motion estimation and compensation algorithms for reduced computational cost in video coding standards.' },
      { icon: <Clapperboard size={20} />, title: 'Light Field Coding', desc: 'Advanced light field image and video capture, representation, and compression for immersive media applications.' },
    ],
  },
  {
    id: 'human',
    number: '07',
    title: 'Human-Centered Intelligent and Assistive Technologies',
    description:
      'Design of intelligent assistive systems and human-centered technologies to improve accessibility, interaction, safety, and quality of life.',
    icon: <HandHelping size={32} />,
    color: '#F472B6',
    gradient: 'linear-gradient(135deg, #2d0030 0%, #F472B6 100%)',
    accentBg: 'rgba(244,114,182,0.1)',
    accentBorder: 'rgba(244,114,182,0.3)',
    image: null, // quota exhausted, using gradient fallback
    tags: ['Assistive Tech', 'Visually Impaired', 'HCI', 'Robotics', 'Sentiment AI'],
    projects: [
      { icon: <Accessibility size={20} />, title: 'Assistive Systems for Visually Impaired People', desc: 'Intelligent assistive device combining computer vision, GPS, and audio cues to help visually impaired individuals navigate.' },
      { icon: <Bot size={20} />, title: 'Cognitive Robotics Middleware', desc: 'Middleware platform enabling cognitive reasoning and adaptive behavior in assistive robotic systems for daily living.' },
      { icon: <MessageSquare size={20} />, title: 'Sentiment Analysis and Behavioral Intelligence', desc: 'NLP-powered sentiment and behavioral analysis engine for mental health monitoring and human-computer interaction.' },
      { icon: <Smartphone size={20} />, title: 'Mobile Application User Analytics', desc: 'User behavior analytics framework for mobile apps, enabling adaptive UX and personalized accessibility features.' },
    ],
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const categoryVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

const Projects = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState(null);

  const filtered = CATEGORIES
    .filter(cat => activeCategory === null || cat.id === activeCategory)
    .map(cat => ({
      ...cat,
      projects: cat.projects.filter(
        p =>
          searchTerm === '' ||
          p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.desc.toLowerCase().includes(searchTerm.toLowerCase()) ||
          cat.title.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    }))
    .filter(cat => cat.projects.length > 0);

  const totalProjects = CATEGORIES.reduce((acc, c) => acc + c.projects.length, 0);

  return (
    <div style={{ minHeight: '100vh' }}>

      {/* ── Hero Header ── */}
      <section className="section container" style={{ paddingBottom: '2rem', textAlign: 'center' }}>
        <motion.div initial={{ opacity: 0, y: -24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <span style={{
            display: 'inline-block', marginBottom: '1rem',
            fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.14em',
            textTransform: 'uppercase', color: 'var(--color-secondary)',
            border: '1px solid var(--color-secondary)', padding: '0.3rem 1rem', borderRadius: '20px',
          }}>
            Research Portfolio
          </span>
          <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', marginBottom: '1rem' }}>
            Our <span className="text-gradient">Projects</span>
          </h1>
          <p style={{ maxWidth: '700px', margin: '0 auto 2rem', fontSize: '1.1rem', color: 'var(--color-text-light)' }}>
            {CATEGORIES.length} research domains · {totalProjects} active projects spanning AI, security, blockchain, vision, transportation, multimedia, and assistive technologies.
          </p>
        </motion.div>
      </section>

      {/* ── Search + Category Filter Bar ── */}
      <section className="container" style={{ paddingBottom: '2.5rem' }}>
        <motion.div
          className="glass"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
          style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.2rem' }}
        >
          {/* Search */}
          <div style={{ position: 'relative', maxWidth: '500px', width: '100%' }}>
            <Search size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-light)' }} />
            <input
              id="projects-search"
              className="vista-input"
              type="text"
              placeholder="Search projects or categories…"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              style={{ paddingLeft: '2.8rem' }}
            />
          </div>

          {/* Category Pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-light)', marginRight: '0.3rem' }}>Filter:</span>
            <button
              id="cat-all"
              onClick={() => setActiveCategory(null)}
              style={{
                minHeight: '38px',
                padding: '0.42rem 1rem', borderRadius: '20px', fontSize: '0.84rem', fontWeight: 600,
                cursor: 'pointer', border: '1px solid',
                backgroundColor: activeCategory === null ? 'var(--color-secondary)' : 'transparent',
                color: activeCategory === null ? '#0a1128' : 'var(--color-text-light)',
                borderColor: activeCategory === null ? 'var(--color-secondary)' : 'var(--glass-border)',
                transition: 'all 0.2s ease',
              }}
            >All</button>
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                id={`cat-${cat.id}`}
                onClick={() => setActiveCategory(activeCategory === cat.id ? null : cat.id)}
                style={{
                  minHeight: '38px',
                  padding: '0.42rem 1rem', borderRadius: '20px', fontSize: '0.84rem', fontWeight: 600,
                  cursor: 'pointer', border: '1px solid',
                  backgroundColor: activeCategory === cat.id ? cat.color : 'transparent',
                  color: activeCategory === cat.id ? '#fff' : 'var(--color-text-light)',
                  borderColor: activeCategory === cat.id ? cat.color : 'var(--glass-border)',
                  transition: 'all 0.2s ease',
                }}
              >
                {cat.number}
              </button>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── Categories List ── */}
      <section className="container" style={{ paddingBottom: '5rem' }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 1rem', color: 'var(--color-text-light)' }}>
            <Search size={48} style={{ opacity: 0.3, marginBottom: '1rem' }} />
            <p style={{ fontSize: '1.2rem' }}>No projects found matching "<strong>{searchTerm}</strong>"</p>
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            style={{ display: 'flex', flexDirection: 'column', gap: '3.5rem' }}
          >
            {filtered.map((cat) => (
              <motion.div key={cat.id} id={`section-${cat.id}`} variants={categoryVariants}>

                {/* Category Hero Banner */}
                <div
                  className="glass"
                  style={{
                    overflow: 'hidden', borderRadius: 'var(--radius-xl)',
                    position: 'relative', marginBottom: '2rem',
                    minHeight: '260px', display: 'flex', flexDirection: 'column',
                  }}
                >
                  {/* Background image or gradient */}
                  {cat.image ? (
                    <div style={{
                      position: 'absolute', inset: 0,
                      backgroundImage: `url(${cat.image})`,
                      backgroundSize: 'cover', backgroundPosition: 'center',
                      filter: 'brightness(0.35)',
                    }} />
                  ) : (
                    <div style={{
                      position: 'absolute', inset: 0,
                      background: cat.gradient,
                      opacity: 0.5,
                    }} />
                  )}

                  {/* Overlay gradient */}
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: `linear-gradient(90deg, rgba(0,0,0,0.86) 0%, rgba(0,0,0,0.4) 65%, rgba(0,0,0,0.2) 100%)`,
                  }} />

                  {/* Content */}
                  <div style={{
                    position: 'relative', zIndex: 2, padding: 'clamp(1.35rem, 4vw, 3rem)',
                    display: 'flex', flexDirection: 'column', justifyContent: 'center', flex: 1,
                    maxWidth: '720px',
                  }}>
                    {/* Stats badge */}
                    <div
                      className="project-banner-badge"
                      style={{
                        padding: '0.5rem 0.95rem', borderRadius: 'var(--radius-md)',
                        backgroundColor: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(12px)',
                        border: `1px solid ${cat.accentBorder}`, color: cat.color,
                        fontSize: '0.8rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                      }}
                    >
                      <Zap size={14} />
                      {cat.projects.length} Projects
                    </div>

                    {/* Number + Icon row */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                      <span style={{
                        fontSize: 'clamp(2.2rem, 6vw, 4rem)', fontWeight: 900, lineHeight: 1,
                        color: cat.color, opacity: 0.65, fontVariantNumeric: 'tabular-nums',
                      }}>{cat.number}</span>
                      <div style={{
                        padding: '0.75rem', borderRadius: 'var(--radius-md)',
                        backgroundColor: cat.accentBg, border: `1px solid ${cat.accentBorder}`,
                        color: cat.color, display: 'flex',
                      }}>
                        {cat.icon}
                      </div>
                    </div>

                    <h2 style={{
                      fontSize: 'clamp(1.2rem, 2.5vw, 1.7rem)', color: '#fff',
                      marginBottom: '0.8rem', lineHeight: 1.3,
                    }}>
                      {cat.title}
                    </h2>
                    <p style={{
                      fontSize: 'clamp(0.88rem, 1.5vw, 0.96rem)', color: 'rgba(255,255,255,0.82)',
                      lineHeight: 1.7, marginBottom: '1.2rem',
                    }}>
                      {cat.description}
                    </p>

                    {/* Tags */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {cat.tags.map((tag, i) => (
                        <span key={i} style={{
                          fontSize: '0.74rem', fontWeight: 600, padding: '0.28rem 0.75rem',
                          borderRadius: '20px', backgroundColor: cat.accentBg,
                          color: cat.color, border: `1px solid ${cat.accentBorder}`,
                          backdropFilter: 'blur(8px)',
                        }}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Related Contributions heading */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                  <div style={{ height: '2px', width: '40px', backgroundColor: cat.color, borderRadius: '2px', flexShrink: 0 }} />
                  <span style={{
                    fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.12em',
                    textTransform: 'uppercase', color: cat.color,
                  }}>Related Contributions</span>
                  <div style={{ height: '1px', flex: 1, backgroundColor: 'var(--glass-border)' }} />
                </div>

                {/* Project Cards Grid */}
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 'some' }}
                  className="project-cards-grid"
                >
                  {cat.projects.map((proj, idx) => (
                    <motion.div
                      key={idx}
                      variants={cardVariants}
                      className="glass project-item-card"
                      style={{ borderLeft: `3px solid ${cat.color}` }}
                    >
                      {/* Icon + Title */}
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                        <div style={{
                          flexShrink: 0, padding: '0.55rem',
                          backgroundColor: cat.accentBg, borderRadius: 'var(--radius-md)',
                          color: cat.color,
                        }}>
                          {proj.icon}
                        </div>
                        <h3 style={{
                          fontSize: '0.95rem', fontWeight: 700, lineHeight: 1.4,
                          color: 'var(--color-text)', margin: 0,
                        }}>
                          {proj.title}
                        </h3>
                      </div>

                      {/* Description */}
                      <p style={{
                        fontSize: '0.85rem', color: 'var(--color-text-light)',
                        lineHeight: 1.65, margin: 0,
                      }}>
                        {proj.desc}
                      </p>

                      {/* Footer */}
                      <div style={{
                        marginTop: 'auto', paddingTop: '0.6rem',
                        borderTop: '1px solid var(--glass-border)',
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      }}>
                        <span style={{
                          fontSize: '0.7rem', fontWeight: 600, padding: '0.2rem 0.6rem',
                          borderRadius: '20px', backgroundColor: 'rgba(16,185,129,0.1)',
                          color: '#10B981', border: '1px solid rgba(16,185,129,0.25)',
                        }}>
                          ● Ongoing
                        </span>
                        <ChevronRight size={16} style={{ color: cat.color, opacity: 0.7 }} />
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </section>
    </div>
  );
};

export default Projects;
