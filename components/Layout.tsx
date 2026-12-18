import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Menu, X, Instagram, Twitter, MapPin, Mail,
  LogIn, LayoutDashboard, LogOut, ChevronDown,
  Search, Users, Calendar, BookOpen,
  Newspaper, Cpu, ExternalLink, ArrowRight,
  Command, Home, Info, Phone
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Breadcrumbs } from './Breadcrumbs';

/* ─────────────────────────────────────────────────────────────
   NAV LINK DEFINITIONS
───────────────────────────────────────────────────────────── */
interface NavLink {
  name: string;
  path: string;
  icon: LucideIcon;
  desc: string;
  /** Hide from nav and search for signed-out visitors; the route is auth-gated. */
  authOnly?: boolean;
}

interface NavGroup {
  label: string;
  links: NavLink[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Chapter',
    links: [
      { name: 'Home',        path: '/',            icon: Home,      desc: 'The front page' },
      { name: 'About',       path: '/about',       icon: Info,      desc: 'Who we are' },
      { name: 'Officers',    path: '/officers',    icon: Users,     desc: 'Who runs the chapter' },
      { name: 'News',        path: '/news',        icon: Newspaper, desc: 'Announcements and deadlines' },
    ]
  },
  {
    label: 'Compete',
    links: [
      { name: 'Competitions',   path: '/competitions',   icon: Cpu,      desc: 'Every event you can enter' },
      { name: 'Teams',          path: '/teams',          icon: Users,    desc: 'Find or start a team' , authOnly: true },
      { name: 'Opportunities',  path: '/opportunities',  icon: BookOpen, desc: 'Scholarships and programs' , authOnly: true },
      { name: 'Events',         path: '/events',         icon: Calendar, desc: 'Meetings and dates' },
    ]
  },
  {
    label: 'Connect',
    links: [
      { name: 'Resources', path: '/resources', icon: BookOpen, desc: 'Study guides and links' },
      { name: 'Directory', path: '/directory', icon: Users,    desc: 'Find other members' },
      { name: 'Join',      path: '/join',      icon: Users,    desc: 'How to sign up' },
      { name: 'Contact',   path: '/contact',   icon: Phone,    desc: 'Send us a message' },
    ]
  },
];

const ALL_LINKS = NAV_GROUPS.flatMap(g => g.links);

