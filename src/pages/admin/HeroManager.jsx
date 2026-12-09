import React, { useState } from 'react';
import { FiTrash2, FiChevronUp, FiChevronDown } from 'react-icons/fi';
import { useHeroImages } from '../../hooks/useLiveGalleries';
import { saveHeroImages, moveMediaItem, removeMediaItem, appendHeroImage } from '../../lib/adminData';
import MediaUploader from './MediaUploader';

const HeroManager = () => {
  const { images } = useHeroImages();
  const [busy, setBusy] = useState(false);

  const persist = async (next) => {
    setBusy(true);
    await saveHeroImages(next);
    setBusy(false);
  };

  const handleUploaded = (result) => {
    // hero only shows images
    if (result.type !== 'image') return;
    const item = { src: result.src, title: result.title, description: '', alt: result.title };
    return appendHeroImage(item);
  };

  const handleRemove = (idx) => {
    if (!confirm('Remove this image from the slider?')) return;
    persist(removeMediaItem(images, idx));
  };

  const handleMove = (idx, dir) => persist(moveMediaItem(images, idx, dir));

  const handleTitleChange = (idx, title) => {
    const next = images.map((img, i) => (i === idx ? { ...img, title, alt: title } : img));
    persist(next);
  };

  return (
    <div>
      <h2 className="font-bold mb-3">
        Hero Slider Images {busy && <span className="text-white/40 text-xs">Saving...</span>}
      </h2>
      <p className="text-white/50 text-sm mb-4">These images appear at the top of the homepage.</p>

      <div className="mb-6">
        <MediaUploader onUploaded={handleUploaded} label="اضغط لاختيار صور للسلايدر (صور فقط)" accept="image/*" />
      </div>

      <div className="space-y-3">
        {images.map((img, idx) => (
          <div
            key={idx}
            className="flex items-center gap-4 bg-secondary-light border border-white/10 rounded-xl p-3"
          >
            <img src={img.src} alt="" className="w-20 h-14 object-cover rounded-lg flex-shrink-0" />
            <input
              defaultValue={img.title || ''}
              onBlur={(e) => e.target.value !== (img.title || '') && handleTitleChange(idx, e.target.value)}
              placeholder="Image title"
              className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 outline-none focus:border-primary text-sm"
            />
            <button onClick={() => handleMove(idx, -1)} className="p-2 text-white/60 hover:text-white">
              <FiChevronUp />
            </button>
            <button onClick={() => handleMove(idx, 1)} className="p-2 text-white/60 hover:text-white">
              <FiChevronDown />
            </button>
            <button onClick={() => handleRemove(idx)} className="p-2 text-red-400 hover:text-red-300">
              <FiTrash2 />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeroManager;
