import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, ChevronRight,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useData } from '../context/DataContext';
import { SEO } from '../components/SEO';
import { CHAPTER_STATS } from '../data/milestones';
import { TOTAL_COMPETITIONS } from '../data/competitions';
import {
  SectionHeader, Reveal, StatCard,
  StageScene, TabRail, StoryTrack, AnnouncementPill, VideoEmbed,
} from '../components/sections';
import type { Stage, TabItem } from '../components/sections';
import { EVENT_CATEGORY_BADGE } from '../lib/labels';


/* ─────────────────────────────────────────────────────────────
   MARQUEE
───────────────────────────────────────────────────────────── */
const COMPETITIONS = [
  'Webmaster', 'Software Development', 'Coding', 'Architectural Design',
  'Dragster Design', 'Promotional Design', 'Video Game Design',
  'Technology Problem Solving', 'Forensic Technology', 'System Control Technology',
  'Engineering Design', 'Fashion Design', 'Graphic Design',
];

/* ─────────────────────────────────────────────────────────────
   HOW IT WORKS: stages for the scroll scene
───────────────────────────────────────────────────────────── */
const HOW_IT_WORKS: Stage[] = [
  {
    num: '01',
    title: 'Apply',
    body: 'Fill out the membership form and pay your dues. The form takes about 5 minutes.',
    accent: 'var(--accent)',
    image: '/assets/photos/step-apply.jpg',
    imageAlt: 'Illuminated TSA marquee letters at a chapter event',
  },
  {
    num: '02',
    title: 'Pick your events',
    body: 'Choose up to three events that match what you like to do. Officers will help you decide.',
    accent: 'var(--alert)',
    image: '/assets/photos/step-pick.jpg',
    imageAlt: 'A member choosing and preparing a glider for competition',
  },
  {
    num: '03',
    title: 'Compete',
    body: 'Prepare with your team, then compete at regionals, state, and maybe nationals.',
    accent: 'var(--accent)',
    image: '/assets/photos/step-win.jpg',
    imageAlt: 'Chapter members holding a competition trophy',
  },
];

/* ─────────────────────────────────────────────────────────────
   WHAT WE DO: tab rail
───────────────────────────────────────────────────────────── */
const WHAT_WE_DO: TabItem[] = [
  {
    label: 'Compete',
    image: '/assets/photos/compete.jpg',
    imageAlt: 'Four chapter members in TSA blazers posing together at a conference',
    accent: 'var(--accent)',
    description: `${TOTAL_COMPETITIONS} events, from software development to architectural design.`,
    href: '/competitions',
  },
  {
    label: 'Lead',
    image: '/assets/photos/lead.jpg',
    imageAlt: 'A member reacting on stage as Photographic Technology finalists are announced',
    accent: 'var(--alert)',
    description: 'Run for an officer role, plan events, and learn to lead a team.',
    href: '/officers',
  },
  {
    label: 'Meet people',
    image: '/assets/photos/connect.jpg',
    imageAlt: 'A member holding a collector pin map at the national conference',
    accent: 'var(--cta)',
    description: 'Make friends here at school and meet students from across the country at conferences.',
    href: '/events',
  },
  {
    label: 'Build',
    image: '/assets/photos/build.jpg',
    imageAlt: 'Members setting up their competition builds at the event tables',
    accent: 'var(--accent)',
    description: 'Work on real projects at build nights, from code to models to robots.',
    href: '/competitions',
  },
  {
    label: 'Design',
    image: '/assets/photos/design.jpg',
    imageAlt: 'Two members examining an architectural scale model',
    accent: 'var(--accent)',
    description: 'Graphic design, game design, fashion, architecture: there is room for every kind of creative.',
    href: '/competitions',
  },
  {
    label: 'Prepare',
    image: '/assets/photos/study.jpg',
    imageAlt: 'Members preparing a balsa glider together before an event',
    accent: 'var(--accent)',
    description: 'Use our study guides and past results so you know what to expect on competition day.',
    href: '/resources',
  },
];

