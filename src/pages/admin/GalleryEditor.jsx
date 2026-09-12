import React, { useEffect, useState } from 'react';
import { FiArrowLeft, FiTrash2, FiChevronUp, FiChevronDown, FiStar } from 'react-icons/fi';
import { useGallery } from '../../hooks/useLiveGalleries';
import {
  updateGalleryMeta,
  deleteGallery,
  setGalleryMedia,
  addMediaItem,
  removeMediaItem,
  moveMediaItem,
} from '../../lib/adminData';
import MediaUploader from './MediaUploader';

const GalleryEditor = ({ galleryId, onBack }) => {
  const { gallery, loading } = useGallery(galleryId);
  const [meta, setMeta] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (gallery) {
      setMeta({
        title: gallery.title || '',
        description: gallery.description || '',
        category: gallery.category || '',
      });
    }
  }, [gallery?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (loading || !gallery || !meta) {
    return <p className="text-white/50">Loading...</p>;
  }

  const media = gallery.media || [];

  const saveMeta = async () => {
    setSaving(true);
    await updateGalleryMeta(galleryId, meta);
    setSaving(false);
  };

  const handleUploaded = async (item) => {
    await setGalleryMedia(galleryId, addMediaItem(media, item));
  };

  const handleRemove = async (index) => {
    if (!confirm('Are you sure you want to remove this item?')) return;
    await setGalleryMedia(galleryId, removeMediaItem(media, index));
  };

  const handleMove = async (index, direction) => {
    await setGalleryMedia(galleryId, moveMediaItem(media, index, direction));
  };

  const handleSetThumbnail = async (item) => {
    await updateGalleryMeta(galleryId, { thumbnail: item.thumb || item.src });
  };

  const handleDeleteGallery = async () => {
    if (!confirm(`Are you sure you want to delete the entire gallery "${gallery.title}"?`)) return;
    await deleteGallery(galleryId);
    onBack();
  };

  return (
    <div>
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-white/60 hover:text-white mb-6 text-sm"
      >
        <FiArrowLeft /> Back to Galleries
      </button>

      {/* Meta */}
      <div className="bg-secondary-light border border-white/10 rounded-2xl p-6 mb-8">
        <h2 className="font-bold mb-4">Gallery Details</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm text-white/60 mb-1">Name</label>
            <input
              value={meta.title}
              onChange={(e) => setMeta({ ...meta, title: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-sm text-white/60 mb-1">Category</label>
            <input
              value={meta.category}
              onChange={(e) => setMeta({ ...meta, category: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 outline-none focus:border-primary"
            />
          </div>
        </div>
        <label className="block text-sm text-white/60 mb-1">Description</label>
        <textarea
          value={meta.description}
          onChange={(e) => setMeta({ ...meta, description: e.target.value })}
          rows={2}
          className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 outline-none focus:border-primary mb-4"
        />
        <div className="flex items-center justify-between">
          <button
            onClick={saveMeta}
            disabled={saving}
            className="px-5 py-2 rounded-xl bg-primary text-slate-950 font-bold text-sm disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
          <button
            onClick={handleDeleteGallery}
            className="flex items-center gap-1 text-red-400 hover:text-red-300 text-sm"
          >
            <FiTrash2 /> Delete Gallery
          </button>
        </div>
      </div>

      {/* Upload */}
      <div className="mb-8">
        <h2 className="font-bold mb-3">Add Photos / Videos</h2>
        <MediaUploader onUploaded={handleUploaded} />
      </div>

      {/* Media grid */}
      <h2 className="font-bold mb-3">Current Content ({media.length})</h2>
      {media.length === 0 ? (
        <p className="text-white/40 text-sm">There are no photos or videos in this gallery yet.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {media.map((item, idx) => (
            <div
              key={idx}
              className="group relative rounded-xl overflow-hidden border border-white/10 bg-white/5 aspect-[4/3]"
            >
              {item.type === 'image' ? (
                <img src={item.thumb || item.src} alt="" className="w-full h-full object-cover" />
              ) : (
                <video src={item.src} className="w-full h-full object-cover" muted />
              )}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                <div className="flex gap-2">
                  <button
                    onClick={() => handleMove(idx, -1)}
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20"
                    title="Move up"
                  >
                    <FiChevronUp />
                  </button>
                  <button
                    onClick={() => handleMove(idx, 1)}
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20"
                    title="Move down"
                  >
                    <FiChevronDown />
                  </button>
                  <button
                    onClick={() => handleSetThumbnail(item)}
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20"
                    title="Set as cover image"
                  >
                    <FiStar />
                  </button>
                  <button
                    onClick={() => handleRemove(idx)}
                    className="p-2 rounded-lg bg-red-500/80 hover:bg-red-500"
                    title="Delete"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </div>
              {item.type === 'video' && (
                <span className="absolute bottom-1 right-1 text-[10px] bg-black/70 px-1.5 py-0.5 rounded">
                  Video
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default GalleryEditor;
