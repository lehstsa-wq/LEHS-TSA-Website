import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useData } from '../context/DataContext';
import { LazyImage } from '../components/LazyImage';
import { SEO } from '../components/SEO';
import { MILESTONES as TIMELINE, CHAPTER_STATS } from '../data/milestones';
import { SectionHeader, StatCard, Reveal } from '../components/sections';
import { tint } from '../lib/color';
import { TOTAL_COMPETITIONS } from '../data/competitions';

/* ─────────────────────────────────────────────────────────────
   ABOUT PAGE
───────────────────────────────────────────────────────────── */
const About: React.FC = () => {
  const { officersList } = useData();
  const executive = officersList.filter(o => o.category === 'Executive').slice(0, 6);

  return (
    <div>
      <SEO
        title="About"
        description="Who we are, what we care about, and how Little Elm TSA got started."
      />

      {/* ── Hero ── */}
      <section className="relative py-6 overflow-hidden">

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ y: 30 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <SectionHeader
              as="h1"
              eyebrow="About us"
              title="About LEHS TSA"
              dek="We're a student-run club at Little Elm High School. We meet to build projects, get ready for competitions, and hang out with people who like the same things."
            />
          </motion.div>
        </div>

      </section>

      {/* ── What is TSA ── */}
      <section className="py-7 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ x: -30 }}
            whileInView={{ x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="section-label mb-2">What is TSA?</div>
            <h2 className="section-title mb-6">
              A national club for students who like to make things.
            </h2>
            <div className="space-y-5 text-ink-dim leading-relaxed text-base">
              <p>
                The Technology Student Association (TSA) has more than 300,000 middle and high school
                members in 48 states. It focuses on science, technology, engineering, and math, but you
                don't need to take a STEM class to join.
              </p>
              <p>
                Our chapter competes in {TOTAL_COMPETITIONS} events, from coding and engineering to
                video and design. If you like building things, there's probably an event for you.
              </p>
            </div>
            <Link to="/competitions" className="btn-primary mt-8 inline-flex">
              See the events
            </Link>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            {CHAPTER_STATS.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 80}>
                <StatCard {...stat} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mission & Values ── */}
      <section className="py-7 bg-space-950/60 border-y border-space-500/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="What we care about"
            title="How we run the chapter"
            className="mb-7"
          />

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Everyone is welcome',
                body: "You don't need experience or a STEM class. Plenty of our members joined just to try something new.",
                accent: 'var(--accent)',
              },
              {
                title: 'Learn by doing',
                body: 'We build real projects and learn as we go. Older members help newer ones get started.',
                accent: 'var(--cta)',
              },
              {
                title: 'Students lead',
                body: 'Officers are students, elected by members. If you want to help run things, there is room for you.',
                accent: 'var(--accent)',
              },
            ].map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ y: 30 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="card"
              >
                <h3 className="font-bold text-lg mb-3" style={{ color: v.accent }}>{v.title}</h3>
                <p className="text-ink-dim leading-relaxed">{v.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <SectionHeader
          eyebrow="Our story"
          title="How we got here"
          className="mb-7"
        />

        <div className="relative">
          {/* Center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-space-500 -translate-x-1/2 hidden md:block" />

          <div className="space-y-12">
            {TIMELINE.map((item, i) => (
              <motion.div
                key={i}
                initial={{ y: 30 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative flex gap-16 items-start ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                {/* Card */}
                <div className="flex-1 card group">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="font-mono text-sm font-bold px-3 py-1 rounded-full"
                      style={{ background: tint(item.accent, 13), color: item.accent }}>
                      {item.year}
                    </div>
                  </div>
                  <h3 className="font-bold text-lg text-ink mb-2">{item.title}</h3>
                  <p className="text-base text-ink-dim leading-relaxed">{item.body}</p>
                </div>

                {/* Center dot (desktop) */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-6 w-8 h-8 rounded-full border-2 z-10 items-center justify-center"
                  style={{ background: tint(item.accent, 13), borderColor: item.accent }}>
                  <div className="w-2 h-2 rounded-full" style={{ background: item.accent }} />
                </div>

                {/* Spacer for alternating layout */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Officer Team ── */}
      {executive.length > 0 && (
        <section className="py-7 bg-space-950/60 border-t border-space-500/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ y: 30 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-end justify-between mb-6"
            >
              <div>
                <div className="section-label mb-2">Officers</div>
                <h2 className="section-title">Who runs the chapter</h2>
              </div>
              <Link to="/officers"
                className="flex items-center gap-1.5 text-sm text-electric-500 hover:text-electric-400 transition-colors font-medium">
                Meet the whole team
              </Link>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {executive.map((officer, i) => (
                <motion.div
                  key={officer.id}
                  initial={{ y: 20 }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                  className="group text-center"
                >
                  <div className="w-20 h-20 rounded-2xl mx-auto mb-3 overflow-hidden border-2 border-space-500/60 group-hover:border-electric-300/60 transition-all duration-300">
                    {officer.imageUrl ? (
                      <LazyImage src={officer.imageUrl} alt={officer.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-space-700 flex items-center justify-center text-ink-muted text-xs font-bold">
                        {officer.name.charAt(0)}
                      </div>
                    )}
                  </div>
                  <div className="text-sm font-semibold text-ink group-hover:text-electric-400 transition-colors truncate">
                    {officer.name}
                  </div>
                  <div className="text-xs text-ink-muted mt-0.5">{officer.role}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ── */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ y: 30 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-xl mx-auto"
        >
          <h2 className="section-title mb-4">Want to join?</h2>
          <p className="text-ink-dim mb-6">Sign-ups take a few minutes, and you can start coming to meetings right away.</p>
          <Link to="/join" className="btn-primary text-base px-8 py-4">
            How to join
          </Link>
        </motion.div>
      </section>
    </div>
  );
};

export default About;
