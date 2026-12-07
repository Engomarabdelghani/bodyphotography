import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiLogOut, FiImage, FiFolder, FiPlus, FiDownloadCloud, FiExternalLink, FiEdit3 } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { useGalleries } from '../../hooks/useLiveGalleries';
import { createGallery, importStaticDataIntoFirestore } from '../../lib/adminData';
import HeroManager from './HeroManager';
import HomeManager from './HomeManager';
import GalleryEditor from './GalleryEditor';

const AdminDashboard = () => {
  const { logout } = useAuth();
  const { galleries, source } = useGalleries();
  const [tab, setTab] = useState('galleries'); // 'hero' | 'galleries'
  const [openGalleryId, setOpenGalleryId] = useState(null);
  const [showCreate, setShowCreate] = useState(false);
  const [newGallery, setNewGallery] = useState({ title: '', category: '', description: '' });
  const [importing, setImporting] = useState(false);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newGallery.title.trim()) return;
    const id = await createGallery(newGallery);
    setNewGallery({ title: '', category: '', description: '' });
    setShowCreate(false);
    setOpenGalleryId(id);
  };

  const handleImport = async () => {
    if (
      !confirm(
        'This will copy the current site data into the database so you can manage it from here. This is usually a one-time action. Continue?'
      )
    )
      return;
    setImporting(true);
    await importStaticDataIntoFirestore();
    setImporting(false);
  };

  return (
    <div className="min-h-screen bg-secondary text-white">
      <header className="border-b border-white/10 sticky top-0 bg-secondary/95 backdrop-blur z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-black">Admin Dashboard</h1>
          <div className="flex items-center gap-3 text-sm">
            <Link to="/" target="_blank" className="flex items-center gap-1 text-white/60 hover:text-white">
              <FiExternalLink /> View Site
            </Link>
            <button onClick={logout} className="flex items-center gap-1 text-white/60 hover:text-white">
              <FiLogOut /> Sign Out
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {source === 'static' && (
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-amber-500/10 border border-amber-500/30 rounded-xl p-4">
            <p className="text-amber-300 text-sm">
              No live data is available yet. The site is currently showing the original static content. Import it here to manage it from the dashboard.
            </p>
            <button
              onClick={handleImport}
              disabled={importing}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-sm whitespace-nowrap disabled:opacity-50"
            >
              <FiDownloadCloud /> {importing ? 'Importing...' : 'Import Current Data'}
            </button>
          </div>
        )}

        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setTab('galleries')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold ${
              tab === 'galleries' ? 'bg-primary text-slate-950' : 'bg-white/5 text-white/60'
            }`}
          >
            <FiFolder /> Galleries
          </button>
          <button
            onClick={() => { setTab('hero'); setOpenGalleryId(null); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold ${
              tab === 'hero' ? 'bg-primary text-slate-950' : 'bg-white/5 text-white/60'
            }`}
          >
            <FiImage /> Main Slider
          </button>
          <button
            onClick={() => { setTab('home'); setOpenGalleryId(null); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold ${
              tab === 'home' ? 'bg-primary text-slate-950' : 'bg-white/5 text-white/60'
            }`}
          >
            <FiEdit3 /> Homepage Text
          </button>
        </div>

        {tab === 'hero' && <HeroManager />}
        {tab === 'home' && <HomeManager />}

        {tab === 'galleries' && (
          <>
            {openGalleryId ? (
              <GalleryEditor galleryId={openGalleryId} onBack={() => setOpenGalleryId(null)} />
            ) : (
              <>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-bold">All Galleries ({galleries.length})</h2>
                  <button
                    onClick={() => setShowCreate((v) => !v)}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-slate-950 font-bold text-sm"
                  >
                    <FiPlus /> New Gallery
                  </button>
                </div>

                {showCreate && (
                  <form
                    onSubmit={handleCreate}
                    className="bg-secondary-light border border-white/10 rounded-2xl p-5 mb-6 grid sm:grid-cols-3 gap-3"
                  >
                    <input
                      required
                      placeholder="Gallery name"
                      value={newGallery.title}
                      onChange={(e) => setNewGallery({ ...newGallery, title: e.target.value })}
                      className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 outline-none focus:border-primary text-sm"
                    />
                    <input
                      placeholder="Category"
                      value={newGallery.category}
                      onChange={(e) => setNewGallery({ ...newGallery, category: e.target.value })}
                      className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 outline-none focus:border-primary text-sm"
                    />
                    <input
                      placeholder="Short description"
                      value={newGallery.description}
                      onChange={(e) => setNewGallery({ ...newGallery, description: e.target.value })}
                      className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 outline-none focus:border-primary text-sm"
                    />
                    <button
                      type="submit"
                      className="sm:col-span-3 py-2 rounded-lg bg-primary text-slate-950 font-bold text-sm"
                    >
                      Create
                    </button>
                  </form>
                )}

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {galleries.map((g) => (
                    <button
                      key={g.id}
                      onClick={() => setOpenGalleryId(g.id)}
                      className="text-right group rounded-2xl overflow-hidden border border-white/10 bg-secondary-light hover:border-primary/40 transition-colors"
                    >
                      <div className="h-32 bg-white/5">
                        {g.thumbnail && (
                          <img src={g.thumbnail} alt="" className="w-full h-full object-cover" />
                        )}
                      </div>
                      <div className="p-4">
                        <h3 className="font-bold group-hover:text-primary">{g.title}</h3>
                        <p className="text-white/40 text-xs">{(g.media || []).length} عنصر</p>
                      </div>
                    </button>
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
