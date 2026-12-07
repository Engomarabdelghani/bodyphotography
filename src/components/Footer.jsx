import React from 'react';
import { Link } from 'react-router-dom';
import { FiFacebook, FiInstagram, FiMail } from 'react-icons/fi';
import { SiTiktok } from 'react-icons/si';

const nav = [['Home', '/'], ['Portfolio', '/portfolio'], ['Services', '/services'], ['About', '/about'], ['Contact', '/contact']];
const social = [
  { icon: FiInstagram, url: 'https://www.instagram.com/bodyphotography_?igsh=M2FqN3VkbGRuazc3', label: 'Instagram' },
  { icon: FiFacebook, url: 'https://www.facebook.com/share/1DiiNpS8by/?mibextid=wwXIfr', label: 'Facebook' },
  { icon: SiTiktok, url: 'https://www.tiktok.com/@body.media?_r=1&_t=ZS-93QJcriqGt2', label: 'TikTok' },
  { icon: FiMail, url: 'mailto:bodysameh877@gmail.com', label: 'Email' },
];

const Footer = () => (
  <footer className="border-t hairline bg-[var(--navy)]">
    <div className="container-custom pt-20 pb-10">
      <Link to="/contact" className="block font-display text-[clamp(3rem,10vw,9rem)] leading-none hover:text-[var(--bronze)] transition-colors">
        Let’s work together
      </Link>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mt-16">
        <div>
          <p className="font-display text-2xl mb-3">Body Photography</p>
          <p className="text-white/50 text-sm max-w-xs">Capturing moments and telling stories through the lens, from Benha, Egypt.</p>
        </div>
        <div>
          <p className="text-white/40 text-sm mb-3">Pages</p>
          <ul className="space-y-2">{nav.map(([n, p]) => <li key={p}><Link to={p} className="text-white/75 hover:text-[var(--cyan)] transition-colors">{n}</Link></li>)}</ul>
        </div>
        <div>
          <p className="text-white/40 text-sm mb-3">Contact</p>
          <a href="mailto:bodysameh877@gmail.com" className="block text-white/75 hover:text-[var(--cyan)] transition-colors">bodysameh877@gmail.com</a>
          <a href="tel:+201211680094" className="block text-white/75 hover:text-[var(--cyan)] transition-colors mt-2">+20 1211680094</a>
        </div>
        <div>
          <p className="text-white/40 text-sm mb-3">Follow</p>
          <div className="flex gap-3">
            {social.map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                className="w-11 h-11 rounded-full border border-white/15 grid place-items-center text-white/70 hover:border-[var(--cyan)] hover:text-[var(--cyan)] transition-colors">
                <s.icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="flex flex-col md:flex-row justify-between gap-3 text-white/40 text-sm mt-16 pt-6 border-t hairline">
        <p>© {new Date().getFullYear()} BODY Photography. Designed by{' '}
          <a href="https://omarabdelghani-portfolio.netlify.app/" target="_blank" rel="noopener noreferrer" className="text-[var(--bronze)] hover:text-white">Omar Abdelghani</a>
        </p>
        <Link to="/admin/login" className="hover:text-white">Admin</Link>
      </div>
    </div>
  </footer>
);
export default Footer;
