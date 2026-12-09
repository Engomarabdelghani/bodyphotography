import React, { useRef, useState } from 'react';
import { FiUploadCloud } from 'react-icons/fi';
import { uploadToCloudinary, isCloudinaryConfigured } from '../../lib/cloudinary';

// Shrinks big phone photos (usually 5–15MB) before upload so they upload fast on mobile data.
const shrink = (file) =>
  new Promise((resolve) => {
    if (!file.type.startsWith('image/') || file.size < 1.5e6) return resolve(file);
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const r = Math.min(1, 2560 / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * r);
      c.height = Math.round(img.height * r);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      c.toBlob((b) => {
        URL.revokeObjectURL(url);
        resolve(b ? new File([b], file.name.replace(/\.\w+$/, '.jpg'), { type: 'image/jpeg' }) : file);
      }, 'image/jpeg', 0.88);
    };
    img.onerror = () => { URL.revokeObjectURL(url); resolve(file); };
    img.src = url;
  });

/** onUploaded({ type, src, thumb, title }) is called once per uploaded file. Files only – no links. */
const MediaUploader = ({ onUploaded, label = 'اضغط لاختيار صور أو فيديوهات من الموبايل', accept = 'image/*,video/*' }) => {
  const inputRef = useRef(null);
  const [progress, setProgress] = useState(null);
  const [error, setError] = useState('');

  const handleFiles = async (fileList) => {
    const files = Array.from(fileList);
    if (!files.length) return;
    setError('');
    if (!isCloudinaryConfigured) {
      setError('الرفع غير مفعّل: ضيف VITE_CLOUDINARY_CLOUD_NAME و VITE_CLOUDINARY_UPLOAD_PRESET في إعدادات الاستضافة وأعد النشر.');
      return;
    }
    for (let i = 0; i < files.length; i++) {
      setProgress({ done: i, total: files.length, pct: 0 });
      try {
        if (files[i].type.startsWith('video') && files[i].size > 100 * 1024 * 1024) {
          throw new Error('الفيديو أكبر من 100MB (حد Cloudinary المجاني). صغّره أو قصّه الأول');
        }
        const file = await shrink(files[i]);
        const res = await uploadToCloudinary(file, (pct) => setProgress({ done: i, total: files.length, pct }));
        await onUploaded({ type: res.resourceType, src: res.url, thumb: res.thumb, title: files[i].name.replace(/\.[^/.]+$/, '') });
      } catch (err) {
        setError(`${files[i].name}: ${err.message || 'فشل الرفع'}`);
      }
    }
    setProgress(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div>
      <label className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-white/20 hover:border-primary/60 rounded-2xl py-10 px-4 text-center cursor-pointer transition-colors text-white/70 hover:text-white">
        <FiUploadCloud className="w-8 h-8" />
        <span className="text-sm font-medium">{label}</span>
        <span className="text-xs text-white/40">تقدر تختار أكتر من ملف مرة واحدة</span>
        <input ref={inputRef} type="file" accept={accept} multiple className="hidden" onChange={(e) => handleFiles(e.target.files)} />
      </label>
      {progress && (
        <div className="mt-3">
          <div className="h-2 rounded-full bg-white/10 overflow-hidden"><div className="h-full bg-primary transition-all" style={{ width: `${progress.pct}%` }} /></div>
          <p className="text-xs text-white/50 mt-1">بيرفع ملف {progress.done + 1} من {progress.total}... {progress.pct}%</p>
        </div>
      )}
      {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
    </div>
  );
};
export default MediaUploader;
