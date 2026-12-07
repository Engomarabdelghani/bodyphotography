import { useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

export const HOME_DEFAULTS = {
  heroText: 'Photographer & videographer based in Benha, Egypt. Weddings, football, events and products.',
  introTitle: 'Let us tell your story through stunning visuals.',
  introText: 'Professional photography and videography for weddings, events, products and the football pitch.',
  stats: [
    { n: '10+', l: 'Years of experience' }, { n: '500+', l: 'Projects completed' },
    { n: '1000+', l: 'Happy clients' }, { n: '20+', l: 'Awards won' },
  ],
  ctaTitle: 'Ready to create something amazing?',
  ctaText: 'Let’s collaborate and bring your vision to life with photography and videography.',
};

/** Live homepage text from Supabase (site row "home"); falls back to defaults if missing. */
export function useHomeContent() {
  const [content, setContent] = useState(HOME_DEFAULTS);
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;
    supabase.from('site').select('data').eq('id', 'home').maybeSingle().then(({ data, error }) => {
      if (!error && data?.data) setContent({ ...HOME_DEFAULTS, ...data.data });
    });
  }, []);
  return content;
}
