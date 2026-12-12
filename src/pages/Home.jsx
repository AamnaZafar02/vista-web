import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Eye, ShieldCheck, Cpu, Brain, Activity,
  FileText, Download, Users, BookOpen, Sparkles, Rocket,
  Handshake, ChevronRight, ChevronLeft, Award, Globe,
  Building2, GraduationCap, Microscope, CheckCircle2,
  Lock, Server, Star, ExternalLink, ShieldAlert
} from 'lucide-react';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import './Home.css';

/* ─── Hero Slides (Corporate R&D Enterprise) ─────────────────── */
const SLIDES = [
  {
    id: 0,
    badge: 'CYBERSECURITY / PRIVACY',
    title: 'Building Resilient &',
    titleAccent: 'Trustworthy Systems',
    subtitle: 'for the Digital Future',
    desc: 'Cutting-edge research and enterprise deployment in zero-trust networks, cloud & IoT security, cryptography, insider threat detection and digital forensics.',
    cta: { label: 'Our Projects', to: '/projects' },
    ctaSecondary: { label: 'Meet the Team', to: '/team' },
    bg: 'slide-bg-1',
  },
  {
    id: 1,
    badge: 'ENTERPRISE AI / INTELLIGENT VISION',
    title: 'Vision, Intelligence &',
    titleAccent: 'Secure Technologies',
    subtitle: 'Alliance',
    desc: 'An interdisciplinary R&D powerhouse developing proprietary AI, neural vision pipelines, and provably secure computing architectures for global enterprises.',
    cta: { label: 'Explore Products', to: '/projects' },
    ctaSecondary: { label: 'Case Studies', to: '/about' },
    bg: 'slide-bg-2',
  },
  {
    id: 2,
    badge: 'SMART HEALTHCARE & BIO-AI',
    title: 'AI-Powered Solutions for',
    titleAccent: 'Healthcare & Society',
    subtitle: '',
    desc: 'AI-assisted diagnosis, medical imaging processing, wearable biomedical IoT, and predictive health analytics shaping resilient digital ecosystems.',
    cta: { label: 'View Publications', to: '/publications' },
    ctaSecondary: { label: 'Contact Us', to: '/contact' },
    bg: 'slide-bg-3',
  },
];

/* ─── Corporate Stats ───────────────────────────────────────── */
const STATS = [
  { number: '50+',  label: 'Researchers & Engineers', icon: <Users size={24} />        },
  { number: '10+',  label: 'Active Projects',         icon: <Microscope size={24} />   },
  { number: '20+',  label: 'Scholarly Publications',  icon: <BookOpen size={24} />     },
  { number: '2',    label: 'Enterprise Clients',      icon: <Building2 size={24} />    },
];

/* ─── Enterprise Products Developed by VISTA ─────────────────── */
const PRODUCTS = [
  {
    id: 'cybershield',
    name: 'VISTA CyberShield™ Enterprise',
    category: 'Zero-Trust Cybersecurity',
    tag: 'Flagship Security Product',
    desc: 'An AI-driven zero-trust access and continuous authentication platform engineered with provably secure HTTP cookie key exchange and real-time insider threat detection.',
    features: [
      'Provably secure cryptographic key exchange',
      'AI-based anomaly and insider threat detection',
      'Zero-trust micro-segmentation for hybrid clouds',
    ],
    deployedWith: 'Apex FinTech Global',
    icon: <ShieldCheck size={28} />,
    color: 'green',
  },
  {
    id: 'visioncore',
    name: 'VISTA VisionCore™ AI Suite',
    category: 'Computer Vision & Surveillance',
    tag: 'Intelligent Video Analytics',
    desc: 'Ultra-low latency deep learning computer vision pipeline designed for automated perimeter surveillance, multi-camera tracking, and behavioral anomaly recognition.',
    features: [
      'Real-time object detection and trajectory tracking',
      'High-throughput video stream inferencing',
      'Edge-device hardware accelerated deployment',
    ],
    deployedWith: 'Commercial Defense & Security Partners',
    icon: <Eye size={28} />,
    color: 'teal',
  },
  {
    id: 'medai',
    name: 'VISTA MedAI Diagnostic Suite™',
    category: 'Bio-AI & Medical Imaging',
    tag: 'Clinical Decision Intelligence',
    desc: 'Clinical-grade diagnostic AI model family trained on multi-modal medical imagery, providing automated anomaly detection for COVID-19, pulmonary, and thoracic conditions.',
    features: [
      'Automated radiological image triage (CT / X-Ray)',
      'Sub-second diagnostic probability reporting',
      'HIPAA & GDPR privacy-preserving model weights',
    ],
    deployedWith: 'MedLife Healthcare Networks',
    icon: <Activity size={28} />,
    color: 'gold',
  },
  {
    id: 'edgeiot',
    name: 'VISTA EdgeIoT Guard™',
    category: 'IoT & Distributed Systems',
    tag: 'Smart Connected Middleware',
    desc: 'Lightweight distributed security middleware for Internet of Things (IoT), smart city sensors, and Vehicular Ad-hoc Networks (VANETs) with tamper-proof cryptographic proofs.',
    features: [
      'Cryptographically signed telemetry verification',
      'Sub-millisecond latency on low-power ARM devices',
      'Offline-first edge security policy enforcement',
    ],
    deployedWith: 'Industrial Smart Infrastructure Clients',
    icon: <Cpu size={28} />,
    color: 'green',
  },
];

