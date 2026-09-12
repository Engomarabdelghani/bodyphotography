import { useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import {
  heroImages as staticHeroImages,
  GALLERIES as staticGalleries,
  getGalleryById as staticGetGalleryById,
} from '../data/galleries';

/**
 * These hooks read live data from Supabase so any change made in the
 * admin dashboard appears instantly for every visitor (no redeploy).
 *
 * If Supabase isn't configured yet, everything quietly falls back to the
 * original static data in src/data/galleries.js so the public site keeps working.
 */

// ---------- Hero images ----------
export function useHeroImages() {
  const [images, setImages] = useState(staticHeroImages);
  const [source, setSource] = useState('static');

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    const load = async () => {
      const { data, error } = await supabase
        .from('site')
        .select('images')
        .eq('id', 'hero')
        .maybeSingle();

      if (!error && data?.images?.length) {
        setImages(data.images);
        setSource('live');
      } else {
        setImages(staticHeroImages);
        setSource('static');
      }
    };

    load();
  }, []);

  return { images, source };
}

// ---------- All galleries ----------
export function useGalleries() {
  const [galleries, setGalleries] = useState(staticGalleries);
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [source, setSource] = useState('static');

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setLoading(false);
      return;
    }

    const load = async () => {
      const { data, error } = await supabase
        .from('galleries')
        .select('*')
        .order('order', { ascending: true });

      if (!error && data && data.length > 0) {
        setGalleries(data.map((item) => ({ ...item, media: item.media || [] })));
        setSource('live');
      } else {
        setGalleries(staticGalleries);
        setSource('static');
      }

      setLoading(false);
    };

    load();
  }, []);

  return { galleries, loading, source };
}

// ---------- Single gallery ----------
export function useGallery(id) {
  const [gallery, setGallery] = useState(() => staticGetGalleryById(id) || null);
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [source, setSource] = useState('static');

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    setLoading(true);

    const load = async () => {
      const { data, error } = await supabase.from('galleries').select('*').eq('id', id).maybeSingle();

      if (!error && data) {
        setGallery({ ...data, media: data.media || [] });
        setSource('live');
      } else {
        setGallery(staticGetGalleryById(id) || null);
        setSource('static');
      }

      setLoading(false);
    };

    load();
  }, [id]);

  return { gallery, loading, source };
}

// ---------- Featured (home page) ----------
export function useFeaturedGalleries(count = 6) {
  const { galleries } = useGalleries();
  return galleries.slice(0, count).map((g) => ({
    title: g.title,
    category: g.id,
    image: g.thumbnail,
    description: g.description,
  }));
}
