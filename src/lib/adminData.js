import { supabase, isSupabaseConfigured } from '../lib/supabase';
import {
  heroImages as staticHeroImages,
  GALLERIES as staticGalleries,
} from '../data/galleries';

const slugify = (text) =>
  text
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '') || `gallery-${Date.now()}`;

const ensureSupabase = () => {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase غير مضبوط في ملف .env');
  }
  return supabase;
};

// ---------- Hero images ----------
export async function saveHeroImages(images) {
  const client = ensureSupabase();
  const { error } = await client.from('site').upsert({ id: 'hero', images });
  if (error) throw error;
}

// ---------- Galleries: create / update / delete ----------
export async function createGallery({ title, description, category, color, thumbnail, order }) {
  const client = ensureSupabase();
  const id = slugify(title);
  const { error } = await client.from('galleries').insert([
    {
      id,
      title,
      description: description || '',
      category: category || title,
      color: color || 'from-primary to-accent',
      thumbnail: thumbnail || '',
      order: order ?? Date.now(),
      media: [],
      created_at: new Date().toISOString(),
    },
  ]);

  if (error) throw error;
  return id;
}

export async function updateGalleryMeta(id, fields) {
  const client = ensureSupabase();
  const { error } = await client.from('galleries').update(fields).eq('id', id);
  if (error) throw error;
}

export async function deleteGallery(id) {
  const client = ensureSupabase();
  const { error } = await client.from('galleries').delete().eq('id', id);
  if (error) throw error;
}

// ---------- Media inside a gallery ----------
export async function setGalleryMedia(id, media) {
  const client = ensureSupabase();
  const { error } = await client.from('galleries').update({ media }).eq('id', id);
  if (error) throw error;
}

export function addMediaItem(existingMedia, item) {
  return [...existingMedia, item];
}

export function removeMediaItem(existingMedia, index) {
  return existingMedia.filter((_, i) => i !== index);
}

export function moveMediaItem(existingMedia, index, direction) {
  const next = [...existingMedia];
  const target = index + direction;
  if (target < 0 || target >= next.length) return next;
  [next[index], next[target]] = [next[target], next[index]];
  return next;
}

// ---------- One-time import of the existing hardcoded data ----------
export async function importStaticDataIntoFirestore() {
  const client = ensureSupabase();

  const { error: heroError } = await client.from('site').upsert({ id: 'hero', images: staticHeroImages });
  if (heroError) throw heroError;

  let order = 0;
  for (const g of staticGalleries) {
    const row = {
      id: g.id,
      title: g.title,
      description: g.description,
      category: g.category,
      color: g.color,
      thumbnail: g.thumbnail,
      order: order++,
      media: g.media,
      created_at: new Date().toISOString(),
    };

    const { error } = await client.from('galleries').upsert(row, { onConflict: 'id' });
    if (error) throw error;
  }
}

export async function hasAnyLiveGalleries() {
  const client = ensureSupabase();
  const { data, error } = await client.from('galleries').select('id', { count: 'exact', head: true });
  if (error) throw error;
  return (data?.length ?? 0) > 0;
}

// ---------- Editable homepage text ----------
export async function saveHomeContent(data) {
  const client = ensureSupabase();
  const { error } = await client.from('site').upsert({ id: 'home', data });
  if (error) throw error;
}

// ---------- Safe appends (used by multi-file upload) ----------
// Reads the latest list from the database each time and runs one at a time,
// so uploading many files never overwrites earlier ones.
let queue = Promise.resolve();
const enqueue = (fn) => { const run = queue.then(fn); queue = run.catch(() => {}); return run; };

export function appendGalleryMedia(id, item) {
  return enqueue(async () => {
    const client = ensureSupabase();
    const { data, error } = await client.from('galleries').select('media').eq('id', id).single();
    if (error) throw error;
    await setGalleryMedia(id, [...(data.media || []), item]);
  });
}

export function appendHeroImage(item) {
  return enqueue(async () => {
    const client = ensureSupabase();
    const { data, error } = await client.from('site').select('images').eq('id', 'hero').maybeSingle();
    if (error) throw error;
    await saveHeroImages([...(data?.images || []), item]);
  });
}