/* ─────────────────────────────────────────────────────────────
   NAVBAR
───────────────────────────────────────────────────────────── */
export const Navbar: React.FC = () => {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeGroup, setActiveGroup] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const megaRef    = useRef<HTMLDivElement>(null);
  const searchRef  = useRef<HTMLInputElement>(null);
  const location   = useLocation();
  const navigate   = useNavigate();
  const { logout, isAuthenticated, user } = useAuth();
  const { announcements } = useData();

  // Unread announcement count, timestamp-based so mock/Firestore ID mismatches
  // never cause a permanent badge. Counts announcements dated after last clear.
  const unreadCount = (() => {
    if (!user || announcements.length === 0) return 0;
    try {
      const key = `lehs-cleared-${user.id}`;
      const raw = localStorage.getItem(key);
      if (raw === null) {
        localStorage.setItem(key, new Date().toISOString());
        return 0;
      }
      const clearedDate = raw.substring(0, 10); // YYYY-MM-DD
      return announcements.filter(a => a.date > clearedDate).length;
    } catch { return 0; }
  })();

  /* Scroll shadow */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Close menus on route change */
  useEffect(() => {
    setMobileOpen(false);
    setActiveGroup(null);
    setSearchOpen(false);
  }, [location]);

  /* Close mega-menu on outside click */
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node))
        setActiveGroup(null);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  /* Cmd+K shortcut */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(v => !v);
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setActiveGroup(null);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  /* Focus search input */
  useEffect(() => {
    if (searchOpen) setTimeout(() => searchRef.current?.focus(), 80);
  }, [searchOpen]);

  /* Lock body scroll when mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const visibleLinks = ALL_LINKS.filter(l => !l.authOnly || isAuthenticated);
  const filteredLinks = searchQuery
    ? visibleLinks.filter(l => l.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : visibleLinks;

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <nav
        aria-label="Main"
        className={`fixed top-0 left-0 right-0 z-50 bg-space-900 transition-shadow duration-300 ${scrolled ? 'shadow-nav' : ''}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* ── Logo ── */}
            <Link to="/" aria-label="LEHS TSA home" className="flex items-center gap-3 group shrink-0">
              <div className="brand-mark w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 group-hover:scale-105" style={{ backgroundColor: 'var(--accent)' }}>
                <span aria-hidden="true" className="font-heading font-bold leading-none tracking-tight" style={{ fontSize: 12 }}>TSA</span>
              </div>
              <div className="hidden sm:flex flex-col leading-none">
                <span className="font-heading font-semibold text-base text-ink">LEHS TSA</span>
                <span className="text-xs text-ink-muted mt-1 tracking-wider uppercase font-semibold">Little Elm, TX</span>
              </div>
            </Link>

            {/* ── Desktop mega-nav ── */}
            <div className="hidden lg:flex items-center gap-1 ml-8" ref={megaRef}>
              {NAV_GROUPS.map(group => (
                <div key={group.label} className="relative">
                  <button
                    onMouseEnter={() => setActiveGroup(group.label)}
                    onClick={() => setActiveGroup(v => v === group.label ? null : group.label)}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      activeGroup === group.label
                        ? 'bg-electric-100 text-electric-500'
                        : 'text-ink-dim hover:text-ink hover:bg-space-600/50'
                    }`}
                  >
                    {group.label}
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${activeGroup === group.label ? 'rotate-180' : ''}`}
                    />
                  </button>

                  <AnimatePresence>
                    {activeGroup === group.label && (
                      <motion.div
                        initial={{ y: -8, scale: 0.96 }}
                        animate={{ y: 0, scale: 1 }}
                        exit={{ y: -8, scale: 0.96 }}
                        transition={{ duration: 0.15, ease: 'easeOut' }}
                        onMouseLeave={() => setActiveGroup(null)}
                        className="absolute top-full left-0 mt-2 w-64 glass rounded-2xl shadow-modal py-2 overflow-hidden"
                      >
                        {group.links.filter(link => !link.authOnly || isAuthenticated).map(link => {
                          const Icon = link.icon;
                          return (
                            <Link
                              key={link.path}
                              to={link.path}
                              className={`flex items-center gap-3 px-4 py-3 group/item transition-all duration-150 ${
                                isActive(link.path)
                                  ? 'bg-electric-100 text-electric-500'
                                  : 'hover:bg-space-600/50 text-ink-dim hover:text-ink'
                              }`}
                            >
                              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-all ${
                                isActive(link.path)
                                  ? 'bg-electric-200 text-electric-500'
                                  : 'bg-space-600/60 text-ink-muted group-hover/item:bg-electric-100 group-hover/item:text-electric-500'
                              }`}>
                                <Icon size={15} />
                              </div>
                              <div>
                                <div className="text-sm font-medium">{link.name}</div>
                                <div className="text-xs text-ink-muted">{link.desc}</div>
                              </div>
                            </Link>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* ── Right actions ── */}
            <div className="hidden lg:flex items-center gap-2">
              {/* Search / Command Palette */}
              <button
                onClick={() => setSearchOpen(true)}
                aria-label="Search pages"
                className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-space-600/50 border border-space-500/50 text-ink-muted text-sm hover:border-electric-300 hover:text-ink transition-all duration-200"
              >
                <Search size={14} />
                <span className="hidden xl:block">Search...</span>
                <kbd className="hidden xl:flex items-center gap-1 text-xs bg-space-600 px-1.5 py-0.5 rounded-md">
                  <Command size={9} /> K
                </kbd>
              </button>

              {/* Auth: any signed-in account, including one awaiting approval,
                  gets Dashboard (which shows its status) and Sign out. */}
              {user ? (
                <div className="flex items-center gap-3 ml-1 pl-3 border-l border-space-500/50">
                  <Link
                    to="/dashboard"
                    className="relative flex items-center gap-2 px-4 py-2 rounded-lg bg-electric-500 hover:bg-electric-600 text-white text-sm font-medium transition-all duration-200"
                  >
                    <LayoutDashboard size={15} />
                    Dashboard
                    {unreadCount > 0 && (
                      <span aria-label={`${unreadCount} unread announcements`} className="absolute -top-1.5 -right-1.5 min-w-[20px] h-[20px] bg-gold-500 text-white text-xs font-bold rounded-full flex items-center justify-center px-1 shadow-md">
                        {unreadCount > 9 ? '9+' : unreadCount}
                      </span>
                    )}
                  </Link>
                  <button
                    onClick={() => { logout(); navigate('/'); }}
                    className="p-2.5 text-ink-muted hover:text-ink hover:bg-space-600/50 rounded-full transition-all"
                    title="Sign out"
                    aria-label="Sign out"
                  >
                    <LogOut size={17} />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2 ml-1 pl-3 border-l border-space-500/50">
                  <Link
                    to="/join"
                    className="btn-primary text-sm py-2 px-5"
                  >
                    Join TSA
                  </Link>
                  <Link
                    to="/login"
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-ink-dim hover:text-ink hover:bg-space-600/50 transition-all"
                  >
                    <LogIn size={15} />
                    Sign in
                  </Link>
                </div>
              )}
            </div>

            {/* ── Mobile controls ── */}
            <div className="flex items-center gap-1 lg:hidden">
              <button onClick={() => setSearchOpen(true)} aria-label="Search pages" className="p-2.5 rounded-full text-ink-dim hover:text-ink hover:bg-space-600/50">
                <Search size={20} />
              </button>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="p-2.5 rounded-full text-ink-dim hover:text-ink hover:bg-space-600/50"
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* ── Mobile full-screen drawer ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{}}
              animate={{}}
              exit={{}}
              className="fixed inset-0 bg-black/60 z-40 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 w-80 z-50 lg:hidden flex flex-col"
              style={{ background: 'var(--c-card)', boxShadow: 'var(--shadow-card-hover)' }}
            >
              {/* Mobile nav header */}
              <div className="flex items-center justify-between p-5 border-b border-space-500/50">
                <div className="flex items-center gap-3">
                  <div className="brand-mark w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'var(--accent)' }}>
                    <span aria-hidden="true" className="font-heading font-bold leading-none tracking-tight" style={{ fontSize: 11 }}>TSA</span>
                  </div>
                  <span className="font-heading font-semibold text-ink">LEHS TSA</span>
                </div>
                <button onClick={() => setMobileOpen(false)} aria-label="Close menu" className="p-2 rounded-full hover:bg-space-600/50 text-ink-muted">
                  <X size={20} />
                </button>
              </div>

              {/* Mobile nav links */}
              <div className="flex-1 overflow-y-auto p-4 space-y-6">
                {NAV_GROUPS.map(group => (
                  <div key={group.label}>
                    <div className="text-xs font-semibold uppercase tracking-widest text-ink-muted mb-2 px-2">
                      {group.label}
                    </div>
                    <div className="space-y-1">
                      {group.links.filter(link => !link.authOnly || isAuthenticated).map(link => {
                        const Icon = link.icon;
                        return (
                          <Link
                            key={link.path}
                            to={link.path}
                            onClick={() => setMobileOpen(false)}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
                              isActive(link.path)
                                ? 'bg-electric-100 text-electric-500'
                                : 'text-ink-dim hover:text-ink hover:bg-space-600/50'
                            }`}
                          >
                            <Icon size={16} />
                            <span className="text-sm font-medium">{link.name}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Mobile auth */}
              <div className="p-4 border-t border-space-500/50 space-y-2">
                {user ? (
                  <>
                    <Link to="/dashboard" onClick={() => setMobileOpen(false)}
                      className="relative btn-primary w-full justify-center text-sm py-2.5">
                      <LayoutDashboard size={16} /> Dashboard
                      {unreadCount > 0 && (
                        <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] bg-gold-500 text-white text-xs font-bold rounded-full flex items-center justify-center px-1 shadow-md">
                          {unreadCount > 9 ? '9+' : unreadCount}
                        </span>
                      )}
                    </Link>
                    <button onClick={() => { logout(); navigate('/'); setMobileOpen(false); }}
                      className="btn-secondary w-full justify-center text-sm py-2.5">
                      <LogOut size={16} /> Sign Out
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/join" onClick={() => setMobileOpen(false)}
                      className="btn-primary w-full justify-center text-sm py-2.5">
                      Join TSA
                    </Link>
                    <Link to="/login" onClick={() => setMobileOpen(false)}
                      className="btn-secondary w-full justify-center text-sm py-2.5">
                      <LogIn size={16} /> Sign In
                    </Link>
                  </>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── Command Palette / Search ── */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{}}
            animate={{}}
            exit={{}}
            className="fixed inset-0 z-[100] flex items-start justify-center pt-20 px-4 bg-black/60"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ y: -20, scale: 0.95 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: -20, scale: 0.95 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="w-full max-w-xl rounded-2xl overflow-hidden shadow-modal"
              style={{ background: 'var(--c-card)' }}
              role="dialog"
              aria-label="Search pages"
              onClick={e => e.stopPropagation()}
            >
              {/* Search input */}
              <div className="flex items-center gap-3 p-4 border-b border-space-500/50">
                <Search size={20} className="text-ink-muted flex-shrink-0" />
                <input
                  ref={searchRef}
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search pages..."
                  aria-label="Search pages"
                  className="flex-1 bg-space-800 text-ink placeholder-ink-muted text-base outline-none"
                />
                <kbd className="text-xs text-ink-muted bg-space-600 px-2 py-1 rounded-md">
                  ESC
                </kbd>
              </div>

              {/* Results */}
              <div className="max-h-96 overflow-y-auto p-2">
                {filteredLinks.length > 0 ? filteredLinks.map(link => {
                  const Icon = link.icon;
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-space-600/50 group transition-all"
                    >
                      <div className="w-8 h-8 rounded-lg bg-space-600/60 flex items-center justify-center text-ink-muted group-hover:bg-electric-100 group-hover:text-electric-500 transition-all">
                        <Icon size={16} />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-ink">{link.name}</div>
                        <div className="text-xs text-ink-muted">{link.desc}</div>
                      </div>
                      <ArrowRight size={14} className="ml-auto text-ink-ghost opacity-0 group-hover:opacity-100" />
                    </Link>
                  );
                }) : (
                  <div className="py-12 text-center text-ink-muted text-sm">
                    No pages match "{searchQuery}"
                  </div>
                )}
              </div>

              <div className="p-3 border-t border-space-500/50 flex items-center justify-between text-xs text-ink-muted">
                <span>Press Tab to move between results</span>
                <span>Esc to close</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacer so content doesn't start under fixed nav */}
      <div className="h-16" />
    </>
  );
};

/* ─────────────────────────────────────────────────────────────
   FOOTER
───────────────────────────────────────────────────────────── */
export const Footer: React.FC = () => {
  const { siteSettings } = useData();

  const footerLinks = {
    'Chapter': [
      { name: 'About',   path: '/about' },
      { name: 'Officers', path: '/officers' },
      { name: 'News',    path: '/news' },
    ],
    'Compete': [
      { name: 'Competitions', path: '/competitions' },
      { name: 'Events',       path: '/events' },
    ],
    'Resources': [
      { name: 'Study Guides', path: '/resources' },
      { name: 'Join TSA',     path: '/join' },
      { name: 'Contact',      path: '/contact' },
      { name: 'Texas TSA',    path: 'https://www.texastsa.org/', external: true },
      { name: 'National TSA', path: 'https://tsaweb.org/', external: true },
    ],
  };

  return (
    <footer className="footer-root relative z-[1] pt-16 pb-8 mt-auto" style={{ background: 'var(--c-surface)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-12">

          {/* Brand column (2 cols on lg) */}
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="brand-mark w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'var(--accent)' }}>
                <span aria-hidden="true" className="font-heading font-bold leading-none tracking-tight" style={{ fontSize: 12 }}>TSA</span>
              </div>
              <div>
                <div className="font-heading font-semibold text-ink text-base">LEHS TSA</div>
                <div className="text-xs tracking-wider uppercase mt-1 text-ink-muted font-semibold">Little Elm High School</div>
              </div>
            </div>
            <p className="text-ink-dim text-base leading-relaxed mb-6 max-w-xs">
              A student-run Technology Student Association chapter at Little Elm High School.
            </p>

            {/* Social */}
            <div className="flex gap-3">
              {siteSettings.instagramLink && (
                <a href={siteSettings.instagramLink} target="_blank" rel="noopener noreferrer" aria-label="Instagram (opens in a new tab)"
                  className="w-11 h-11 rounded-full bg-space-700 border border-space-500/50 flex items-center justify-center text-ink-muted hover:text-electric-500 hover:border-electric-300 transition-all duration-200">
                  <Instagram size={16} />
                </a>
              )}
              {siteSettings.twitterLink && (
                <a href={siteSettings.twitterLink} target="_blank" rel="noopener noreferrer" aria-label="Twitter (opens in a new tab)"
                  className="w-11 h-11 rounded-full bg-space-700 border border-space-500/50 flex items-center justify-center text-ink-muted hover:text-electric-500 hover:border-electric-300 transition-all duration-200">
                  <Twitter size={16} />
                </a>
              )}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-ink-muted mb-4" style={{ fontFamily: 'var(--font-body)' }}>{heading}</h3>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link.name}>
                    {'external' in link && link.external ? (
                      <a
                        href={link.path}
                        target="_blank" rel="noopener noreferrer"
                        className="text-sm text-ink-dim hover:text-ink flex items-center gap-1 group transition-colors"
                      >
                        {link.name}
                        <ExternalLink size={12} aria-hidden="true" />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    ) : (
                      <Link
                        to={link.path}
                        className="text-sm text-ink-dim hover:text-ink transition-colors"
                      >
                        {link.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact info */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-ink-muted mb-4" style={{ fontFamily: 'var(--font-body)' }}>Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-ink-dim">
                <MapPin size={14} className="text-electric-500 mt-0.5 flex-shrink-0" />
                <span>1600 Walker Lane<br />Little Elm, TX 75068</span>
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Mail size={14} className="text-electric-500 flex-shrink-0" />
                <a href="mailto:lehstsa@gmail.com" className="text-ink-dim hover:text-electric-500 transition-colors">
                  lehstsa@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="divider mb-8" />
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-ink-muted">
          <p>© 2026-2027 Little Elm High School TSA. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link to="/privacy-policy" className="hover:text-ink transition-colors">
              Privacy Policy
            </Link>
            <p>Built by the LEHS TSA webmaster team</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

/* ─────────────────────────────────────────────────────────────
   LAYOUT WRAPPER
───────────────────────────────────────────────────────────── */
export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col font-sans" style={{ backgroundColor: 'var(--c-bg)', color: 'var(--c-text)' }}>
      <Navbar />
      <Breadcrumbs />
      <main className="flex-grow w-full relative z-[1]">{children}</main>
      <Footer />
    </div>
  );
};
