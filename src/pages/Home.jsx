import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import ImageSlider from '../components/ImageSlider';
import { useHeroImages, useFeaturedGalleries } from '../hooks/useLiveGalleries';

const stats = [
  { n: '10+', l: 'Years of experience' }, { n: '500+', l: 'Projects completed' },
  { n: '1000+', l: 'Happy clients' }, { n: '20+', l: 'Awards won' },
];
const strengths = [
  { t: 'Professional quality', d: '4K Ultra HD with premium editing and colour grading.' },
  { t: 'Fast delivery', d: 'Quick turnaround without compromising quality.' },
  { t: 'Creative vision', d: 'A unique artistic perspective on every frame.' },
  { t: 'Experience', d: 'Over a decade across sports, weddings, events and commercial work.' },
];
const spans = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7', 'lg:col-span-6', 'lg:col-span-6'];
const reveal = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-80px' }, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } };

const Home = () => {
  const { images } = useHeroImages();
  const work = useFeaturedGalleries(6);

  return (
    <div className="w-full">
      <ImageSlider images={images} />

      {/* Intro + stats */}
      <section className="container-custom section-padding grid lg:grid-cols-12 gap-14">
        <motion.h2 {...reveal} className="lg:col-span-7">
          Let us tell your story through <span className="gradient-text">stunning visuals.</span>
        </motion.h2>
        <motion.p {...reveal} className="lg:col-span-4 lg:col-start-9 text-white/60 text-lg self-end">
          Professional photography and videography for weddings, events, products and the football pitch.
        </motion.p>
        <dl className="lg:col-span-12 grid grid-cols-2 md:grid-cols-4 border-t hairline">
          {stats.map((s) => (
            <div key={s.l} className="py-8 pr-4 border-b md:border-b-0 hairline">
              <dt className="font-display text-5xl md:text-6xl">{s.n}</dt>
              <dd className="text-white/50 text-sm mt-1">{s.l}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Selected work */}
      <section className="container-custom pb-24 md:pb-36">
        <div className="flex items-end justify-between mb-10 md:mb-14">
          <h2>Selected work</h2>
          <Link to="/portfolio" className="btn-secondary hidden sm:inline-flex">All collections</Link>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">
          {work.map((g, n) => (
            <motion.div key={g.category} {...reveal} className={spans[n] || 'lg:col-span-6'}>
              <Link to={`/gallery/${g.category}`} className="group block relative overflow-hidden aspect-[4/3] bg-[var(--panel)]">
                <img src={g.image} alt={g.title} loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <h3 className="text-3xl md:text-4xl">{g.title}</h3>
                  <p className="text-white/65 text-sm mt-1 line-clamp-1">{g.description}</p>
                  <span className="block h-px bg-[var(--cyan)] mt-4 w-0 group-hover:w-full transition-all duration-700" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
        <Link to="/portfolio" className="btn-secondary mt-10 sm:hidden">All collections</Link>
      </section>

      {/* Why us */}
      <section className="container-custom pb-24 md:pb-36 grid lg:grid-cols-12 gap-10">
        <h2 className="lg:col-span-5">Why work with Body</h2>
        <div className="lg:col-span-7 border-t hairline">
          {strengths.map((s) => (
            <motion.div key={s.t} {...reveal} className="grid sm:grid-cols-5 gap-2 sm:gap-6 py-7 border-b hairline">
              <h3 className="sm:col-span-2 text-2xl md:text-3xl">{s.t}</h3>
              <p className="sm:col-span-3 text-white/55 self-center">{s.d}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden border-t hairline">
        <div className="container-custom py-28 md:py-44 text-center">
          <motion.h2 {...reveal} className="max-w-4xl mx-auto !text-[clamp(2.8rem,7vw,6rem)]">
            Ready to create something <span className="gradient-text">amazing?</span>
          </motion.h2>
          <p className="text-white/55 text-lg mt-6 mb-10 max-w-xl mx-auto">
            Let’s collaborate and bring your vision to life with photography and videography.
          </p>
          <Link to="/contact" className="btn-gradient !px-10 !py-4 text-base">Book your session</Link>
        </div>
      </section>
    </div>
  );
};
export default Home;
