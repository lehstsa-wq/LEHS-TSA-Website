import React, { useState } from 'react';
import { Users, GraduationCap, Mail, Instagram } from 'lucide-react';
import { motion } from 'motion/react';
import { useData } from '../context/DataContext';
import { LazyImage } from '../components/LazyImage';
import { SEO } from '../components/SEO';
import { SectionHeader, SegmentedToggle } from '../components/sections';

const CATEGORY_COLORS: Record<string, string> = {
  Executive: 'badge-gold',
  Committee: 'badge-blue',
  Advisor:   'badge-purple',
};

const Officers: React.FC = () => {
  const { officersList } = useData();
  const [filter, setFilter] = useState<'All' | 'Executive' | 'Committee' | 'Advisor'>('All');

  const categories = ['All', 'Executive', 'Committee', 'Advisor'] as const;
  const filtered = filter === 'All' ? officersList : officersList.filter(o => o.category === filter);

  return (
    <div>
      <SEO title="Officers" description="The students and advisors who run Little Elm TSA." />

      {/* Hero */}
      <section className="relative py-6 overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ y: 30 }} animate={{ y: 0 }} transition={{ duration: 0.6 }}>
            <SectionHeader
              as="h1"
              eyebrow="Leadership"
              title="Meet the team"
              dek="These are the students who run our meetings, plan competitions, and help new members find their way, along with the teachers who advise us."
            />
          </motion.div>
        </div>
      </section>

      {/* All officers with filter */}
      <section className="py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Filter */}
        <div className="flex items-center gap-2 mb-7 flex-wrap">
          <SegmentedToggle
            options={categories}
            value={filter}
            onChange={v => setFilter(v as typeof filter)}
          />
          <span className="text-xs text-ink-muted ml-auto">{filtered.length} {filtered.length === 1 ? 'person' : 'people'}</span>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-7 text-ink-muted">
            <Users size={40} className="mx-auto mb-4" aria-hidden="true" />
            <p>No one here yet.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((officer, i) => (
              <motion.div key={officer.id} initial={{ y: 20 }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: (i % 6) * 0.08 }}
                className="card group overflow-hidden">
                {/* Color accent bar */}
                <div className="h-1 -mx-6 -mt-6 mb-6" style={{ background: officer.category === 'Executive' ? 'var(--cta)' : officer.category === 'Advisor' ? 'var(--alert)' : 'var(--accent)' }} />

                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-space-500/60 group-hover:border-electric-300/50 transition-all flex-shrink-0">
                    {officer.imageUrl ? (
                      <LazyImage src={officer.imageUrl} alt={officer.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-space-700 flex items-center justify-center text-ink-muted text-xs font-bold">
                        {officer.name.charAt(0)}
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-ink truncate group-hover:text-electric-400 transition-colors">{officer.name}</h3>
                    <div className="text-sm text-ink-muted mt-0.5">{officer.role}</div>
                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                      <span className={`badge ${CATEGORY_COLORS[officer.category] || 'badge-blue'}`}>{officer.category}</span>
                      {officer.grade && (
                        <span className="flex items-center gap-1 text-xs text-ink-muted">
                          <GraduationCap size={11} /> {officer.grade}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {officer.bio && (
                  <p className="text-base text-ink-dim leading-relaxed mt-4 line-clamp-3">{officer.bio}</p>
                )}

                {/* Social links */}
                {(officer.email || officer.instagram) && (
                  <div className="flex gap-2 mt-4 pt-4 border-t border-space-500/40">
                    {officer.email && (
                      <a href={`mailto:${officer.email}`} aria-label={`Email ${officer.name}`} className="p-2 rounded-lg bg-space-700/40 text-ink-muted hover:text-electric-500 hover:bg-electric-100 transition-all">
                        <Mail size={14} />
                      </a>
                    )}
                    {officer.instagram && (
                      <a href={officer.instagram} target="_blank" rel="noopener noreferrer" aria-label={`${officer.name} on Instagram (opens in a new tab)`} className="p-2 rounded-lg bg-space-700/40 text-ink-muted hover:text-electric-500 hover:bg-electric-100 transition-all">
                        <Instagram size={14} />
                      </a>
                    )}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Officers;
