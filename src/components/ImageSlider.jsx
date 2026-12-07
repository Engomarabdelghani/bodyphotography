import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const DURATION = 6500;

/** Cinematic full-screen hero: crossfading frames with slow zoom, title bottom-left, progress bars bottom-right. */
const ImageSlider = ({ images }) => {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setI((p) => (p + 1) % images.length), DURATION);
    return () => clearTimeout(t);
  }, [i, images.length]);
  const cur = images[i];

  return (
    <section className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-black">
      <AnimatePresence initial={false}>
        <motion.img key={i} src={cur.src} alt={cur.alt}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.4 }}
          style={{ animation: `kenburns ${DURATION + 1500}ms ease-out forwards` }}
          className="absolute inset-0 w-full h-full object-cover" />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-[#05080f] via-[#05080f]/25 to-[#05080f]/50" />

      <div className="relative z-10 h-full container-custom flex flex-col justify-end pb-14 md:pb-20">
        <p className="max-w-md text-white/70 mb-6 text-sm md:text-base">
          Photographer & videographer based in Benha, Egypt. Weddings, football, events and products.
        </p>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div className="overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.h1 key={i} initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '-100%' }}
                transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}>
                {cur.title}
              </motion.h1>
            </AnimatePresence>
          </div>
          <div className="flex flex-col gap-5 md:items-end">
            <div className="flex gap-2" role="tablist" aria-label="Hero slides">
              {images.map((_, n) => (
                <button key={n} onClick={() => setI(n)} aria-label={`Slide ${n + 1}`}
                  className="h-6 w-10 grid items-center group">
                  <span className="relative block h-px w-full bg-white/25 overflow-hidden">
                    {n === i && <span key={i} className="absolute inset-0 bg-[var(--cyan)] origin-left" style={{ animation: `progress ${DURATION}ms linear forwards` }} />}
                    {n < i && <span className="absolute inset-0 bg-white/70" />}
                  </span>
                </button>
              ))}
            </div>
            <Link to="/portfolio" className="btn-gradient">View portfolio</Link>
          </div>
        </div>
      </div>
    </section>
  );
};
export default ImageSlider;
