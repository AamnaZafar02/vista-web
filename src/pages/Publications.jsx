import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Download, Filter, Loader2 } from 'lucide-react';
import { supabase } from '../supabase/client';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';

const Publications = () => {
  const [allPapers, setAllPapers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterYear, setFilterYear] = useState('All');
  const [filterCategory, setFilterCategory] = useState('All');

  // Hardcoded fallback data (first 5 for brevity, but you can add more)
  const fallbackPapers = [
    {
      id: 1,
      title: 'Design of an Efficient and Provable Secure Key Exchange Protocol for HTTP Cookie, Computers, Materials and Continua.',
      authors: 'Waseem Akram, Khalid Mahmood, Hafiz Burhan ul Haq, Muhammad Asif, Shehzad Ashraf Chaudhry, Taeshik Shon',
      abstract: 'Published in Materials and Continua.',
      year: 2024,
      category: 'Research'
    },
    {
      id: 2,
      title: 'Towards classification and comprehensive analysis of AI-based COVID-19 diagnostic techniques: A survey, Artificial Intelligence in Medicine.',
      authors: 'Amna Kosa, Muhammad Asif, Maaz Bin Ahmad, Waseem Akram, Khalid Mahmood, Saru Kumari',
      abstract: 'Published in Artificial Intelligence in Medicine.',
      year: 2024,
      category: 'Research'
    }
  ];

  useEffect(() => {
    fetchPublications();

    const channel = supabase
      .channel('publication_changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'publications' }, () => {
        fetchPublications();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchPublications = async () => {
    try {
      const { data, error } = await supabase
        .from('publications')
        .select('*')
        .order('year', { ascending: false });
      
      if (error) throw error;
      
      if (data && data.length > 0) {
        setAllPapers(data);
      } else {
        setAllPapers(fallbackPapers);
      }
    } catch (err) {
      console.error('Error fetching publications:', err);
      setAllPapers(fallbackPapers);
    } finally {
      setLoading(false);
    }
  };

  const uniqueYears = [...new Set(allPapers.filter(p => p.year).map(p => p.year))].sort((a, b) => b - a);

  const filteredPapers = allPapers.filter(paper => {
    const matchesYear = filterYear === 'All' || paper.year?.toString() === filterYear;
    // If "All" is selected, show all. If a specific category is selected, match it exactly.
    const matchesCat = filterCategory === 'All' || paper.category === filterCategory;
    return matchesYear && matchesCat;
  });

  return (
    <div>
      <section className="section container" style={{ paddingBottom: '2rem' }}>
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <h1 className="page-hero-title">
            Research <span className="text-gradient">Publications</span>
          </h1>
          <p className="page-hero-subtitle">
            Academic contributions shaping the future of AI and Security.
          </p>
        </motion.div>
      </section>

      <section className="container" style={{ paddingBottom: '2rem' }}>
        <div className="glass" style={{ padding: 'clamp(1rem, 2.5vw, 1.5rem)', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center' }}>
          <div className="filter-select-wrap">
            <Filter size={20} color="var(--color-text-light)" style={{ flexShrink: 0 }} />
            <select
              className="vista-select"
              value={filterYear}
              onChange={(e) => setFilterYear(e.target.value)}
              aria-label="Filter by year"
              style={{ minWidth: '140px', cursor: 'pointer', appearance: 'auto' }}
            >
              <option value="All" style={{ backgroundColor: 'var(--color-bg)', color: 'var(--color-text)' }}>All Years</option>
              {uniqueYears.map(year => (
                <option key={year} value={year} style={{ backgroundColor: 'var(--color-bg)', color: 'var(--color-text)' }}>{year}</option>
              ))}
            </select>
          </div>

          <div className="filter-select-wrap">
            <select
              className="vista-select"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              aria-label="Filter by category"
              style={{ minWidth: '200px', cursor: 'pointer', appearance: 'auto' }}
            >
              <option value="All" style={{ backgroundColor: 'var(--color-bg)', color: 'var(--color-text)' }}>All Categories</option>
              <option value="Cyber Security" style={{ backgroundColor: 'var(--color-bg)', color: 'var(--color-text)' }}>Cyber Security</option>
              <option value="Computer Vision" style={{ backgroundColor: 'var(--color-bg)', color: 'var(--color-text)' }}>Computer Vision</option>
              <option value="Machine Learning & AI" style={{ backgroundColor: 'var(--color-bg)', color: 'var(--color-text)' }}>Machine Learning & AI</option>
              <option value="Blockchain" style={{ backgroundColor: 'var(--color-bg)', color: 'var(--color-text)' }}>Blockchain</option>
              <option value="Healthcare AI" style={{ backgroundColor: 'var(--color-bg)', color: 'var(--color-text)' }}>Healthcare AI</option>
              <option value="Network Security" style={{ backgroundColor: 'var(--color-bg)', color: 'var(--color-text)' }}>Network Security</option>
            </select>
          </div>
        </div>
      </section>

      <section className="container section" style={{ paddingTop: '1rem' }}>
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '5rem' }}>
            <Loader2 size={48} className="spin" color="var(--color-primary)" />
          </div>
        ) : filteredPapers.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem' }}>
            <p style={{ fontSize: '1.2rem', color: 'var(--color-text-light)' }}>No publications found matching your criteria.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <AnimatePresence>
              {filteredPapers.map((paper, index) => (
                <motion.div
                  key={paper.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: (index % 5) * 0.08 }}
                >
                  <Card style={{ padding: 'clamp(1.25rem, 3vw, 2rem)', borderTop: '3px solid var(--color-primary)' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', flex: 1, minWidth: 0 }}>
                          <div style={{ padding: '0.75rem', backgroundColor: 'rgba(0, 0, 128, 0.09)', borderRadius: '50%', flexShrink: 0 }}>
                            <FileText size={22} color="var(--color-primary)" />
                          </div>
                          <h2 style={{ fontSize: 'clamp(1.05rem, 1rem + 0.4vw, 1.25rem)', margin: 0, color: 'var(--color-primary)', lineHeight: 1.4, minWidth: 0 }}>{paper.title}</h2>
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
                          <span style={{ padding: '0.3rem 0.85rem', backgroundColor: 'rgba(0,0,128,0.08)', color: 'var(--color-primary)', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '600' }}>{paper.year}</span>
                        </div>
                      </div>

                      <div>
                        <p style={{ fontWeight: '600', color: 'var(--color-text)', marginBottom: '0.5rem' }}>{paper.authors}</p>
                        <p style={{ fontStyle: 'italic', fontSize: '0.92rem', color: 'var(--color-text-light)', marginBottom: 0 }}>{paper.abstract}</p>
                      </div>

                      {paper.pdf_url && (
                        <div style={{ marginTop: '0.5rem' }}>
                          <Button
                            variant="outline"
                            style={{ padding: '0.5rem 1.15rem', fontSize: '0.9rem' }}
                            onClick={() => window.open(paper.pdf_url, '_blank')}
                          >
                            <Download size={16} /> View PDF
                          </Button>
                        </div>
                      )}
                    </div>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </section>
    </div>
  );
};

export default Publications;
