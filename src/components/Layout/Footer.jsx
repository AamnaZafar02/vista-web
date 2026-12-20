import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, CheckCircle2, ArrowRight, Phone, MapPin, MessageCircle } from 'lucide-react';
import logoImg from '../../assets/image.jpeg';
import './Footer.css';

/* Brand icon SVGs */
const IconFacebook  = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>;
const IconYoutube   = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.96-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z"/></svg>;
const IconLinkedin  = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>;
const IconInstagram = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/></svg>;
const IconTwitter   = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>;

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => { setSubscribed(false); setEmail(''); }, 4000);
    }
  };

  const navCols = [
    {
      title: 'Products & Solutions',
      links: [
        { label: 'VISTA CyberShield™',     to: '/projects'     },
        { label: 'VISTA VisionCore™ AI',   to: '/projects'     },
        { label: 'VISTA MedAI Suite™',     to: '/projects'     },
        { label: 'VISTA EdgeIoT Guard™',   to: '/projects'     },
        { label: 'Zero-Trust Architecture', to: '/research'    },
      ],
    },
    {
      title: 'Company & Clients',
      links: [
        { label: 'About VISTA',            to: '/about'        },
        { label: 'Our Clients & Services', to: '/projects'     },
        { label: 'Scientific Papers',      to: '/publications' },
        { label: 'Leadership & Team',      to: '/team'         },
        { label: 'Contact & Inquiries',    to: '/contact'      },
      ],
    },
  ];

  const socials = [
    { icon: <IconFacebook  />, href: 'https://facebook.com',  label: 'Facebook'  },
    { icon: <IconTwitter   />, href: 'https://twitter.com',   label: 'Twitter'   },
    { icon: <IconYoutube   />, href: 'https://youtube.com',   label: 'YouTube'   },
    { icon: <IconLinkedin  />, href: 'https://linkedin.com',  label: 'LinkedIn'  },
    { icon: <IconInstagram />, href: 'https://instagram.com', label: 'Instagram' },
  ];

  return (
    <footer className="site-footer">
      {/* ── Top green bar ── */}
      <div className="footer-top-bar">
        <div className="footer-top-inner">
          <div className="footer-brand-wrap">
            <img src={logoImg} alt="VISTA Logo" className="footer-logo-img" />
            <div>
              <div className="footer-brand-title">VISTA Alliance</div>
              <div className="footer-brand-tagline">Vision, Intelligence &amp; Secure Technologies</div>
            </div>
          </div>
          <div className="footer-social-row">
            {socials.map(s => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="footer-social-btn"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ── Main footer body ── */}
      <div className="footer-body">
        <div className="footer-body-inner">

          {/* Contact info */}
          <div className="footer-col-wide">
            <h4 className="footer-col-title">Get In Touch</h4>
            <div className="footer-contact-item">
              <MapPin size={15} className="footer-contact-icon" />
              <a
                href="https://www.google.com/maps/search/?api=1&query=Building+221,+Phase+A,+Dream+Garden,+Lahore,+Pakistan"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-contact-link"
              >
                Building 221, Phase A, Dream Garden, Lahore, Pakistan.
              </a>
            </div>
            <div className="footer-contact-item">
              <Phone size={15} className="footer-contact-icon" />
              <a href="tel:+923412815683" className="footer-contact-link">+92 341 2815683</a>
            </div>
            <div className="footer-contact-item">
              <MessageCircle size={15} className="footer-contact-icon" />
              <a
                href="https://wa.me/923412815683"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-contact-link"
              >
                WhatsApp: +92 341 2815683
              </a>
            </div>
            <div className="footer-contact-item">
              <Mail size={15} className="footer-contact-icon" />
              <a href="mailto:corporate@vista-alliance.com" className="footer-contact-link">corporate@vista-alliance.com</a>
            </div>
            <p className="footer-about-text">
              Advanced R&amp;D enterprise pioneering quantum-resilient cybersecurity, intelligent neural vision, and mission-critical software solutions.
            </p>
          </div>

          {/* Nav columns */}
          {navCols.map(col => (
            <div key={col.title}>
              <h4 className="footer-col-title">{col.title}</h4>
              <ul className="footer-link-list">
                {col.links.map(l => (
                  <li key={l.label}>
                    <Link to={l.to} className="footer-nav-link">
                      <span className="footer-arrow">›</span>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div className="footer-col-wide">
            <h4 className="footer-col-title">Stay Informed</h4>
            <p className="footer-newsletter-desc">
              Receive monthly technical whitepapers, cybersecurity briefings, and enterprise case studies.
            </p>
            {subscribed ? (
              <div className="footer-success-msg">
                <CheckCircle2 size={17} />
                Subscribed successfully!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="footer-subscribe-form">
                <input
                  type="email"
                  placeholder="Your corporate email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  className="footer-email-input"
                />
                <button type="submit" className="footer-subscribe-btn" aria-label="Subscribe">
                  <ArrowRight size={17} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="footer-bottom-bar">
        <div className="footer-bottom-inner">
          <p className="footer-copyright">
            © {new Date().getFullYear()} VISTA — Vision, Intelligence &amp; Secure Technologies Alliance. All rights reserved.
          </p>
          <div className="footer-legal-links">
            {['Privacy Policy', 'Security Compliance', 'Terms of Service', 'Sitemap'].map((l, i) => (
              <Link key={i} to="/about" className="footer-legal-link">
                {l}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
