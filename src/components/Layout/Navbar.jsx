import React, { useState, useEffect, useRef } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  Menu, X, LogOut, LayoutDashboard,
  Search, ArrowRight, ChevronDown, Phone, Mail, Rss
} from 'lucide-react';
import logoImg from '../../assets/image.jpeg';
import './Navbar.css';

/* Social icon SVGs */
const IconFacebook  = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>;
const IconYoutube   = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.96-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z"/></svg>;
const IconLinkedin  = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>;
const IconInstagram = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/></svg>;

/* ─── Corporate News Ticker Items (No Admissions, 100% Enterprise) ─── */
const TICKER_ITEMS = [
  'VISTA CyberShield Enterprise deployed for tier-1 banking & FinTech infrastructure',
  'Case Study: MedAI Vision Suite accelerates diagnostic turnaround by 60% for healthcare networks',
  'VISTA researchers present quantum-safe cryptographic protocols at IEEE INFOCOM 2026',
  'New Enterprise Product: VISTA EdgeIoT Security Middleware v2.4 launched',
  'Strategic Enterprise Partnership: AI vision solutions scaled across smart surveillance networks',
  'Scholarly Output: Breakthrough COVID-19 AI diagnostic paper featured in Artificial Intelligence in Medicine',
];

/* ─── Nav Structure ──────────────────────────────────────── */
const NAV_ITEMS = [
  { name: 'Home',  path: '/' },
  {
    name: 'Company',
    children: [
      { name: 'About VISTA',         path: '/about' },
      { name: 'Vision & Mission',    path: '/about' },
      { name: 'Leadership & Team',   path: '/team'  },
      { name: 'Careers & Fellows',   path: '/team'  },
    ],
  },
  {
    name: 'Products',
    children: [
      { name: 'VISTA CyberShield™',     path: '/projects' },
      { name: 'VISTA VisionCore™ AI',   path: '/projects' },
      { name: 'VISTA MedAI Suite™',     path: '/projects' },
      { name: 'VISTA EdgeIoT Guard™',   path: '/projects' },
    ],
  },
  {
    name: 'R&D & Science',
    children: [
      { name: 'Research Areas',         path: '/research'     },
      { name: 'Client Case Studies',    path: '/projects'     },
      { name: 'Scientific Papers',      path: '/publications' },
      { name: 'Insights & Blog',        path: '/blog'         },
    ],
  },
  { name: 'Projects',      path: '/projects'     },
  { name: 'Publications',  path: '/publications' },
  { name: 'Team',          path: '/team'         },
  { name: 'Blog',          path: '/blog'         },
  { name: 'Contact',       path: '/contact'      },
];

