import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ExternalLink, FileCheck, CreditCard, MessageSquare, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useData } from '../context/DataContext';
import { SEO } from '../components/SEO';
import { SectionHeader } from '../components/sections';
import { tint } from '../lib/color';
import { TOTAL_COMPETITIONS } from '../data/competitions';

const BENEFITS = [
  { title: 'Compete in what you love', body: `There are ${TOTAL_COMPETITIONS} events, covering coding, engineering, design, video, and more.` },
  { title: 'Travel to conferences',    body: 'Compete at regionals and state, and if you place, at nationals.' },
  { title: 'Lead the chapter',         body: 'Run for an officer role or lead a team. New members are welcome to step up.' },
  { title: 'Build things for real',    body: 'Make actual apps, models, and designs, and come out with work you can show colleges.' },
];

const FAQS = [
  { q: 'When can I join?', a: 'Sign-ups open at the start of each school year, usually in September. You can still join later, but some competition deadlines may have passed.' },
  { q: 'How much does it cost?', a: "Dues cover your national membership and chapter costs. The amount changes each year, so ask an officer or contact us for this year's total." },
  { q: 'Do I need experience?', a: 'No. Most members start with none. You learn by doing, and officers help you pick events that fit you.' },
  { q: "I'm not in a STEM class. Can I still join?", a: 'Yes. TSA is open to every student at Little Elm High School.' },
  { q: 'How many events can I enter?', a: "Usually up to three per conference. We'll help you choose." },
  { q: "What if I don't want to compete?", a: 'That works too. You can come to workshops, build nights, and volunteer events, or help run the chapter.' },
];

const FaqItem: React.FC<{ q: string; a: string }> = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className={`border rounded-2xl overflow-hidden transition-colors duration-300 ${open ? 'border-electric-300' : 'border-space-500/60'}`}>
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-space-600/50 transition-colors"
      >
        <span className="font-semibold text-ink pr-4">{q}</span>
        <ChevronDown size={18} aria-hidden="true" className={`flex-shrink-0 transition-transform ${open ? 'rotate-180 text-electric-500' : 'text-ink-muted'}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: 0.25 }}
          >
            <p className="px-5 pb-5 pt-1 text-ink-dim leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Join: React.FC = () => {
  const { siteSettings } = useData();

  // The four sign-up steps, in order. Each links to the form or site it needs.
  const steps = [
    { title: 'Join our Remind class',      body: 'This is how we send meeting reminders and competition updates.',                                  url: siteSettings.remindLink,      icon: MessageSquare, action: 'Open Remind' },
    { title: 'Fill out the application',   body: 'The official TSA form. It takes about 5 minutes, so have your student ID ready.',                   url: siteSettings.jotformLink,     icon: FileCheck,     action: 'Open the application' },
    { title: 'Pay your dues',              body: 'Dues cover your national membership and conference fees. You pay through the district portal.', url: siteSettings.successFundLink, icon: CreditCard,    action: 'Pay dues' },
    { title: 'Turn in district paperwork', body: 'This permission form lets you travel to off-campus competitions.',                                 url: siteSettings.districtAppLink, icon: FileCheck,     action: 'Open the form' },
  ];

  return (
    <div>
      <SEO title="Join" description="How to join Little Elm High School TSA: what you get and the four steps to sign up." />

      {/* ── Intro ── */}
      <section className="py-6 px-4 sm:px-6 lg:px-8 text-center">
        <SectionHeader
          as="h1"
          eyebrow="Membership"
          title="Join Little Elm TSA"
          dek="Anyone at Little Elm High School can join. Here's what you get, and the four steps to sign up."
        />
      </section>

      {/* ── What you get ── */}
      <section className="pb-10 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="grid sm:grid-cols-2 gap-5">
          {BENEFITS.map((b, i) => (
            <motion.div key={b.title} initial={{ y: 20 }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
              className="card">
              <CheckCircle2 size={18} className="text-electric-500 mb-4" aria-hidden="true" />
              <h2 className="font-bold text-lg text-ink mb-2">{b.title}</h2>
              <p className="text-ink-dim leading-relaxed">{b.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── How to join: one list, each step with its own link ── */}
      <section className="py-10 bg-space-950/60 border-y border-space-500/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="How to join"
            title="Four steps, in order"
            dek="Finish all four and you're a member. Each link opens in a new tab."
            className="mb-8"
          />

          <ol className="space-y-4">
            {steps.map((step, i) => {
              const Icon = step.icon;
              const ready = !step.url.includes('INSERT') && step.url !== '#';
              return (
                <motion.li key={step.title} initial={{ y: 16 }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="card flex flex-col sm:flex-row sm:items-center gap-5">
                  <div className="w-12 h-12 rounded-2xl flex-shrink-0 flex items-center justify-center" style={{ background: tint('var(--accent)', 12), color: 'var(--accent)' }}>
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-ink mb-1">
                      <span className="text-ink-muted mr-2">{i + 1}.</span>{step.title}
                    </h3>
                    <p className="text-ink-dim leading-relaxed">{step.body}</p>
                  </div>
                  {ready ? (
                    <a href={step.url} target="_blank" rel="noopener noreferrer" className="btn-secondary text-sm py-2 px-5 flex-shrink-0">
                      {step.action} <ExternalLink size={14} aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  ) : (
                    <span className="text-sm text-ink-muted flex-shrink-0">Link coming soon</span>
                  )}
                </motion.li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <SectionHeader eyebrow="FAQ" title="Common questions" className="mb-8" />
          <div className="space-y-3">
            {FAQS.map(faq => <FaqItem key={faq.q} q={faq.q} a={faq.a} />)}
          </div>
          <p className="text-ink-muted text-center mt-8">
            Still have a question?{' '}
            <Link to="/contact" className="text-electric-500 underline hover:text-electric-600">Send us a message</Link>
            {' '}or ask an officer at the next meeting.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Join;