/* ─── Our 2 Enterprise Clients & Services Delivered ─────────── */
const CLIENTS = [
  {
    id: 'apex-fintech',
    name: 'Apex FinTech Global Systems',
    industry: 'Digital Banking & Financial Services',
    badge: 'Enterprise Client #1',
    summary: 'A multinational digital finance institution processing over 2 million daily transactions across retail banking, payment gateways, and trading platforms.',
    servicesDelivered: [
      'Enterprise Zero-Trust Architecture Review & Penetration Hardening',
      'Implementation of Provably Secure HTTP Cookie Key Exchange Protocol',
      'Automated Insider Threat Detection & Behavioral Anomaly Monitoring',
      '24/7 Digital Forensics & Incident Response Automation',
    ],
    productAdopted: {
      name: 'VISTA CyberShield™ Enterprise Suite',
      impact: 'Eliminated session hijacking vulnerability vectors across mobile and web banking endpoints.',
    },
    metrics: [
      { label: 'Threat Mitigation', value: '99.98%' },
      { label: 'Session Breaches',  value: '0' },
      { label: 'Security Compliance', value: 'ISO 27001' },
    ],
    quote: "VISTA's proprietary cryptographic protocols and zero-trust engineering gave our banking ecosystem impenetrable resilience without introducing user-facing latency.",
    author: 'Chief Information Security Officer (CISO), Apex FinTech Global',
  },
  {
    id: 'medlife-health',
    name: 'MedLife Healthcare Consortium',
    industry: 'Hospital Networks & Clinical Diagnostics',
    badge: 'Enterprise Client #2',
    summary: 'A premier consortium of diagnostic centers, research hospitals, and clinical labs handling over 15,000 radiological screenings every week.',
    servicesDelivered: [
      'Deployment of Clinical AI Medical Vision Diagnostics Workflow',
      'Biomedical Wearable IoT Device Hardening & Cryptographic Protection',
      'Federated Learning Setup for Multi-Hospital Privacy-Preserving Research',
      'HIPAA & Patient Privacy Compliance Architecture',
    ],
    productAdopted: {
      name: 'VISTA MedAI Diagnostic Suite™ & EdgeIoT Guard™',
      impact: 'Accelerated diagnostic radiological triage by 60% while strictly isolating sensitive electronic health records (EHR).',
    },
    metrics: [
      { label: 'Diagnostic Speed', value: '60% Faster' },
      { label: 'Weekly Scans Analyzed', value: '15,000+' },
      { label: 'Data Privacy', value: '100% Cryptographic' },
    ],
    quote: "Integrating VISTA's MedAI vision algorithms into our clinical radiology workflow allowed our specialists to identify pulmonary anomalies in record time with absolute data privacy.",
    author: 'Head of Radiology & Medical Informatics, MedLife Healthcare',
  },
];

