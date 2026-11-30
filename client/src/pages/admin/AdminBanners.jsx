import React, { useState, useEffect, useRef } from 'react';
import api from '../../api';
import { swal, toastr } from '../../utils/notify';
import {
  UploadCloud,
  Trash2,
  Edit,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Images
} from 'lucide-react';

const MAX_FILES = 10;
const MAX_SIZE_MB = 5;
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export default function AdminBanners() {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const fileInputRef = useRef(null);

  const flash = (text) => {
    toastr.success(text);
    setMessage(text);
    setTimeout(() => setMessage(''), 3000);
  };

  async function loadBanners() {
    try {
      setLoading(true);
      const res = await api.get('/hero-banners');
      setBanners(res.data);
    } catch (err) {
      setError('Failed to load banners: ' + (err.response?.data?.error || err.message));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadBanners();
  }, []);

  const uploadFiles = async (fileList) => {
    const files = Array.from(fileList || []);
    setError('');
    if (files.length === 0) return;
    if (files.length > MAX_FILES) {
      setError(`You can upload up to ${MAX_FILES} images at a time.`);
      return;
    }
    const badType = files.find((f) => !ALLOWED_TYPES.includes(f.type));
    if (badType) {
      setError(`"${badType.name}" is not a JPG, PNG or WEBP image.`);
      return;
    }
    const tooBig = files.find((f) => f.size > MAX_SIZE_MB * 1024 * 1024);
    if (tooBig) {
      setError(`"${tooBig.name}" is larger than ${MAX_SIZE_MB} MB.`);
      return;
    }

    const data = new FormData();
    files.forEach((f) => data.append('images', f));

    setUploading(true);
    try {
      const res = await api.post('/hero-banners', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      flash(res.data.message || 'Banners uploaded');
      loadBanners();
    } catch (err) {
      setError(err.response?.data?.error || 'Upload failed. Please try again.');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const saveBanner = async (banner, changes) => {
    const updated = { ...banner, ...changes };
    await api.put(`/hero-banners/${banner.id}`, {
      title: updated.title,
      subtitle: updated.subtitle,
      sort_order: updated.sort_order,
      is_active: updated.is_active
    });
  };

  const toggleActive = async (banner) => {
    try {
      await saveBanner(banner, { is_active: banner.is_active ? 0 : 1 });
      flash(banner.is_active ? 'Banner hidden from website' : 'Banner shown on website');
      loadBanners();
    } catch (err) {
      setError('Failed to update banner: ' + (err.response?.data?.error || err.message));
    }
  };

  // Swap positions with the neighbour and renumber everything 1..n so order stays clean
  const move = async (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= banners.length) return;
    const reordered = [...banners];
    [reordered[index], reordered[target]] = [reordered[target], reordered[index]];
    setBanners(reordered);
    try {
      await Promise.all(
        reordered.map((b, i) => (b.sort_order === i + 1 ? null : saveBanner(b, { sort_order: i + 1 })))
      );
      loadBanners();
    } catch (err) {
      setError('Failed to reorder banners: ' + (err.response?.data?.error || err.message));
      loadBanners();
    }
  };

  const handleDelete = async (banner) => {
    const confirmed = await swal.confirm(
      'Delete Banner?',
      'Are you sure you want to delete this hero banner? The image file will be removed permanently.',
      'Yes, Delete'
    );
    if (!confirmed) return;
    try {
      await api.delete(`/hero-banners/${banner.id}`);
      flash('Banner deleted successfully');
      loadBanners();
    } catch (err) {
      swal.error('Delete Failed', err.response?.data?.error || err.message);
    }
  };

  const handleEditSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveBanner(editing, {});
      setEditing(null);
      flash('Banner text saved');
      loadBanners();
    } catch (err) {
      setError('Failed to save banner: ' + (err.response?.data?.error || err.message));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Home Page Banners</h2>
        <p className="text-sm text-slate-500">
          Upload the slides shown at the top of the home page. Active banners rotate automatically in the order below.
        </p>
      </div>

      {message && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-sm flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{message}</span>
        </div>
      )}
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-2xl text-sm flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
          <span className="grow">{error}</span>
          <button onClick={() => setError('')} className="text-red-400 hover:text-red-600 font-bold cursor-pointer">✕</button>
        </div>
      )}

      {/* Upload drop zone */}
      <label
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => { e.preventDefault(); setDragOver(false); uploadFiles(e.dataTransfer.files); }}
        className={`flex flex-col items-center justify-center gap-3 p-8 sm:p-10 rounded-3xl border-2 border-dashed cursor-pointer transition-colors text-center ${
          dragOver ? 'border-teal-500 bg-teal-50' : 'border-slate-300 bg-white hover:border-teal-400 hover:bg-teal-50/40'
        } ${uploading ? 'pointer-events-none opacity-70' : ''}`}
      >
        {uploading ? (
          <Loader2 className="w-10 h-10 text-teal-600 animate-spin" />
        ) : (
          <UploadCloud className="w-10 h-10 text-teal-600" />
        )}
        <div>
          <p className="text-sm font-bold text-slate-800">
            {uploading ? 'Uploading...' : 'Click to choose images or drag them here'}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            JPG, PNG or WEBP · up to {MAX_SIZE_MB} MB each · up to {MAX_FILES} at once
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Best size: <strong>1600 × 594 px</strong> (wide banner). Keep the left side plain, the headline is placed there.
          </p>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept={ALLOWED_TYPES.join(',')}
          multiple
          className="hidden"
          onChange={(e) => uploadFiles(e.target.files)}
        />
      </label>

      {/* Banner list */}
      {loading ? (
        <div className="py-8 text-center text-slate-400">Loading banners...</div>
      ) : banners.length === 0 ? (
        <div className="py-10 text-center text-slate-400 bg-white rounded-3xl border border-slate-200/80">
          <Images className="w-8 h-8 mx-auto mb-2 text-slate-300" />
          No banners yet. The website shows the default banner until you upload one.
        </div>
      ) : (
        <div className="space-y-4">
          {banners.map((b, index) => (
            <div
              key={b.id}
              className={`bg-white rounded-2xl border shadow-xs p-4 flex flex-col md:flex-row gap-4 md:items-center ${
                b.is_active ? 'border-slate-200/80' : 'border-slate-200/80 opacity-60'
              }`}
            >
              <div className="w-full md:w-80 shrink-0 aspect-[1600/594] rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                <img src={b.image_url} alt={`Banner ${index + 1}`} className="w-full h-full object-cover" />
              </div>

              <div className="grow min-w-0 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[11px] font-semibold">
                    Slide {index + 1}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                      b.is_active ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {b.is_active ? 'Active' : 'Hidden'}
                  </span>
                </div>
                <p className="text-sm font-bold text-slate-800 truncate">
                  {b.title || <span className="text-slate-400 font-medium">Uses the default hero title</span>}
                </p>
                <p className="text-xs text-slate-500 truncate">
                  {b.subtitle || 'Uses the default hero subtitle'}
                </p>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => move(index, -1)}
                  disabled={index === 0}
                  title="Move up"
                  className="p-2 rounded-lg text-slate-500 hover:text-teal-600 hover:bg-teal-50 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button
                  onClick={() => move(index, 1)}
                  disabled={index === banners.length - 1}
                  title="Move down"
                  className="p-2 rounded-lg text-slate-500 hover:text-teal-600 hover:bg-teal-50 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
                <button
                  onClick={() => toggleActive(b)}
                  title={b.is_active ? 'Hide from website' : 'Show on website'}
                  className="p-2 rounded-lg text-slate-500 hover:text-teal-600 hover:bg-teal-50 cursor-pointer"
                >
                  {b.is_active ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => setEditing({ ...b, title: b.title || '', subtitle: b.subtitle || '' })}
                  title="Edit text"
                  className="p-2 rounded-lg text-slate-500 hover:text-teal-600 hover:bg-teal-50 cursor-pointer"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(b)}
                  title="Delete"
                  className="p-2 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit text modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100 relative">
            <button
              onClick={() => setEditing(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center font-bold text-lg cursor-pointer"
            >
              ✕
            </button>
            <h3 className="text-xl font-bold text-slate-800 mb-1">Banner Text</h3>
            <p className="text-xs text-slate-500 mb-5">
              Leave empty to use the hero title and subtitle from Site Settings.
            </p>
            <img src={editing.image_url} alt="" className="w-full aspect-[1600/594] object-cover rounded-xl border border-slate-200 mb-5" />

            <form onSubmit={handleEditSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Headline</label>
                <input
                  type="text"
                  placeholder="e.g. Delivering Better Health Through Reliable Medicine Distribution"
                  value={editing.title}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500"
                />
                <p className="text-[11px] text-slate-400 mt-1">The last two words are shown in teal.</p>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Subtitle</label>
                <input
                  type="text"
                  value={editing.subtitle}
                  onChange={(e) => setEditing({ ...editing, subtitle: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="px-5 py-2.5 rounded-full text-sm font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 rounded-full text-sm font-bold text-white bg-teal-600 hover:bg-teal-700 shadow-md cursor-pointer disabled:opacity-50"
                >
                  {saving ? 'Saving...' : 'Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
