import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight } from 'lucide-react';
import Card from '../components/UI/Card';

const Blog = () => {
  const posts = [
    {
      id: 1,
      title: 'The Future of Ethical AI in Surveillance',
      excerpt: 'As computer vision systems become more prevalent, the need for built-in privacy measures is paramount. We explore how differential privacy can be integrated at the sensor level.',
      author: 'Dr. Maaz',
      date: 'May 1, 2026',
      category: 'Insights',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 2,
      title: 'Breakthrough in Low-Light Object Detection',
      excerpt: 'Our latest research demonstrates a 40% improvement in detecting anomalies in extremely low-light environments using a novel hybrid transformer architecture.',
      author: 'Prof. Dr. Asif',
      date: 'April 15, 2026',
      category: 'Research',
      image: 'https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 3,
      title: 'VISTA Secures Grant for Smart City Grid',
      excerpt: 'We are proud to announce a new partnership to deploy our predictive AI models across the metropolitan energy grid to optimize consumption.',
      author: 'VISTA PR Team',
      date: 'March 28, 2026',
      category: 'News',
      image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=800'
    }
  ];

  return (
    <div>
      <section className="section container" style={{ paddingBottom: '2rem' }}>
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <h1 className="page-hero-title">
            Blog & <span className="text-gradient">Insights</span>
          </h1>
          <p className="page-hero-subtitle">
            Latest news, articles, and case studies from the VISTA community.
          </p>
        </motion.div>
      </section>

      <section className="container section" style={{ paddingTop: '1.5rem' }}>
        <div className="blog-cards-grid">
          {posts.map((post, index) => (
            <motion.div
              key={post.id}
              style={{ height: '100%' }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: index * 0.08 }}
            >
              <Card style={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: 0, borderTop: '3px solid var(--color-primary)' }}>
                <div className="blog-card-img-wrap">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="blog-card-img"
                  />
                </div>
                <div style={{ padding: 'clamp(1.35rem, 2.5vw, 2rem)', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <span style={{
                    alignSelf: 'flex-start',
                    padding: '0.3rem 0.85rem',
                    backgroundColor: 'rgba(0, 0, 128, 0.08)',
                    color: 'var(--color-primary)',
                    borderRadius: '20px',
                    fontSize: '0.8rem',
                    fontWeight: '600',
                    marginBottom: '1rem'
                  }}>
                    {post.category}
                  </span>

                  <h3 style={{ fontSize: 'clamp(1.2rem, 1.1rem + 0.5vw, 1.4rem)', marginBottom: '0.85rem', color: 'var(--color-text)' }}>{post.title}</h3>
                  <p style={{ flex: 1, marginBottom: '1.5rem', fontSize: '0.95rem' }}>{post.excerpt}</p>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', paddingTop: '1rem', borderTop: '1px solid var(--glass-border)', fontSize: '0.85rem', color: 'var(--color-text-light)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <User size={14} /> {post.author}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Calendar size={14} /> {post.date}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Blog;
