import React, { useRef, useState } from 'react';
import { FiUploadCloud, FiLink } from 'react-icons/fi';
import { uploadToCloudinary, isCloudinaryConfigured } from '../../lib/cloudinary';

/**
 * onUploaded(item) is called once per successfully-added media item with:
 * { type: 'image'|'video', src, thumb, title }
 */
const MediaUploader = ({ onUploaded, label = 'ارفع صور أو فيديوهات' }) => {
  const inputRef = useRef(null);
  const [progress, setProgress] = useState(null); // { done, total, pct }
  const [error, setError] = useState('');
  const [url, setUrl] = useState('');
  const [title, setTitle] = useState('');
  const [type, setType] = useState('image');

  const addUrlMedia = () => {
    const trimmed = url.trim();
    if (!trimmed) {
      setError('اكتب رابط الصورة أو الفيديو أولاً');
      return;
    }

    const isVideoUrl = /^https?:\/\//.test(trimmed) && /\.(mp4|webm|mov|m4v)(\?|$)/i.test(trimmed);
    const mediaType = type === 'video' || isVideoUrl ? 'video' : 'image';

    onUploaded({
      type: mediaType,
      src: trimmed,
      thumb: trimmed,
      title: title.trim() || 'Media',
    });
    setUrl('');
    setTitle('');
    setError('');
  };

  const handleFiles = async (fileList) => {
    const files = Array.from(fileList);
    if (!files.length) return;
    setError('');

    if (!isCloudinaryConfigured) {
      setError('Cloudinary غير مضبوط في .env — استخدم رابط URL مباشرة بدل ذلك.');
      return;
    }

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      setProgress({ done: i, total: files.length, pct: 0 });
      try {
        const result = await uploadToCloudinary(file, (pct) =>
          setProgress({ done: i, total: files.length, pct })
        );
        onUploaded({
          type: result.resourceType,
          src: result.url,
          thumb: result.thumb,
          title: file.name.replace(/\.[^/.]+$/, ''),
        });
      } catch (err) {
        setError(err.message || 'فشل الرفع');
      }
    }
    setProgress(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-dashed border-white/15 bg-white/5 p-4">
        <div className="flex items-center gap-2 mb-3 text-white/70">
          <FiLink />
          <span className="text-sm font-medium">إضافة مباشرة برابط URL</span>
        </div>

        <div className="grid gap-3 md:grid-cols-[1.4fr_0.8fr_1fr_auto]">
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com/image.jpg"
            className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 outline-none focus:border-primary text-sm"
          />
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 outline-none focus:border-primary text-sm"
          >
            <option value="image">صورة</option>
            <option value="video">فيديو</option>
          </select>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="عنوان العنصر"
            className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 outline-none focus:border-primary text-sm"
          />
          <button
            type="button"
            onClick={addUrlMedia}
            className="px-4 py-2 rounded-lg bg-primary text-slate-950 font-bold text-sm"
          >
            إضافة
          </button>
        </div>
      </div>

      <label className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-white/15 hover:border-primary/50 rounded-2xl py-8 cursor-pointer transition-colors text-white/60 hover:text-white">
        <FiUploadCloud className="w-7 h-7" />
        <span className="text-sm font-medium">{label}</span>
        <input
          ref={inputRef}
          type="file"
          accept="image/*,video/*"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </label>

      {progress && (
        <div className="mt-3">
          <div className="h-2 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full bg-primary transition-all"
              style={{ width: `${progress.pct}%` }}
            />
          </div>
          <p className="text-xs text-white/50 mt-1">
            بيرفع ملف {progress.done + 1} من {progress.total}... {progress.pct}%
          </p>
        </div>
      )}

      {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
    </div>
  );
};

export default MediaUploader;
