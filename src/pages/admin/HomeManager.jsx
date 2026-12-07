import React, { useState } from 'react';
import { useHomeContent } from '../../hooks/useHomeContent';
import { saveHomeContent } from '../../lib/adminData';

const input = 'w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 outline-none focus:border-primary text-sm';

const Editor = ({ initial }) => {
  const [c, setC] = useState(initial);
  const [state, setState] = useState('');
  const set = (k, v) => setC({ ...c, [k]: v });
  const setStat = (i, k, v) => setC({ ...c, stats: c.stats.map((s, n) => (n === i ? { ...s, [k]: v } : s)) });

  const save = async () => {
    setState('saving');
    try { await saveHomeContent(c); setState('saved'); } catch (e) { setState(e.message?.includes('data') ? 'schema' : 'error'); }
  };
  const Field = ({ label, k, rows }) => (
    <div>
      <label className="block text-sm text-white/60 mb-1">{label}</label>
      {rows ? <textarea rows={rows} value={c[k]} onChange={(e) => set(k, e.target.value)} className={input} />
            : <input value={c[k]} onChange={(e) => set(k, e.target.value)} className={input} />}
    </div>
  );

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="bg-secondary-light border border-white/10 rounded-2xl p-5 space-y-4">
        <h3 className="font-bold">أعلى الصفحة (فوق السلايدر)</h3>
        <Field label="النص التعريفي" k="heroText" rows={2} />
      </div>
      <div className="bg-secondary-light border border-white/10 rounded-2xl p-5 space-y-4">
        <h3 className="font-bold">المقدمة</h3>
        <Field label="العنوان" k="introTitle" rows={2} />
        <Field label="الوصف" k="introText" rows={2} />
        <div className="grid sm:grid-cols-2 gap-3">
          {c.stats.map((s, i) => (
            <div key={i} className="flex gap-2">
              <input value={s.n} onChange={(e) => setStat(i, 'n', e.target.value)} className={`${input} !w-24`} aria-label="الرقم" />
              <input value={s.l} onChange={(e) => setStat(i, 'l', e.target.value)} className={input} aria-label="الوصف" />
            </div>
          ))}
        </div>
      </div>
      <div className="bg-secondary-light border border-white/10 rounded-2xl p-5 space-y-4">
        <h3 className="font-bold">قسم الحجز (آخر الصفحة)</h3>
        <Field label="العنوان" k="ctaTitle" rows={2} />
        <Field label="الوصف" k="ctaText" rows={2} />
      </div>
      <button onClick={save} disabled={state === 'saving'} className="px-6 py-3 rounded-xl bg-primary text-slate-950 font-bold text-sm disabled:opacity-50">
        {state === 'saving' ? 'بيحفظ...' : 'حفظ التعديلات'}
      </button>
      {state === 'saved' && <p className="text-emerald-400 text-sm">اتحفظ. التعديل ظاهر على الموقع دلوقتي.</p>}
      {state === 'schema' && <p className="text-amber-300 text-sm">لازم تشغّل أمر SQL الأول (موجود في supabase/schema.sql تحت "Homepage content").</p>}
      {state === 'error' && <p className="text-red-400 text-sm">فشل الحفظ، جرّب تاني.</p>}
    </div>
  );
};

const HomeManager = () => <Editor initial={useHomeContent()} />;
export default HomeManager;
