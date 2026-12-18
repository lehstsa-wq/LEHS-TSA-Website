import React, { useState } from 'react';
import { Search, X, BookOpen, Code, PenTool, Users, ExternalLink, Lock, Pin, Download } from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { SEO } from '../components/SEO';
import { SectionHeader } from '../components/sections';
import { tint } from '../lib/color';
import { linkProps } from '../lib/uploadedFiles';
import { useToast } from '../context/ToastContext';

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  competition: BookOpen,
  coding:      Code,
  design:      PenTool,
  leadership:  Users,
  general:     BookOpen,
};

const CATEGORY_COLORS: Record<string, string> = {
  competition: 'var(--cta)',
  coding:      'var(--accent)',
  design:      'var(--cta)',
  leadership:  'var(--accent)',
  general:     'var(--accent)',
};

const QUICK_LINKS = [
  { name: 'TSA National',              url: 'https://tsaweb.org/',                                              desc: 'The official TSA site: rulebooks, forms, and event info' },
  { name: 'Texas TSA',                 url: 'https://www.texastsa.org/',                                       desc: 'Texas TSA: schedules, results, and registration' },
  { name: 'TSA Competition Rules',     url: 'https://tsaweb.org/competitions-programs/tsa-competitions',       desc: 'Every event\'s official guidelines for 2026-2027' },
  { name: 'Khan Academy (STEM)',        url: 'https://www.khanacademy.org/',                                    desc: 'Free math and science practice' },
  { name: 'Code.org',                  url: 'https://code.org/',                                               desc: 'Free coding lessons' },
  { name: 'Figma (free for students)', url: 'https://www.figma.com/education/',                                desc: 'A free design tool, handy for the design events' },
    { name: 'AutoCAD (free for edu)',    url: 'https://www.autodesk.com/education/edu-software/overview',        desc: 'Free CAD software for the architecture and engineering events' },
];