const Home: React.FC = () => {
  const { announcements, eventsList, nextEvent } = useData();
  const latestNews = announcements.slice(0, 3);
  const upcomingEvents = eventsList
    .filter(e => e.status === 'Upcoming')
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 4);

  // The wrapper below uses overflow-x-clip, not -hidden. Setting one overflow
  // axis to `hidden` forces the computed overflow-y to `auto`, which made this
  // wrapper a scroll container holding ~6px of scrollable overflow. The first
  // wheel gesture was spent scrolling those few pixels before chaining to the
  // page, so scrolling appeared to need two gestures to start. `clip` clips
  // identically without creating a scroll container.
  return (
    <div className="overflow-x-clip">
      <SEO
        title="Home"
        description="Little Elm High School's Technology Student Association chapter: STEM competitions, projects, and friends."
      />

      {/* ═══════════════════════════════════════════════════
          HERO
      ═══════════════════════════════════════════════════ */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        {/* Chapter photo backdrop; the copy sits on a solid panel above it */}
        <img
          src="/assets/photos/hero-chapter.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full text-center">
          <div className="hero-panel px-6 py-6 sm:px-10 sm:py-7">
          {/* Announcement */}
          {nextEvent && (
            <motion.div
              initial={{ y: 10 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6"
            >
              <AnnouncementPill
                label="Next Event"
                text={`${nextEvent.title} · ${new Date(nextEvent.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}`}
                href="/events"
                cta="See schedule"
              />
            </motion.div>
          )}

          {/* Headline */}
          <motion.h1
            initial={{ y: 24 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="hero-title mb-6 text-balance"
          >
            Where{' '}
            <span style={{ color: 'var(--accent)' }}>Technology</span>
            <br />
            Meets{' '}
            <span style={{ color: 'var(--cta)' }}>Ambition.</span>
          </motion.h1>

          <motion.p
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="section-dek mx-auto mb-7"
          >
            We're Little Elm High School's TSA chapter. We build things, compete in STEM
            events, and have a good time doing it. Everyone is welcome.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.45, delay: 0.19 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <Link to="/join" className="btn-primary text-base px-7 py-3.5 group">
              Join the Chapter
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/competitions" className="btn-secondary text-base px-7 py-3.5 group">
              View Competitions
            </Link>
          </motion.div>

          </div>
        </div>

      </section>

      {/* ═══════════════════════════════════════════════════
          COMPETITION MARQUEE
      ═══════════════════════════════════════════════════ */}
      <section
        className="border-y"
        style={{
          borderColor: 'var(--c-border-muted)',
          background: 'var(--c-surface)',
          paddingTop: 'var(--section-py)',
          paddingBottom: 'var(--section-py)',
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-eyebrow justify-center w-full mb-5">
            <span aria-hidden="true" className="section-eyebrow__flank">◆</span>
            A few of our events
            <span aria-hidden="true" className="section-eyebrow__flank">◆</span>
          </h2>
          <ul className="flex flex-wrap justify-center gap-2.5">
            {COMPETITIONS.map(name => (
              <li
                key={name}
                className="text-sm font-medium px-4 py-2 rounded-full"
                style={{
                  background: 'var(--c-card)',
                  border: '1px solid var(--c-border-muted)',
                  color: 'var(--c-text)',
                }}
              >
                {name}
              </li>
            ))}
          </ul>
          <p className="text-center mt-6">
            <Link to="/competitions" className="inline-flex items-center gap-1.5 text-sm font-medium text-electric-500 hover:text-electric-400 transition-colors">
              See all {TOTAL_COMPETITIONS} competitions <ArrowRight size={14} />
            </Link>
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          CHAPTER VIDEO
      ═══════════════════════════════════════════════════ */}
      <section
        className="px-4 sm:px-6 lg:px-8"
        style={{ paddingTop: 'var(--section-py)', paddingBottom: 'var(--section-py)' }}
      >
        <div className="max-w-3xl mx-auto">
          <SectionHeader
            eyebrow="Watch"
            title="What is TSA?"
            className="mb-6"
          />
          <Reveal>
            <VideoEmbed
              src="https://player.vimeo.com/video/986072709?h=49a2c22ff7"
              title="TSA Overview, from the Technology Student Association"
            />
          </Reveal>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          FEATURES BENTO GRID
      ═══════════════════════════════════════════════════ */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="What we do"
          title="What you can do here"
          className="mb-7"
        />

        <TabRail items={WHAT_WE_DO} />
      </section>

      {/* ═══════════════════════════════════════════════════
          STATS SECTION
      ═══════════════════════════════════════════════════ */}
      <section className="py-7 overflow-hidden relative bg-space-950/60 border-y border-space-500/20">

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {CHAPTER_STATS.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 80}>
                <StatCard {...stat} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          NEWS + EVENTS PREVIEW
      ═══════════════════════════════════════════════════ */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="space-y-10">

          {/* Latest News */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="section-label mb-2">News</div>
                <h2 className="section-title">Latest news</h2>
              </div>
              <Link to="/news"
                className="flex items-center gap-1.5 text-sm text-electric-500 hover:text-electric-400 transition-colors font-medium">
                View all <ChevronRight size={16} />
              </Link>
            </div>

            <StoryTrack label="Latest news">
              {latestNews.length > 0 ? latestNews.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ x: -20 }}
                  whileInView={{ x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="group relative card h-full overflow-hidden"
                >
                  <div className="highlight-bar opacity-0 group-hover:opacity-100" />
                  <div className="flex items-start gap-3">
                    <div className="flex-1 min-w-0 pl-2">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="badge badge-blue text-xs">{item.type}</span>
                        <span className="text-xs text-ink-muted">{item.date}</span>
                      </div>
                      <h3 className="font-semibold text-ink mb-1.5 group-hover:text-electric-400 transition-colors line-clamp-1">
                        {item.title}
                      </h3>
                      <p className="text-sm text-ink-dim line-clamp-2">{item.content}</p>
                    </div>
                    <ChevronRight size={16} className="text-ink-ghost flex-shrink-0 mt-1 group-hover:text-electric-500 transition-colors" />
                  </div>
                </motion.div>
              )) : (
                <div className="card text-center py-6 text-ink-muted text-sm">
                  No news yet. Check back soon.
                </div>
              )}
            </StoryTrack>
          </div>

          {/* Upcoming Events */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="section-label mb-2">Schedule</div>
                <h2 className="section-title">Coming up</h2>
              </div>
              <Link to="/events"
                className="flex items-center gap-1.5 text-sm text-electric-500 hover:text-electric-400 transition-colors font-medium">
                Full calendar <ChevronRight size={16} />
              </Link>
            </div>

            <div className="space-y-3">
              {upcomingEvents.length > 0 ? upcomingEvents.map((event, i) => {
                const d = new Date(event.date);
                const mon = d.toLocaleString('default', { month: 'short' }).toUpperCase();
                const day = d.getDate();
                return (
                  <motion.div
                    key={event.id}
                    initial={{ x: 20 }}
                    whileInView={{ x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className="group card flex items-center gap-4 overflow-hidden relative"
                  >
                    {/* Date block */}
                    <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-space-700/80 border border-space-500/60 flex flex-col items-center justify-center text-center">
                      <div className="text-xs font-bold text-gold-500 uppercase tracking-wide">{mon}</div>
                      <div className="text-xl font-bold text-ink leading-none">{day}</div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-ink mb-1 truncate group-hover:text-gold-400 transition-colors">
                        {event.title}
                      </h3>
                      <div className="flex items-center gap-2 text-xs text-ink-muted">
                        <span>{event.time}</span>
                        {event.location && <span className="truncate">{event.location}</span>}
                      </div>
                    </div>

                    <span className={`badge ${EVENT_CATEGORY_BADGE[event.category] || 'badge-blue'} flex-shrink-0`}>
                      {event.category}
                    </span>
                  </motion.div>
                );
              }) : (
                <div className="card text-center py-6 text-ink-muted text-sm">
                  Nothing scheduled yet. Check back soon.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <StageScene
        className="bg-space-950/60 border-y border-space-500/30"
        eyebrow="Membership"
        title="How to get started"
        stages={HOW_IT_WORKS}
      />

      {/* ═══════════════════════════════════════════════════
          FINAL CTA
      ═══════════════════════════════════════════════════ */}
      <section className="py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ y: 30 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="cta-gradient-box flex flex-col lg:flex-row justify-between items-center gap-8 rounded-3xl px-10 py-8"
        >
          <div>
            <h3 className="text-3xl sm:text-4xl font-semibold text-ink mb-2 tracking-tight">
              Want to join us?
            </h3>
            <p className="text-ink-dim text-base">
              Sign-ups for the 2026-2027 school year are open.
            </p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <Link to="/join" className="btn-primary text-base px-7 py-3.5 group">
              Join the Chapter
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/about" className="btn-secondary text-base px-7 py-3.5">
              About us
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