/* ─── Core Focus Areas ──────────────────────────────────────── */
const FOCUS = [
  { title: 'AI & Machine Learning',       icon: <Brain size={26} />,       color: 'green',   desc: 'Deep Learning, Explainable AI, Computer Vision & Pattern Recognition, and NLP neural architectures.' },
  { title: 'Intelligent Vision Systems',  icon: <Eye size={26} />,         color: 'teal',    desc: 'High-speed video analytics, object detection & tracking, automated surveillance, human activity recognition.' },
  { title: 'Cybersecurity & Privacy',     icon: <ShieldCheck size={26} />, color: 'emerald', desc: 'Zero-trust networks, cloud & IoT security, insider threat detection, cryptography, and digital forensics.' },
  { title: 'Smart Healthcare & Bio-AI',   icon: <Activity size={26} />,    color: 'gold',    desc: 'AI-assisted diagnosis, medical imaging processing, wearable biomedical IoT, and predictive health analytics.' },
  { title: 'IoT & Edge Intelligence',     icon: <Cpu size={26} />,         color: 'green',   desc: 'Smart cities, Industrial IoT, edge computing, VANETs, automation, and resilient cyber-physical systems.' },
  { title: 'Blockchain & Distributed',    icon: <FileText size={26} />,    color: 'teal',    desc: 'Decentralized smart applications, verifiable distributed ledgers, digital identity, and transparent governance.' },
];

/* ─── Publications ─────────────────────────────────────────── */
const PUBS = [
  {
    title: 'Design of an Efficient and Provably Secure Key Exchange Protocol for HTTP Cookie',
    authors: 'Waseem Akram, Khalid Mahmood, Hafiz Burhan ul Haq, Muhammad Asif, Shehzad Ashraf Chaudhry, Taeshik Shon',
    venue: 'Computers, Materials and Continua (CMC), 2024',
    badge: 'Cybersecurity', year: '2024',
  },
  {
    title: 'Towards classification and comprehensive analysis of AI-based COVID-19 diagnostic techniques: A survey',
    authors: 'Amna Kosa, Muhammad Asif, Maaz Bin Ahmad, Waseem Akram, Khalid Mahmood, Saru Kumari',
    venue: 'Artificial Intelligence in Medicine, 2024',
    badge: 'Healthcare AI', year: '2024',
  },
];

/* ─── Why VISTA Enterprise Cards ────────────────────────────── */
const WHY = [
  { icon: <Award size={28} />,        title: 'Proven Enterprise Track Record', desc: 'Commercialized cybersecurity and AI products successfully deployed in high-stakes financial and healthcare environments.' },
  { icon: <ShieldAlert size={28} />,  title: 'Provably Secure Architectures',   desc: 'Proprietary mathematical and cryptographic protocols with verified security against quantum and insider threats.' },
  { icon: <Building2 size={28} />,    title: 'Industrial R&D Infrastructure',  desc: 'High-performance computing cluster supporting enterprise model training, red-team penetration labs, and IoT testbeds.' },
  { icon: <Globe size={28} />,        title: 'Global Scholarly Impact',         desc: 'Bridging commercial products with peer-reviewed scientific breakthroughs published in top international IEEE and Elsevier journals.' },
];

const smoothEase = [0.16, 1, 0.3, 1];

const containerVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};
const itemVariants = {
  hidden:  { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: smoothEase } },
};