const Resources: React.FC = () => {
  const { showToast } = useToast();
  const { resources } = useData();
  const { isAuthenticated } = useAuth();
  const [search, setSearch]   = useState('');
  const [category, setCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(resources.map(r => r.category)))];

  const pinned   = resources.filter(r => r.pinned && (isAuthenticated || r.accessLevel === 'member'));
  const showPinnedRow = pinned.length > 0 && category === 'All' && !search;
  const filtered = resources.filter(r => {
    const matchSearch = !search || r.title.toLowerCase().includes(search.toLowerCase()) || r.description.toLowerCase().includes(search.toLowerCase());
    const matchCat    = category === 'All' || r.category === category;
    const matchAccess = isAuthenticated || r.accessLevel === 'member';
    return matchSearch && matchCat && matchAccess && !(showPinnedRow && r.pinned);
  });
  const totalVisible = filtered.length + (showPinnedRow ? pinned.length : 0);

  return (
    <div>
      <SEO title="Resources" description="Study guides, rulebooks, and useful links for Little Elm TSA members." />

      {/* Hero */}
      <section className="relative py-6 overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ y: 30 }} animate={{ y: 0 }} transition={{ duration: 0.6 }}>
            <SectionHeader
              as="h1"
              eyebrow="Resources"
              title="Study guides and links"
              dek="Rulebooks, study guides, and free tools to help you get ready for your event."
            />
          </motion.div>
        </div>
      </section>

      {/* Quick links */}
      <section className="py-6 bg-space-950/60 border-y border-space-500/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-label mb-2">Useful links</div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {QUICK_LINKS.map((link, i) => (
              <motion.a key={i} initial={{ y: 15 }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: i * 0.05 }}
                href={link.url} target="_blank" rel="noopener noreferrer"
                className="card flex items-start gap-3 group hover:border-electric-300/40 transition-all">
                <ExternalLink size={15} className="text-electric-500 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-ink text-sm group-hover:text-electric-400 transition-colors">{link.name}</div>
                  <div className="text-xs text-ink-muted mt-0.5 leading-relaxed">{link.desc}</div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Chapter resources */}
      <section className="py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
          <div>
            <div className="section-label mb-2">From our officers</div>
            <h2 className="section-title">Chapter study guides</h2>
          </div>

          {/* Search + filter */}
          <div className="flex gap-3 flex-wrap items-center">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
              <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search resources…"
                className="bg-space-700/50 border border-space-500/60 rounded-xl pl-9 pr-8 py-2.5 text-sm text-ink placeholder-ink-muted focus:border-electric-500 focus:outline-none focus:ring-1 focus:ring-electric-500/30 transition-all w-52" />
              {search && <button onClick={() => setSearch('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink"><X size={13} /></button>}
            </div>
            <div className="flex gap-1.5 flex-wrap">
              {categories.map(c => (
                <button key={c} onClick={() => setCategory(c)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${category === c ? 'bg-electric-500 text-white' : 'bg-space-700/50 text-ink-muted hover:text-ink border border-space-500/50'}`}>
                  {c.charAt(0).toUpperCase() + c.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {!isAuthenticated && (
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-gold-100 border border-gold-300/30 mb-6">
            <Lock size={16} className="text-gold-500 flex-shrink-0" />
            <p className="text-sm text-ink-dim">
              <a href="#/login" className="text-electric-600 underline hover:text-electric-400 transition-colors font-semibold">Sign in</a> to see the guides that are just for members.
            </p>
          </div>
        )}

        {/* Pinned resources */}
        {showPinnedRow && (
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-4">
              <Pin size={13} className="text-gold-400" />
              <span className="text-xs font-bold text-gold-400 uppercase tracking-wider">Pinned</span>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {pinned.map((r, i) => {
                const CatIcon = CATEGORY_ICONS[r.category] || BookOpen;
                const color   = CATEGORY_COLORS[r.category] || 'var(--accent)';
                return (
                  <motion.div key={r.id} initial={{ y: 15 }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: i * 0.06 }}
                    className="card group border-gold-500/30 hover:border-gold-500/60 relative overflow-hidden">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: tint(color, 13), color }}>
                        <CatIcon size={20} />
                      </div>
                      <span className="badge badge-gold text-xs mr-6">{r.type}</span>
                    </div>
                    <h3 className="font-semibold text-ink mb-2 group-hover:text-electric-400 transition-colors pr-4">{r.title}</h3>
                    {r.description && <p className="text-sm text-ink-dim mb-4 line-clamp-2">{r.description}</p>}
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-ink-muted">{r.dateAdded}</span>
                      <a {...linkProps(r.url, msg => showToast(msg, 'error'))}
                        className="flex items-center gap-1.5 text-xs text-electric-500 hover:text-electric-400 font-semibold transition-colors">
                        {r.type === 'PDF' ? <><Download size={13} /> Download</> : <><ExternalLink size={13} /> Open</>}
                      </a>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

        {/* Main grid */}
        {filtered.length === 0 && totalVisible === 0 ? (
          <div className="text-center py-7 text-ink-muted">
            <BookOpen size={40} className="mx-auto mb-4 opacity-30" />
            <p>Nothing found{search ? ` for "${search}"` : ''}.</p>
            {resources.length === 0 && <p className="text-sm mt-2">Officers add guides here during the season.</p>}
          </div>
        ) : filtered.length > 0 ? (
          <>
            {showPinnedRow && (
              <div className="section-label mb-2">Everything else</div>
            )}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((r, i) => {
                const CatIcon  = CATEGORY_ICONS[r.category] || BookOpen;
                const color    = CATEGORY_COLORS[r.category] || 'var(--accent)';
                const isLocked = r.accessLevel === 'officer' && !isAuthenticated;
                return (
                  <motion.div key={r.id} initial={{ y: 15 }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: (i % 6) * 0.06 }}
                    className={`card group ${isLocked ? 'opacity-50 cursor-not-allowed' : ''}`}>
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: tint(color, 13), color }}>
                        <CatIcon size={20} />
                      </div>
                      <div className="flex items-center gap-1.5">
                        {isLocked && <Lock size={13} className="text-gold-500" />}
                        <span className="badge badge-blue text-xs">{r.type}</span>
                      </div>
                    </div>
                    <h3 className="font-semibold text-ink mb-2 group-hover:text-electric-400 transition-colors">{r.title}</h3>
                    {r.description && <p className="text-sm text-ink-dim mb-4 line-clamp-2">{r.description}</p>}
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-ink-muted">{r.dateAdded}</span>
                      {!isLocked && (
                        <a {...linkProps(r.url, msg => showToast(msg, 'error'))}
                          className="flex items-center gap-1.5 text-xs text-electric-500 hover:text-electric-400 font-semibold transition-colors">
                          {r.type === 'PDF' ? <><Download size={13} /> Download</> : <><ExternalLink size={13} /> Open</>}
                        </a>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </>
        ) : null}
      </section>
    </div>
  );
};

export default Resources;