const Navbar = () => {
  const { user, isAdmin, signOut } = useAuth();
  const navigate = useNavigate();

  const [isOpen,       setIsOpen]       = useState(false);
  const [isScrolled,   setIsScrolled]   = useState(false);
  const [topHidden,    setTopHidden]    = useState(false);
  const [showSearch,   setShowSearch]   = useState(false);
  const [searchQuery,  setSearchQuery]  = useState('');
  const [openDropdown, setOpenDropdown] = useState(null);

  const lastScrollY  = useRef(0);
  const topBarHeight = useRef(72);

  /* ── scroll handler ──────────────────────────────────── */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 20);
      setTopHidden(y > lastScrollY.current && y > topBarHeight.current);
      lastScrollY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ── keyboard & body scroll lock ────────────────────── */
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        setShowSearch(false);
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen || showSearch) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, showSearch]);

  const handleSignOut = async () => {
    await signOut();
    setIsOpen(false);
    navigate('/');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setShowSearch(false);
      navigate(`/research?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const tickerDouble = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <>
      {/* ════════════════════════════════════════════════
          TOP SECTION (slides away on scroll-down)
      ════════════════════════════════════════════════ */}
      <div className={`navbar-top-section${topHidden ? ' hidden' : ''}`}>

        {/* ── Top Corporate Utility Bar ── */}
        <div className="top-utility-bar">
          <div className="top-bar-inner">
            <div className="top-bar-left">
              <a href="tel:+923412815683"><Phone size={12} /><span>+92 341 2815683</span></a>
              <span className="top-bar-divider">|</span>
              <a href="mailto:corporate@vista-alliance.com"><Mail size={12} /><span>corporate@vista-alliance.com</span></a>
              <span className="top-bar-divider top-bar-extra">|</span>
              <NavLink to="/contact" className="top-bar-extra">Client Portal</NavLink>
              <span className="top-bar-divider top-bar-extra">|</span>
              <NavLink to="/contact" className="top-bar-extra">Enterprise Support</NavLink>
              <span className="top-bar-divider top-bar-extra">|</span>
              <NavLink to="/team" className="top-bar-extra">Careers</NavLink>
            </div>
            <div className="top-bar-right top-bar-social">
              <a href="https://facebook.com"  target="_blank" rel="noreferrer" aria-label="Facebook">  <IconFacebook  /></a>
              <a href="https://youtube.com"   target="_blank" rel="noreferrer" aria-label="YouTube">   <IconYoutube   /></a>
              <a href="https://linkedin.com"  target="_blank" rel="noreferrer" aria-label="LinkedIn">  <IconLinkedin  /></a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"> <IconInstagram /></a>
            </div>
          </div>
        </div>

        {/* ── Corporate Announcement Ticker ── */}
        <div className="news-ticker-bar">
          <div className="ticker-label">
            <Rss size={12} />
            <span>Enterprise Updates</span>
          </div>
          <div className="ticker-track-wrap">
            <div className="ticker-track">
              {tickerDouble.map((item, i) => (
                <span key={i} className="ticker-item">
                  <span className="ticker-dot" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════════════
          MAIN NAVIGATION BAR
      ════════════════════════════════════════════════ */}
      <header
        className={`navbar-riphah${isScrolled ? ' scrolled' : ''}${topHidden ? ' top-hidden' : ''}${isOpen ? ' menu-open' : ''}`}
      >
        <div className="nav-container">

          {/* Logo */}
          <NavLink to="/" className="nav-logo" onClick={() => setIsOpen(false)}>
            <div className="logo-wrapper">
              <img src={logoImg} alt="VISTA Alliance Logo" className="logo-img" />
            </div>
          </NavLink>

          {/* Desktop Nav & Mobile Drawer */}
          <nav className={`nav-menu${isOpen ? ' active' : ''}`} aria-label="Main navigation">
            {/* Mobile drawer header */}
            <div className="nav-drawer-header">
              <NavLink to="/" className="nav-logo" onClick={() => setIsOpen(false)}>
                <img src={logoImg} alt="VISTA Alliance Logo" className="drawer-logo-img" />
              </NavLink>
              <button
                type="button"
                className="drawer-close-btn"
                onClick={() => setIsOpen(false)}
                aria-label="Close navigation menu"
              >
                <X size={20} />
              </button>
            </div>

            <ul className="nav-list">
              {NAV_ITEMS.map((item) =>
                item.children ? (
                  <li
                    key={item.name}
                    className={`nav-item${openDropdown === item.name ? ' open' : ''}`}
                    onMouseEnter={() => { if (window.innerWidth > 1120) setOpenDropdown(item.name); }}
                    onMouseLeave={() => { if (window.innerWidth > 1120) setOpenDropdown(null); }}
                  >
                    <button
                      type="button"
                      className="nav-link"
                      onClick={() => setOpenDropdown(openDropdown === item.name ? null : item.name)}
                      aria-expanded={openDropdown === item.name}
                    >
                      <span>{item.name}</span>
                      <ChevronDown size={14} className="chevron-icon" />
                    </button>
                    <div className="dropdown-menu" role="menu">
                      {item.children.map((child, ci) => (
                        <NavLink
                          key={ci}
                          to={child.path}
                          className="dropdown-link"
                          role="menuitem"
                          onClick={() => { setOpenDropdown(null); setIsOpen(false); }}
                        >
                          {child.name}
                        </NavLink>
                      ))}
                    </div>
                  </li>
                ) : (
                  <li key={item.name} className="nav-item">
                    <NavLink
                      to={item.path}
                      end={item.path === '/'}
                      className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                      onClick={() => { setOpenDropdown(null); setIsOpen(false); }}
                    >
                      {item.name}
                    </NavLink>
                  </li>
                )
              )}
            </ul>

            {/* Actions */}
            <div className="nav-actions">
              <button type="button" className="nav-icon-btn" onClick={() => setShowSearch(true)} aria-label="Search">
                <Search size={16} />
              </button>

              {user ? (
                <div className="user-profile-section">
                  {isAdmin && (
                    <NavLink to="/admin" onClick={() => setIsOpen(false)} className="admin-link">
                      <LayoutDashboard size={14} /> Admin
                    </NavLink>
                  )}
                  <img
                    src={user.user_metadata?.avatar_url
                      || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.user_metadata?.full_name || user.email)}&background=000080&color=fff&size=80`}
                    alt="Avatar"
                    className="nav-avatar"
                  />
                  <button type="button" onClick={handleSignOut} className="signout-btn" aria-label="Sign out">
                    <LogOut size={14} />
                  </button>
                </div>
              ) : (
                <div className="auth-actions">
                  <NavLink to="/login"   onClick={() => setIsOpen(false)} className="nav-signin">Sign In</NavLink>
                  <NavLink to="/contact" className="join-us-pill" onClick={() => setIsOpen(false)}>
                    <span>Request Consultation</span>
                    <ArrowRight size={14} className="pill-arrow" />
                  </NavLink>
                </div>
              )}
            </div>

            {/* Mobile drawer corporate utility links (adapts top bar links on mobile) */}
            <div className="drawer-corporate-info">
              <div className="drawer-corp-links">
                <NavLink to="/contact" onClick={() => setIsOpen(false)}>Client Portal</NavLink>
                <NavLink to="/contact" onClick={() => setIsOpen(false)}>Enterprise Support</NavLink>
                <NavLink to="/team" onClick={() => setIsOpen(false)}>Careers</NavLink>
              </div>
              <div className="drawer-corp-contact">
                <a href="tel:+923412815683"><Phone size={13} /> +92 341 2815683</a>
                <a href="mailto:corporate@vista-alliance.com"><Mail size={13} /> corporate@vista-alliance.com</a>
              </div>
              <div className="drawer-corp-socials">
                <a href="https://facebook.com"  target="_blank" rel="noreferrer" aria-label="Facebook">  <IconFacebook  /></a>
                <a href="https://youtube.com"   target="_blank" rel="noreferrer" aria-label="YouTube">   <IconYoutube   /></a>
                <a href="https://linkedin.com"  target="_blank" rel="noreferrer" aria-label="LinkedIn">  <IconLinkedin  /></a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"> <IconInstagram /></a>
              </div>
            </div>
          </nav>

          {/* Mobile right controls */}
          <div className="mobile-toggle">
            <button type="button" className="nav-icon-btn" onClick={() => setShowSearch(true)} aria-label="Search">
              <Search size={18} />
            </button>
            <button type="button" className="menu-btn" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Menu" aria-expanded={isOpen}>
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Backdrop */}
      {isOpen && (
        <div className="nav-backdrop" onClick={() => setIsOpen(false)} aria-hidden="true" />
      )}

      {/* ════════ SEARCH MODAL ════════ */}
      {showSearch && (
        <div className="search-modal-backdrop" onClick={() => setShowSearch(false)}>
          <div className="search-modal-box" onClick={(e) => e.stopPropagation()}>
            <form onSubmit={handleSearch} className="search-modal-form">
              <Search size={20} className="modal-search-icon" />
              <input
                type="text"
                placeholder="Search products, client solutions, publications…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
              <button type="button" className="close-search-btn" onClick={() => setShowSearch(false)} aria-label="Close search">
                <X size={18} />
              </button>
            </form>
            <div className="search-modal-hints">
              <span>Quick tags:</span>
              {['CyberShield', 'Zero-Trust', 'Machine Learning', 'Edge IoT', 'MedAI'].map(tag => (
                <button key={tag} type="button" onClick={() => setSearchQuery(tag)}>{tag}</button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
