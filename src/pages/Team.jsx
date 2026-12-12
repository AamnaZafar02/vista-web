import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, BookOpen, Loader2 } from 'lucide-react';
import { supabase } from '../supabase/client';
import Card from '../components/UI/Card';

const Team = () => {
  const [teamMembers, setTeamMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fallbackTeam = [
    {
      id: 1,
      name: 'Prof. Dr. Muhammad Asif',
      role: 'Senior AI Researcher',
      bio: 'Senior AI Researcher specializing in Computer Vision and Intelligent Systems with extensive academic and industry experience.',
      image_url: '/prof-Asif.jpeg',
      linkedin: 'https://www.linkedin.com/in/dr-muhammad-asif/',
      scholar: 'https://scholar.google.com/citations?user=MC8l9BkAAAAJ&hl=en&authuser=1',
      email: 'muhammad.asif2@riphah.edu.pk'
    },
    {
      id: 2,
      name: 'Dr. Maaz Bin Ahmad',
      role: 'Cybersecurity Expert',
      bio: 'Expert in Cybersecurity and Machine Learning, focusing on secure AI systems and threat detection in decentralized environments.',
      image_url: 'https://ui-avatars.com/api/?name=Dr+Maaz&background=8E285D&color=fff&size=200',
      linkedin: '#', scholar: '#', email: 'maaz@vista.edu'
    }
  ];

  useEffect(() => {
    fetchTeam();

    const channel = supabase
      .channel('team_changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'team_members' }, () => {
        fetchTeam();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchTeam = async () => {
    try {
      const { data, error } = await supabase
        .from('team_members')
        .select('*')
        .order('display_order', { ascending: true });

      if (error) throw error;

      if (data && data.length > 0) {
        setTeamMembers(data);
      } else {
        setTeamMembers(fallbackTeam);
      }
    } catch (err) {
      console.error('Error fetching team:', err);
      setTeamMembers(fallbackTeam);
    } finally {
      setLoading(false);
    }
  };

  const leadership = teamMembers.slice(0, 2);
  const otherMembers = teamMembers.slice(2);

  return (
    <div>
      <section className="section container" style={{ paddingBottom: '2rem' }}>
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}>
          <h1 className="page-hero-title">
            The Minds Behind <span className="text-gradient">VISTA</span>
          </h1>
          <p className="page-hero-subtitle">
            The passionate minds driving innovation, research excellence, and impactful real-world technological solutions.
          </p>
        </motion.div>
      </section>

      <section className="container section" style={{ paddingTop: '1.5rem' }}>
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '5rem' }}>
            <Loader2 size={48} className="spin" color="var(--color-primary)" />
          </div>
        ) : (
          <>
            {/* Leadership Row */}
            <div className="team-grid-leadership">
              {leadership.map((member, index) => (
                <motion.div
                  key={member.id}
                  className="team-card-shell"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: index * 0.08 }}
                >
                  <Card className="team-leadership-card" hoverEffect={true}>
                    <div className="team-avatar-wrap">
                      <img
                        src={member.image_url || member.image}
                        alt={member.name}
                        className="team-avatar-img"
                      />
                    </div>

                    <h3 style={{ fontSize: 'clamp(1.22rem, 1.1rem + 0.5vw, 1.48rem)', marginBottom: '0.25rem', color: 'var(--color-text)' }}>
                      {member.name}
                    </h3>
                    <p style={{ color: 'var(--color-primary)', fontWeight: '600', marginBottom: '1rem', fontSize: '0.92rem' }}>
                      {member.role}
                    </p>

                    <p style={{ fontSize: '0.95rem', flex: 1, marginBottom: '1.5rem', color: 'var(--color-text-light)', lineHeight: '1.68' }}>
                      {member.bio}
                    </p>

                    <div style={{ display: 'flex', justifyContent: 'center', gap: '0.85rem', paddingTop: '0.5rem' }}>
                      {(member.linkedin) && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${member.name} LinkedIn`}
                          className="team-social-link team-social-linkedin"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                        </a>
                      )}
                      {(member.scholar) && (
                        <a
                          href={member.scholar}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${member.name} Google Scholar`}
                          className="team-social-link team-social-scholar"
                        >
                          <BookOpen size={18} />
                        </a>
                      )}
                      {(member.email) && (
                        <a
                          href={`mailto:${member.email}`}
                          aria-label={`Email ${member.name}`}
                          className="team-social-link team-social-email"
                        >
                          <Mail size={18} />
                        </a>
                      )}
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Further Team Members Row */}
            {otherMembers.length > 0 && (
              <>
                <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 'some' }} transition={{ duration: 0.5 }}>
                  <h2 className="section-heading-responsive" style={{ textAlign: 'center', marginBottom: '2rem' }}>Further Team Members</h2>
                </motion.div>

                <div className="team-grid-members">
                  {otherMembers.map((member, index) => (
                    <motion.div
                      key={member.id}
                      className="team-card-shell"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: (index % 6) * 0.06 }}
                    >
                      <Card className="team-member-card" hoverEffect={true}>
                        <img
                          src={member.image_url || member.image}
                          alt={member.name}
                          className="team-member-avatar"
                        />
                        <div className="team-member-info">
                          <h3 style={{ fontSize: '1.1rem', marginBottom: '0.2rem', color: 'var(--color-text)' }}>{member.name}</h3>
                          <p style={{ color: 'var(--color-primary)', fontWeight: '600', marginBottom: '0.45rem', fontSize: '0.82rem' }}>{member.role}</p>
                          <p style={{ fontSize: '0.86rem', marginBottom: '0', color: 'var(--color-text-light)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{member.bio}</p>
                        </div>

                        <div className="team-member-socials">
                          {member.linkedin && (
                            <a
                              href={member.linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${member.name} LinkedIn`}
                              className="team-social-link team-social-linkedin"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                            </a>
                          )}
                          {member.scholar && (
                            <a
                              href={member.scholar}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${member.name} Google Scholar`}
                              className="team-social-link team-social-scholar"
                            >
                              <BookOpen size={16} />
                            </a>
                          )}
                          {member.email && (
                            <a
                              href={`mailto:${member.email}`}
                              aria-label={`Email ${member.name}`}
                              className="team-social-link team-social-email"
                            >
                              <Mail size={16} />
                            </a>
                          )}
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </section>
    </div>
  );
};

export default Team;
