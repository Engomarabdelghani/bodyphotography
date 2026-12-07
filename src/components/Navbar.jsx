import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';

const LOGO = 'https://res.cloudinary.com/djxxsn3dh/image/upload/w_120,q_auto,f_auto/3237c5a67774aeffe87629c6b325dca0_fyag8v.png';
const items = [
  { name: 'Home', path: '/' }, { name: 'Portfolio', path: '/portfolio' },
  { name: 'About', path: '/about' }, { name: 'Services', path: '/services' }, { name: 'Contact', path: '/contact' },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; }, [open]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 pt-4 pointer-events-none">
      <nav className={`pointer-events-auto mx-auto flex items-center justify-between gap-4 rounded-full pl-3 pr-3 py-2 transition-all duration-500 ${scrolled ? 'max-w-4xl bg-[#0a0e17]/70 backdrop-blur-xl border border-white/10' : 'max-w-[88rem] border border-transparent'}`}>
        <Link to="/" className="flex items-center gap-3" aria-label="BODY Photography home">
          <img src={LOGO} alt="" className="w-11 h-11 object-contain rounded-full" />
          <span className="hidden sm:block font-display text-2xl leading-none">Body <span className="text-[var(--bronze)] italic">Photography</span></span>
        </Link>
        <div className="hidden lg:flex items-center gap-1">
          {items.map((i) => (
            <NavLink key={i.path} to={i.path} end={i.path === '/'}
              className={({ isActive }) => `px-4 py-2 rounded-full text-sm transition-colors ${isActive ? 'text-white bg-white/10' : 'text-white/55 hover:text-white'}`}>
              {i.name}
            </NavLink>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Link to="/contact" className="btn-gradient hidden sm:inline-flex !py-2.5">Book a shoot</Link>
          <button onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}
            className="lg:hidden w-11 h-11 rounded-full border border-white/15 grid place-items-center">
            {open ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="pointer-events-auto fixed inset-0 -z-10 bg-[#05080f]/97 backdrop-blur-2xl flex flex-col justify-center px-8">
            {items.map((i, n) => (
              <motion.div key={i.path} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.08 * n, duration: 0.5 }}>
                <Link to={i.path} className="block font-display text-6xl py-2 hover:text-[var(--bronze)] transition-colors">{i.name}</Link>
              </motion.div>
            ))}
            <Link to="/contact" className="btn-gradient mt-10 self-start">Book a shoot</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
export default Navbar;
