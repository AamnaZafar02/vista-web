import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send, CheckCircle2, AlertCircle, Loader2, MessageCircle } from 'lucide-react';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, loading, success, error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('https://formspree.io/f/xpqbrzgp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error('Form submission error:', err);
      setStatus('error');
    }
  };

  return (
    <div>
      <section className="section container" style={{ paddingBottom: '2rem' }}>
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <h1 className="page-hero-title">
            Get in <span className="text-gradient">Touch</span>
          </h1>
          <p className="page-hero-subtitle">
            Interested in collaboration, research, or joining our team? Reach out to us.
          </p>
        </motion.div>
      </section>

      <section className="container section" style={{ paddingTop: '1.5rem' }}>
        <div className="responsive-two-col">

          {/* Contact Form */}
          <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.15 }}>
            <Card style={{ padding: 'clamp(1.35rem, 3.5vw, 2.5rem)', borderTop: '4px solid var(--color-primary)' }} hoverEffect={false}>
              <h2 style={{ marginBottom: '1.4rem', fontSize: 'clamp(1.4rem, 1.2rem + 0.8vw, 1.8rem)' }}>Send a Message</h2>

              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{ textAlign: 'center', padding: '2rem 0' }}
                >
                  <CheckCircle2 size={64} color="#10B981" style={{ margin: '0 auto 1rem' }} />
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Message Sent!</h3>
                  <p style={{ color: 'var(--color-text-light)', marginBottom: '1.5rem' }}>Thank you for reaching out. We will get back to you soon.</p>
                  <Button onClick={() => setStatus('idle')} variant="outline">Send Another Message</Button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
                  <div>
                    <label htmlFor="contact-name" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.92rem' }}>Name</label>
                    <input
                      id="contact-name"
                      className="vista-input"
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your Full Name"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.92rem' }}>Email</label>
                    <input
                      id="contact-email"
                      className="vista-input"
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="email@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-message" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.92rem' }}>Message</label>
                    <textarea
                      id="contact-message"
                      className="vista-textarea"
                      name="message"
                      rows="5"
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      style={{ resize: 'vertical' }}
                      placeholder="How can we help you?"
                    ></textarea>
                  </div>

                  {status === 'error' && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#EF4444', fontSize: '0.9rem' }}>
                      <AlertCircle size={16} />
                      <span>Oops! Something went wrong. Please try again.</span>
                    </div>
                  )}

                  <Button
                    type="submit"
                    disabled={status === 'loading'}
                    style={{ width: '100%', marginTop: '0.35rem' }}
                  >
                    {status === 'loading' ? (
                      <><Loader2 size={18} className="spin" /> Sending...</>
                    ) : (
                      <><Send size={18} /> Send Message</>
                    )}
                  </Button>
                </form>
              )}
            </Card>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.25 }} style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            <Card style={{ padding: 'clamp(1.35rem, 3.5vw, 2.5rem)', borderTop: '4px solid var(--color-secondary)' }} hoverEffect={false}>
              <h3 style={{ marginBottom: '1.4rem', fontSize: 'clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem)' }}>Contact Information</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                  <div style={{ padding: '0.65rem', backgroundColor: 'rgba(0, 0, 128, 0.08)', borderRadius: '50%', flexShrink: 0 }}>
                    <MapPin size={20} color="var(--color-primary)" />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <h4 style={{ margin: '0 0 0.2rem', fontSize: '1.05rem', color: 'var(--color-text)' }}>Location</h4>
                    <p style={{ margin: 0, color: 'var(--color-text-light)' }}>
                      <a
                        href="https://www.google.com/maps/search/?api=1&query=Building+221,+Phase+A,+Dream+Garden,+Lahore,+Pakistan"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: 'inherit', textDecoration: 'none', transition: 'color 0.2s ease' }}
                        onMouseOver={(e) => { e.currentTarget.style.color = 'var(--color-primary)'; }}
                        onMouseOut={(e) => { e.currentTarget.style.color = 'inherit'; }}
                      >
                        Building 221, Phase A, Dream Garden, Lahore, Pakistan.
                      </a>
                    </p>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                  <div style={{ padding: '0.65rem', backgroundColor: 'rgba(0, 0, 128, 0.08)', borderRadius: '50%', flexShrink: 0 }}>
                    <Mail size={20} color="var(--color-primary)" />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <h4 style={{ margin: '0 0 0.2rem', fontSize: '1.05rem', color: 'var(--color-text)' }}>Email</h4>
                    <p style={{ margin: 0, color: 'var(--color-text-light)', wordBreak: 'break-word' }}>contact@vista.edu<br />research@vista.edu</p>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                  <div style={{ padding: '0.65rem', backgroundColor: 'rgba(0, 0, 128, 0.08)', borderRadius: '50%', flexShrink: 0 }}>
                    <Phone size={20} color="var(--color-primary)" />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <h4 style={{ margin: '0 0 0.2rem', fontSize: '1.05rem', color: 'var(--color-text)' }}>Phone</h4>
                    <p style={{ margin: 0, color: 'var(--color-text-light)' }}>
                      <a
                        href="tel:+923412815683"
                        style={{ color: 'inherit', textDecoration: 'none', fontWeight: '500', transition: 'color 0.2s ease' }}
                        onMouseOver={(e) => { e.currentTarget.style.color = 'var(--color-primary)'; }}
                        onMouseOut={(e) => { e.currentTarget.style.color = 'inherit'; }}
                      >
                        +92 341 2815683
                      </a>
                    </p>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                  <div style={{ padding: '0.65rem', backgroundColor: 'rgba(0, 0, 128, 0.08)', borderRadius: '50%', flexShrink: 0 }}>
                    <MessageCircle size={20} color="var(--color-primary)" />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <h4 style={{ margin: '0 0 0.2rem', fontSize: '1.05rem', color: 'var(--color-text)' }}>WhatsApp</h4>
                    <p style={{ margin: 0, color: 'var(--color-text-light)' }}>
                      <a
                        href="https://wa.me/923412815683"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: 'inherit', textDecoration: 'none', fontWeight: '500', transition: 'color 0.2s ease' }}
                        onMouseOver={(e) => { e.currentTarget.style.color = 'var(--color-primary)'; }}
                        onMouseOut={(e) => { e.currentTarget.style.color = 'inherit'; }}
                      >
                        +92 341 2815683
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            <Card style={{ padding: '0.85rem', flex: 1, minHeight: '250px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--color-surface)', overflow: 'hidden' }} hoverEffect={false}>
              <iframe
                title="VISTA Location Map — Building 221, Phase A, Dream Garden, Lahore, Pakistan"
                src="https://maps.google.com/maps?q=Building%20221%2C%20Phase%20A%2C%20Dream%20Garden%2C%20Lahore%2C%20Pakistan&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '260px', borderRadius: 'var(--radius-md)' }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </Card>
          </motion.div>

        </div>
      </section>
    </div>
  );
};

export default Contact;