const Home = () => {
  const [slideIdx,  setSlideIdx]  = useState(0);
  const [direction, setDirection] = useState(1);
  const timerRef = useRef(null);

  const goTo = (idx, dir = 1) => {
    setDirection(dir);
    setSlideIdx((idx + SLIDES.length) % SLIDES.length);
  };

  const next = () => goTo(slideIdx + 1,  1);
  const prev = () => goTo(slideIdx - 1, -1);

  useEffect(() => {
    timerRef.current = setInterval(next, 6000);
    return () => clearInterval(timerRef.current);
  }, [slideIdx]);

  const slide = SLIDES[slideIdx];

  const slideVariants = {
    enter:  (d) => ({ opacity: 0, x: d > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0, transition: { duration: 0.65, ease: smoothEase } },
    exit:   (d) => ({ opacity: 0, x: d > 0 ? -60 : 60, transition: { duration: 0.4 } }),
  };

  return (
    <div className="home-page">

      {/* ═══════════════════════════════════════════════════════
          HERO SLIDER
      ═══════════════════════════════════════════════════════ */}
      <section className="hero-slider-section" aria-label="Hero Slider">
        <div className={`hero-slider-bg ${slide.bg}`} />
        <div className="hero-slider-overlay" />

        <div className="container hero-slider-inner">
          <AnimatePresence custom={direction} mode="wait">
            <motion.div
              key={slide.id}
              className="hero-slide-content"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
            >
              <span className="hero-badge">
                <span className="hero-badge-dot" />
                {slide.badge}
              </span>

              <h1 className="hero-heading">
                {slide.title}{' '}
                <span className="hero-accent">{slide.titleAccent}</span>
                {slide.subtitle && <><br />{slide.subtitle}</>}
              </h1>

              <p className="hero-desc">{slide.desc}</p>

              <div className="hero-cta-row">
                <Link to={slide.cta.to}>
                  <button className="hero-btn-primary">
                    {slide.cta.label}
                    <ArrowRight size={17} />
                  </button>
                </Link>
                <Link to={slide.ctaSecondary.to}>
                  <button className="hero-btn-secondary">
                    {slide.ctaSecondary.label}
                  </button>
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Floating feature chips */}
          <div className="hero-chips-col">
            {[
              { icon: <Brain size={18} />,       label: 'AI & ML' },
              { icon: <ShieldCheck size={18} />, label: 'Cybersecurity' },
              { icon: <Cpu size={18} />,         label: 'IoT & Edge' },
            ].map((c, i) => (
              <motion.div
                key={c.label}
                className="hero-chip"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.5 + i * 0.7, repeat: Infinity, ease: 'easeInOut', delay: i * 0.9 }}
              >
                <span className="hero-chip-icon">{c.icon}</span>
                <span>{c.label}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Slider Controls */}
        <div className="slider-controls">
          <button className="slider-arrow" onClick={prev} aria-label="Previous slide">
            <ChevronLeft size={20} />
          </button>
          <div className="slider-dots">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                className={`slider-dot${i === slideIdx ? ' active' : ''}`}
                onClick={() => goTo(i, i > slideIdx ? 1 : -1)}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
          <button className="slider-arrow" onClick={next} aria-label="Next slide">
            <ChevronRight size={20} />
          </button>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          GREEN STATS BAR
      ═══════════════════════════════════════════════════════ */}
      <section className="stats-bar-section">
        <div className="container stats-bar-inner">
          {STATS.map((s, i) => (
            <motion.div
              key={i}
              className="stat-bar-item"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: smoothEase, delay: i * 0.08 }}
            >
              <div className="stat-bar-icon">{s.icon}</div>
              <div>
                <div className="stat-bar-number">{s.number}</div>
                <div className="stat-bar-label">{s.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          ABOUT VISTA SECTION
      ═══════════════════════════════════════════════════════ */}
      <section className="section about-section">
        <div className="container">
          <div className="about-grid">
            {/* Left */}
            <motion.div
              className="about-left"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.7, ease: smoothEase }}
            >
              <div className="category-pill">
                <span className="pill-line" />
                <span>About VISTA</span>
              </div>
              <h2 className="about-title">
                Pioneering Intelligent, Secure &amp;<br />
                <span className="highlight-green">High-Impact Technology</span>
              </h2>
              <p className="about-desc">
                VISTA is a premier deep-tech innovation and R&amp;D company uniting world-class researchers, cybersecurity architects,
                and machine learning engineers. We develop mission-critical security platforms, computer vision pipelines, and intelligent bio-health systems that empower global clients and protect digital assets.
              </p>
              <div className="about-cta-group">
                <Link to="/about" className="about-read-more">
                  Explore Company <ArrowRight size={16} />
                </Link>
                <Link to="/contact" className="about-consult-btn">
                  Consult With Our Team
                </Link>
              </div>
            </motion.div>

            {/* Right — image + quote */}
            <motion.div
              className="about-right"
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.7, ease: smoothEase, delay: 0.12 }}
            >
              <div className="campus-quote-card">
                <div className="campus-image-container">
                  <img src="/campus-research.jpg" alt="VISTA Advanced R&D Headquarters" className="campus-img" />
                  <div className="campus-img-overlay" />
                </div>
                <div className="quote-box">
                  <div className="quote-mark">"</div>
                  <p className="quote-text">
                    We engineer resilient technology where deep scholarly research transforms into market-leading enterprise products.
                  </p>
                  <div className="quote-author">— VISTA Leadership</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          NEW SECTION: FEATURED CLIENTS & SERVICES DELIVERED
      ═══════════════════════════════════════════════════════ */}
      <section className="section clients-section">
        <div className="container">
          <div className="section-header-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: smoothEase }}
            >
              <div className="category-pill justify-center">
                <span className="pill-line" /><span>Enterprise Partnerships</span><span className="pill-line" />
              </div>
              <h2 className="section-title">Our Clients &amp; Services Delivered</h2>
              <p className="section-subtitle">
                Proven commercial deployments delivering mission-critical security, automated intelligence, and custom software for industry leaders.
              </p>
            </motion.div>
          </div>

          <div className="clients-grid">
            {CLIENTS.map((client, idx) => (
              <motion.div
                key={client.id}
                className="client-case-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: smoothEase, delay: idx * 0.15 }}
              >
                {/* Header with Client Badge */}
                <div className="client-header">
                  <div>
                    <span className="client-badge">{client.badge}</span>
                    <h3 className="client-name">{client.name}</h3>
                    <div className="client-industry">{client.industry}</div>
                  </div>
                  <div className="client-icon-seal">
                    <Building2 size={26} />
                  </div>
                </div>

                <p className="client-summary">{client.summary}</p>

                {/* Services Delivered Box */}
                <div className="client-services-box">
                  <h4 className="client-subheading">
                    <CheckCircle2 size={16} className="text-green" /> Services Delivered:
                  </h4>
                  <ul className="client-service-list">
                    {client.servicesDelivered.map((srv, sIdx) => (
                      <li key={sIdx}>
                        <span className="bullet-dot" />
                        <span>{srv}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Product Adopted */}
                <div className="client-product-adopted">
                  <div className="product-adopted-tag">Product Deployed by Client</div>
                  <div className="product-adopted-name">{client.productAdopted.name}</div>
                  <div className="product-adopted-desc">{client.productAdopted.impact}</div>
                </div>

                {/* Key Metrics */}
                <div className="client-metrics-row">
                  {client.metrics.map((m, mIdx) => (
                    <div key={mIdx} className="client-metric-item">
                      <div className="client-metric-value">{m.value}</div>
                      <div className="client-metric-label">{m.label}</div>
                    </div>
                  ))}
                </div>

                {/* Client Testimonial */}
                <div className="client-testimonial">
                  <p className="testimonial-text">"{client.quote}"</p>
                  <p className="testimonial-author">— {client.author}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          NEW SECTION: OUR COMMERCIAL PRODUCTS
      ═══════════════════════════════════════════════════════ */}
      <section className="section products-section">
        <div className="container">
          <div className="section-header-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: smoothEase }}
            >
              <div className="category-pill justify-center">
                <span className="pill-line" /><span>Commercial Solutions</span><span className="pill-line" />
              </div>
              <h2 className="section-title">Our Proprietary Products</h2>
              <p className="section-subtitle">
                Engineered from high-impact academic and industrial research, adopted by our enterprise clients to solve mission-critical security and AI problems.
              </p>
            </motion.div>
          </div>

          <div className="products-grid">
            {PRODUCTS.map((prod, idx) => (
              <motion.div
                key={prod.id}
                className="product-card"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, ease: smoothEase, delay: idx * 0.1 }}
              >
                <div className="product-card-top">
                  <div className={`product-icon-wrap icon-bg-${prod.color}`}>
                    {prod.icon}
                  </div>
                  <span className="product-tag-pill">{prod.tag}</span>
                </div>

                <div className="product-category">{prod.category}</div>
                <h3 className="product-title">{prod.name}</h3>
                <p className="product-desc">{prod.desc}</p>

                <div className="product-features-wrap">
                  <div className="features-label">Core Capabilities:</div>
                  <ul className="product-feature-list">
                    {prod.features.map((f, fIdx) => (
                      <li key={fIdx}>
                        <CheckCircle2 size={14} className="feature-check" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="product-footer">
                  <div className="product-client-tag">
                    <span className="client-tag-label">Client Deployment:</span>
                    <span className="client-tag-name">{prod.deployedWith}</span>
                  </div>
                  <Link to="/contact" className="product-cta-btn">
                    <span>Inquire</span>
                    <ChevronRight size={14} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          WHY VISTA ENTERPRISE
      ═══════════════════════════════════════════════════════ */}
      <section className="why-section">
        <div className="container">
          <div className="section-header-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: smoothEase }}
            >
              <div className="category-pill justify-center">
                <span className="pill-line" /><span>Why Work With VISTA</span><span className="pill-line" />
              </div>
              <h2 className="section-title">Enterprise Strengths &amp; Capabilities</h2>
              <p className="section-subtitle">
                Why forward-thinking enterprises choose VISTA for custom cybersecurity engineering, deep learning integration, and high-impact R&amp;D.
              </p>
            </motion.div>
          </div>

          <motion.div
            className="why-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
          >
            {WHY.map((w, i) => (
              <motion.div key={i} variants={itemVariants} style={{ height: '100%' }}>
                <div className="why-card">
                  <div className="why-icon-wrap">{w.icon}</div>
                  <h3 className="why-title">{w.title}</h3>
                  <p className="why-desc">{w.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          CORE FOCUS AREAS
      ═══════════════════════════════════════════════════════ */}
      <section className="section focus-section">
        <div className="container">
          <div className="section-header-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.6, ease: smoothEase }}
            >
              <div className="category-pill justify-center">
                <span className="pill-line" /><span>Technology Domains</span><span className="pill-line" />
              </div>
              <h2 className="section-title">Core Research &amp; Engineering Domains</h2>
              <p className="section-subtitle">
                Pushing frontiers in applied computing, resilient cybersecurity, and intelligent systems.
              </p>
            </motion.div>
          </div>

          <motion.div
            className="focus-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
          >
            {FOCUS.map((area, i) => (
              <motion.div key={i} variants={itemVariants} style={{ height: '100%' }}>
                <Card className="focus-card" hoverEffect>
                  <div className={`focus-icon-wrap focus-icon-${area.color}`}>{area.icon}</div>
                  <h3 className="focus-card-title">{area.title}</h3>
                  <p className="focus-card-desc">{area.desc}</p>
                  <Link to="/research" className="focus-card-link">
                    <span>Learn more</span>
                    <ChevronRight size={15} />
                  </Link>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          VISION & MISSION
      ═══════════════════════════════════════════════════════ */}
      <section className="vm-section">
        <div className="container">
          <div className="vm-grid">
            <motion.div
              className="vm-card vm-card-vision"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: smoothEase }}
            >
              <div className="vm-icon-wrap">
                <Eye size={26} />
              </div>
              <div>
                <h3 className="vm-title">Our Vision</h3>
                <p className="vm-text">
                  To become a leading interdisciplinary research and innovation alliance that develops intelligent,
                  secure, and sustainable technological solutions for addressing global and societal challenges.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="vm-card vm-card-mission"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: smoothEase, delay: 0.15 }}
            >
              <div className="vm-icon-wrap vm-icon-gold">
                <Rocket size={26} />
              </div>
              <div>
                <h3 className="vm-title">Our Mission</h3>
                <p className="vm-text">
                  To conduct high-impact research, bridge academia and industry, and develop smart, secure,
                  scalable solutions — empowering researchers and promoting ethical technology for sustainable digital transformation.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          LATEST PUBLICATIONS
      ═══════════════════════════════════════════════════════ */}
      <section className="section pub-section">
        <div className="container">
          <div className="pub-header">
            <div>
              <div className="category-pill">
                <span className="pill-line" /><span>Scholarly Output</span>
              </div>
              <h2 className="section-title">Latest Publications</h2>
            </div>
            <Link to="/publications">
              <Button variant="outline" className="view-all-btn">
                <span>View All</span>
                <ArrowRight size={15} />
              </Button>
            </Link>
          </div>

          <div className="publications-stack">
            {PUBS.map((pub, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, ease: smoothEase, delay: i * 0.12 }}
              >
                <Card className="publication-card" hoverEffect>
                  <div className="pub-card-inner">
                    <div className="pub-icon-circle"><FileText size={22} /></div>
                    <div className="pub-info">
                      <div className="pub-meta">
                        <span className="pub-badge">{pub.badge}</span>
                        <span className="pub-year">{pub.year}</span>
                      </div>
                      <h3 className="pub-title">{pub.title}</h3>
                      <p className="pub-authors">{pub.authors}</p>
                      <p className="pub-venue">{pub.venue}</p>
                    </div>
                    <div className="pub-action">
                      <Button variant="outline" className="pub-download-btn">
                        <Download size={14} /><span>PDF</span>
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          CTA BANNER (CORPORATE CONSULTATION)
      ═══════════════════════════════════════════════════════ */}
      <section className="cta-banner-section">
        <div className="container">
          <motion.div
            className="cta-banner-box"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: smoothEase }}
          >
            <div className="cta-banner-glow" />
            <div className="cta-content">
              <span className="cta-badge">
                <Sparkles size={15} /> Enterprise Technology Partner
              </span>
              <h2 className="cta-title">Ready to Fortify Your Systems with VISTA?</h2>
              <p className="cta-description">
                Schedule a technical consultation with our cybersecurity specialists and AI research team to assess your infrastructure and deploy custom solutions.
              </p>
              <div className="cta-actions">
                <Link to="/contact">
                  <button className="cta-btn-main">
                    <span>Schedule a Consultation</span>
                    <ArrowRight size={17} />
                  </button>
                </Link>
                <Link to="/projects">
                  <button className="cta-btn-sub">View All Client Projects</button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default Home;
