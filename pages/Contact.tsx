import React, { useState } from 'react';
import { Mail, MapPin, Instagram, Twitter, Send, ExternalLink, AlertCircle, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useData } from '../context/DataContext';
import { SEO } from '../components/SEO';
import { SectionHeader } from '../components/sections';

const Contact: React.FC = () => {
  const { siteSettings, addProblemReport } = useData();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus('loading');
    try {
      await addProblemReport({
        reporterName:  form.name,
        reporterEmail: form.email,
        category:      (form.subject || 'General Inquiry') as 'Website Bug' | 'Account Issue' | 'Competition Issue' | 'General Inquiry' | 'Other',
        description:   form.message,
        priority:      'Low',
      });
      setStatus('done');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <div>
      <SEO title="Contact" description="Questions about Little Elm TSA? Send us a message and an officer will reply." />

      {/* Hero */}
      <section className="relative py-6 overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ y: 30 }} animate={{ y: 0 }} transition={{ duration: 0.6 }}>
            <SectionHeader
              as="h1"
              eyebrow="Contact"
              title="Get in touch"
              dek="Have a question about joining, events, or competitions? Send us a message and an officer will get back to you."
            />
          </motion.div>
        </div>
      </section>

      {/* Main content */}
      <section className="py-7 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8">

          {/* Left: info */}
          <div>
            <h2 className="section-title mb-6">Where to find us</h2>
            <div className="space-y-6">

              <div className="card flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-electric-100 text-electric-500 flex items-center justify-center flex-shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <div className="font-semibold text-ink mb-1">Address</div>
                  <div className="text-sm text-ink-dim">
                    Little Elm High School<br />
                    1600 Walker Lane<br />
                    Little Elm, TX 75068
                  </div>
                  <a
                    href="https://www.google.com/maps/dir/?api=1&destination=Little+Elm+High+School%2C+1600+Walker+Lane%2C+Little+Elm%2C+TX+75068"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-3 text-sm font-medium text-electric-500 hover:text-electric-400 transition-colors"
                  >
                    Get directions <ExternalLink size={13} />
                  </a>
                </div>
              </div>

              <div className="card flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-electric-100 text-electric-500 flex items-center justify-center flex-shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="font-semibold text-ink mb-1">Email</div>
                  <a href="mailto:lehstsa@gmail.com" className="text-sm text-electric-500 hover:text-electric-400 transition-colors">
                    lehstsa@gmail.com
                  </a>
                </div>
              </div>

              <div className="card">
                <div className="font-semibold text-ink mb-4">Follow us</div>
                <div className="flex gap-3">
                  {siteSettings.instagramLink && (
                    <a href={siteSettings.instagramLink} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-space-500/60 text-ink-dim hover:text-ink hover:border-electric-300/50 transition-all text-sm font-medium">
                      <Instagram size={16} /> Instagram
                    </a>
                  )}
                  {siteSettings.twitterLink && (
                    <a href={siteSettings.twitterLink} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-space-500/60 text-ink-dim hover:text-ink hover:border-electric-300/50 transition-all text-sm font-medium">
                      <Twitter size={16} /> Twitter
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div>
            <h2 className="section-title mb-3">Send a message</h2>
            <p className="text-sm text-ink-dim mb-6">
              An officer will reply within two school days, not counting weekends and breaks.
            </p>

            {status === 'done' ? (
              <motion.div initial={{ y: 20 }} animate={{ y: 0 }}
                className="card text-center py-6">
                <CheckCircle2 size={48} className="text-electric-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-ink mb-2">Thanks, your message is on its way</h3>
                <p className="text-ink-dim text-sm">An officer will reply within two school days.</p>
                <button onClick={() => setStatus('idle')} className="btn-secondary mt-6 text-sm">Send another message</button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-ink-muted font-semibold uppercase tracking-wide block mb-1.5">Name *</label>
                    <input type="text" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                      placeholder="First and last name" required
                      className="w-full bg-space-700/50 border border-space-500/60 rounded-xl px-4 py-3 text-sm text-ink placeholder-ink-muted focus:border-electric-500 focus:outline-none focus:ring-1 focus:ring-electric-500/30 transition-all" />
                  </div>
                  <div>
                    <label className="text-xs text-ink-muted font-semibold uppercase tracking-wide block mb-1.5">Email *</label>
                    <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                      placeholder="your@email.com" required
                      className="w-full bg-space-700/50 border border-space-500/60 rounded-xl px-4 py-3 text-sm text-ink placeholder-ink-muted focus:border-electric-500 focus:outline-none focus:ring-1 focus:ring-electric-500/30 transition-all" />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-ink-muted font-semibold uppercase tracking-wide block mb-1.5">Subject</label>
                  <select value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                    className="w-full bg-space-700/50 border border-space-500/60 rounded-xl px-4 py-3 text-sm text-ink focus:border-electric-500 focus:outline-none focus:ring-1 focus:ring-electric-500/30 transition-all">
                    <option value="">Choose a topic</option>
                    <option value="Membership">Joining the chapter</option>
                    <option value="Competitions">Competitions</option>
                    <option value="Events">Events and meetings</option>
                    <option value="General Inquiry">Something else</option>
                    <option value="Website Bug">A problem with the website</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-ink-muted font-semibold uppercase tracking-wide block mb-1.5">Message *</label>
                  <textarea
                    value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    placeholder="What would you like to ask?" required rows={6}
                    className="w-full bg-space-700/50 border border-space-500/60 rounded-xl px-4 py-3 text-sm text-ink placeholder-ink-muted focus:border-electric-500 focus:outline-none focus:ring-1 focus:ring-electric-500/30 transition-all resize-none"
                  />
                </div>

                {status === 'error' && (
                  <div className="flex items-center gap-2 text-gold-400 text-sm">
                    <AlertCircle size={16} /> Something went wrong. Please try again.
                  </div>
                )}

                <button type="submit" disabled={status === 'loading'} className="btn-primary w-full justify-center py-3.5 disabled:opacity-60">
                  {status === 'loading' ? (
                    <span className="flex items-center gap-2"><span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" /> Sending...</span>
                  ) : (
                    <><Send size={16} aria-hidden="true" /> Send message</>
                  )}
                </button>

              </form>
            )}
          </div>
        </div>
      </section>

      {/* Find us */}
      <section style={{ paddingBottom: 'var(--section-py)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title mb-6 text-center">On the map</h2>
          <div
            className="overflow-hidden"
            style={{ borderRadius: 'var(--card-radius)', border: '1px solid var(--c-border-muted)' }}
          >
            <iframe
              title="Map showing Little Elm High School"
              src="https://www.google.com/maps?q=Little+Elm+High+School,+1600+Walker+Lane,+Little+Elm,+TX+75068&output=embed"
              width="100%"
              height="360"
              style={{ border: 0, display: 'block' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
