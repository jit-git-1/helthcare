import React, { useState, useEffect, useRef } from 'react';
import api from '../../api';
import { swal, toastr } from '../../utils/notify';
import {
  Plus,
  Edit,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Handshake,
  UploadCloud,
  X,
  Image as ImageIcon,
  Link2,
  Loader2
} from 'lucide-react';

export default function AdminPartners() {
  const [partners, setPartners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPartner, setEditingPartner] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    tagline: '',
    logo_url: '',
    sort_order: 0
  });
  
  // Logo upload state
  const [uploadMode, setUploadMode] = useState('file'); // 'file' | 'url'
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    loadPartners();
  }, []);

  const loadPartners = async () => {
    try {
      setLoading(true);
      const res = await api.get('/partners');
      setPartners(res.data);
    } catch (err) {
      console.error('Failed to load partners:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAdd = () => {
    setEditingPartner(null);
    setFormData({
      name: '',
      tagline: '',
      logo_url: '',
      sort_order: partners.length + 1
    });
    setSelectedFile(null);
    setPreviewUrl('');
    setUploadMode('file');
    setError('');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (p) => {
    setEditingPartner(p);
    setFormData({
      name: p.name,
      tagline: p.tagline || '',
      logo_url: p.logo_url || '',
      sort_order: p.sort_order || 0
    });
    setSelectedFile(null);
    setPreviewUrl(p.logo_url || '');
    setUploadMode(p.logo_url && p.logo_url.startsWith('http') ? 'url' : 'file');
    setError('');
    setIsModalOpen(true);
  };

  const handleFileSelect = (file) => {
    if (!file) return;
    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml', 'image/gif'];
    if (!allowed.includes(file.type)) {
      setError('Please select a valid image file (PNG, JPG, SVG, WEBP, GIF)');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('Image file must be 5 MB or smaller');
      return;
    }
    setError('');
    setSelectedFile(file);
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
  };

  const handleClearLogo = () => {
    setSelectedFile(null);
    setPreviewUrl('');
    setFormData((prev) => ({ ...prev, logo_url: '' }));
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDelete = async (id) => {
    const partner = partners.find((p) => p.id === id);
    const confirmed = await swal.confirm(
      'Delete Partner?',
      `Are you sure you want to delete "${partner?.name || 'this partner'}"? This action cannot be undone.`,
      'Yes, Delete'
    );
    if (!confirmed) return;
    try {
      await api.delete(`/partners/${id}`);
      toastr.success('Partner deleted successfully');
      loadPartners();
    } catch (err) {
      swal.error('Delete Failed', err.response?.data?.error || err.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      let finalLogoUrl = formData.logo_url;

      // If user selected a new file from their device, upload it first
      if (selectedFile) {
        const uploadData = new FormData();
        uploadData.append('logo', selectedFile);
        const uploadRes = await api.post('/partners/upload', uploadData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        finalLogoUrl = uploadRes.data.logo_url;
      }

      const payload = {
        name: formData.name.trim(),
        tagline: formData.tagline.trim(),
        logo_url: finalLogoUrl,
        sort_order: parseInt(formData.sort_order, 10) || 0
      };

      if (editingPartner) {
        await api.put(`/partners/${editingPartner.id}`, payload);
        toastr.success('Partner updated successfully');
      } else {
        await api.post('/partners', payload);
        toastr.success('Partner created successfully');
      }
      setIsModalOpen(false);
      loadPartners();
    } catch (err) {
      const errMsg = err.response?.data?.error || err.message || 'Failed to save partner';
      setError(errMsg);
      toastr.error(errMsg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Trusted Healthcare Partners</h2>
          <p className="text-sm text-slate-500">
            Manage pharmaceutical company logos and partners displayed in the "Our Partners" section.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-white bg-teal-600 hover:bg-teal-700 shadow-md shadow-teal-600/20 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Partner</span>
        </button>
      </div>

      {message && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-sm flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{message}</span>
        </div>
      )}

      {/* Grid of Partners */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full py-12 text-center text-slate-400">Loading partners...</div>
        ) : partners.length === 0 ? (
          <div className="col-span-full py-12 text-center text-slate-400">
            No partners found. Click "Add New Partner" to add your first partner with logo.
          </div>
        ) : (
          partners.map((p) => (
            <div
              key={p.id}
              className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between gap-4 hover:shadow-md transition-shadow group"
            >
              <div className="flex items-center gap-4 min-w-0">
                {/* Logo Thumbnail */}
                <div className="w-16 h-14 bg-slate-50 border border-slate-200/80 rounded-xl p-1.5 flex items-center justify-center shrink-0 overflow-hidden">
                  {p.logo_url ? (
                    <img
                      src={p.logo_url}
                      alt={p.name}
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.parentElement.innerHTML = '<span class="text-xs font-bold text-teal-700">' + (p.name.slice(0, 2).toUpperCase()) + '</span>';
                      }}
                    />
                  ) : (
                    <Handshake className="w-6 h-6 text-slate-300" />
                  )}
                </div>

                {/* Partner Details */}
                <div className="min-w-0">
                  <h4 className="text-base font-bold text-slate-800 truncate">{p.name}</h4>
                  <p className="text-xs text-slate-400 mt-0.5 truncate">
                    {p.tagline || 'Pharmaceutical Brand'}
                  </p>
                  <span className="inline-block mt-1.5 px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[11px] font-semibold">
                    Order #{p.sort_order}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => handleOpenEdit(p)}
                  className="p-2 rounded-lg text-slate-500 hover:text-teal-600 hover:bg-teal-50 transition-colors cursor-pointer"
                  title="Edit"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(p.id)}
                  className="p-2 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add / Edit Partner Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100 relative my-8">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center font-bold text-lg cursor-pointer transition-colors"
            >
              ✕
            </button>

            <h3 className="text-xl font-bold text-slate-800 mb-1">
              {editingPartner ? 'Edit Partner' : 'Add New Partner'}
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              Enter partner details and upload their brand logo to display on the website.
            </p>

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Partner Name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Company / Brand Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Cipla, Sun Pharma, Apollo Pharmacy"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500"
                />
              </div>

              {/* Tagline */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Tagline (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Caring for Life, Serving Life"
                  value={formData.tagline}
                  onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500"
                />
              </div>

              {/* Sort Order */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Display Order
                </label>
                <input
                  type="number"
                  min="0"
                  value={formData.sort_order}
                  onChange={(e) => setFormData({ ...formData, sort_order: parseInt(e.target.value, 10) || 0 })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500"
                />
              </div>

              {/* Partner Logo Upload Section */}
              <div className="pt-2">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-slate-700 uppercase">
                    Partner Logo
                  </label>
                  <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg text-[11px] font-semibold">
                    <button
                      type="button"
                      onClick={() => setUploadMode('file')}
                      className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                        uploadMode === 'file'
                          ? 'bg-white text-teal-700 shadow-xs'
                          : 'text-slate-500 hover:text-slate-700'
                      }`}
                    >
                      Upload File
                    </button>
                    <button
                      type="button"
                      onClick={() => setUploadMode('url')}
                      className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                        uploadMode === 'url'
                          ? 'bg-white text-teal-700 shadow-xs'
                          : 'text-slate-500 hover:text-slate-700'
                      }`}
                    >
                      Image URL
                    </button>
                  </div>
                </div>

                {/* Upload File Mode */}
                {uploadMode === 'file' ? (
                  <div>
                    {previewUrl ? (
                      /* Preview Box */
                      <div className="relative bg-slate-50 border-2 border-slate-200 rounded-2xl p-4 flex flex-col items-center justify-center gap-3">
                        <div className="w-full h-24 bg-white rounded-xl border border-slate-200/80 p-2 flex items-center justify-center overflow-hidden">
                          <img
                            src={previewUrl}
                            alt="Logo preview"
                            className="max-h-full max-w-full object-contain"
                          />
                        </div>
                        
                        <div className="flex items-center justify-between w-full pt-1 text-xs">
                          <span className="text-slate-500 truncate max-w-[200px]">
                            {selectedFile ? selectedFile.name : 'Current Logo'}
                          </span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => fileInputRef.current?.click()}
                              className="text-teal-600 hover:text-teal-700 font-semibold cursor-pointer"
                            >
                              Change
                            </button>
                            <span className="text-slate-300">|</span>
                            <button
                              type="button"
                              onClick={handleClearLogo}
                              className="text-red-600 hover:text-red-700 font-semibold cursor-pointer"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      /* Drag & Drop Upload Zone */
                      <div
                        onClick={() => fileInputRef.current?.click()}
                        onDragOver={(e) => {
                          e.preventDefault();
                          setDragOver(true);
                        }}
                        onDragLeave={() => setDragOver(false)}
                        onDrop={(e) => {
                          e.preventDefault();
                          setDragOver(false);
                          if (e.dataTransfer.files?.[0]) {
                            handleFileSelect(e.dataTransfer.files[0]);
                          }
                        }}
                        className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all ${
                          dragOver
                            ? 'border-teal-500 bg-teal-50/50 scale-[1.01]'
                            : 'border-slate-300 hover:border-teal-500 bg-slate-50/50 hover:bg-teal-50/20'
                        }`}
                      >
                        <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center">
                          <UploadCloud className="w-6 h-6" />
                        </div>
                        <p className="text-sm font-bold text-slate-700">
                          Click to upload logo or drag & drop
                        </p>
                        <p className="text-xs text-slate-400 mt-1">
                          PNG, JPG, SVG, WEBP or GIF (max 5 MB)
                        </p>
                      </div>
                    )}

                    {/* Hidden Native File Input */}
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/png, image/jpeg, image/webp, image/svg+xml, image/gif"
                      className="hidden"
                      onChange={(e) => {
                        if (e.target.files?.[0]) {
                          handleFileSelect(e.target.files[0]);
                        }
                      }}
                    />
                  </div>
                ) : (
                  /* Image URL Mode */
                  <div className="space-y-2">
                    <input
                      type="text"
                      placeholder="https://example.com/logo.png"
                      value={formData.logo_url}
                      onChange={(e) => {
                        const val = e.target.value;
                        setFormData({ ...formData, logo_url: val });
                        setPreviewUrl(val);
                        setSelectedFile(null);
                      }}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500"
                    />
                    {previewUrl && (
                      <div className="h-16 bg-slate-50 rounded-xl border border-slate-200 p-2 flex items-center justify-center">
                        <img
                          src={previewUrl}
                          alt="URL preview"
                          className="max-h-full max-w-full object-contain"
                          onError={() => setError('Invalid image URL or image failed to load')}
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  disabled={saving}
                  className="px-5 py-2.5 rounded-full text-sm font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold text-white bg-teal-600 hover:bg-teal-700 shadow-md shadow-teal-600/20 cursor-pointer disabled:opacity-50"
                >
                  {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>{saving ? 'Saving Partner...' : 'Save Partner'}</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
