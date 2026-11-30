import React, { useState, useEffect, useRef } from 'react';
import api from '../../api';
import { swal, toastr } from '../../utils/notify';
import {
  Plus,
  Edit,
  Trash2,
  Star,
  CheckCircle2,
  AlertCircle,
  MessageSquareQuote,
  Quote,
  UploadCloud,
  X,
  User,
  Image as ImageIcon,
  Loader2
} from 'lucide-react';

export default function AdminTestimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    designation: '',
    organization: '',
    rating: 5,
    content: '',
    avatar_url: '',
    sort_order: 0,
    is_active: 1
  });

  // Avatar Upload State
  const [uploadMode, setUploadMode] = useState('file'); // 'file' | 'url'
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadTestimonials();
  }, []);

  const loadTestimonials = async () => {
    try {
      setLoading(true);
      const res = await api.get('/testimonials');
      setTestimonials(res.data);
    } catch (err) {
      console.error('Failed to load testimonials:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAdd = () => {
    setEditingTestimonial(null);
    setFormData({
      name: '',
      designation: '',
      organization: '',
      rating: 5,
      content: '',
      avatar_url: '',
      sort_order: testimonials.length + 1,
      is_active: 1
    });
    setSelectedFile(null);
    setPreviewUrl('');
    setUploadMode('file');
    setError('');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (t) => {
    setEditingTestimonial(t);
    setFormData({
      name: t.name,
      designation: t.designation || '',
      organization: t.organization || '',
      rating: t.rating || 5,
      content: t.content || '',
      avatar_url: t.avatar_url || '',
      sort_order: t.sort_order || 0,
      is_active: t.is_active ? 1 : 0
    });
    setSelectedFile(null);
    setPreviewUrl(t.avatar_url || '');
    setUploadMode(t.avatar_url && t.avatar_url.startsWith('http') ? 'url' : 'file');
    setError('');
    setIsModalOpen(true);
  };

  const handleFileSelect = (file) => {
    if (!file) return;
    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    if (!allowed.includes(file.type)) {
      setError('Please select a valid image file (PNG, JPG, WEBP, GIF)');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('Avatar image must be 5 MB or smaller');
      return;
    }
    setError('');
    setSelectedFile(file);
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
  };

  const handleClearAvatar = () => {
    setSelectedFile(null);
    setPreviewUrl('');
    setFormData((prev) => ({ ...prev, avatar_url: '' }));
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDelete = async (id) => {
    const testimonial = testimonials.find((t) => t.id === id);
    const confirmed = await swal.confirm(
      'Delete Testimonial?',
      `Are you sure you want to delete the review by "${testimonial?.name || 'this client'}"? This action cannot be undone.`,
      'Yes, Delete'
    );
    if (!confirmed) return;
    try {
      await api.delete(`/testimonials/${id}`);
      toastr.success('Testimonial deleted successfully');
      loadTestimonials();
    } catch (err) {
      swal.error('Delete Failed', err.response?.data?.error || err.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      let finalAvatarUrl = formData.avatar_url;

      // If user selected an avatar image file, upload it to the backend first
      if (selectedFile) {
        const uploadData = new FormData();
        uploadData.append('avatar', selectedFile);
        const uploadRes = await api.post('/testimonials/upload', uploadData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        finalAvatarUrl = uploadRes.data.avatar_url;
      }

      const payload = {
        name: formData.name.trim(),
        designation: formData.designation.trim(),
        organization: formData.organization.trim(),
        rating: parseInt(formData.rating, 10) || 5,
        content: formData.content.trim(),
        avatar_url: finalAvatarUrl,
        sort_order: parseInt(formData.sort_order, 10) || 0,
        is_active: formData.is_active === 1
      };

      if (editingTestimonial) {
        await api.put(`/testimonials/${editingTestimonial.id}`, payload);
        toastr.success('Testimonial updated successfully');
      } else {
        await api.post('/testimonials', payload);
        toastr.success('Testimonial created successfully');
      }
      setIsModalOpen(false);
      loadTestimonials();
    } catch (err) {
      const errMsg = err.response?.data?.error || err.message || 'Failed to save testimonial';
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
          <h2 className="text-2xl font-bold text-slate-800">Healthcare Client Testimonials</h2>
          <p className="text-sm text-slate-500">
            Manage reviews, doctor feedback, and hospital ratings displayed on the website.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-white bg-teal-600 hover:bg-teal-700 shadow-md shadow-teal-600/20 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Testimonial</span>
        </button>
      </div>

      {/* Grid of Testimonials */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full py-12 text-center text-slate-400">Loading testimonials...</div>
        ) : testimonials.length === 0 ? (
          <div className="col-span-full py-12 text-center text-slate-400">
            No testimonials found. Click "Add Testimonial" to create your first client review.
          </div>
        ) : (
          testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: t.rating || 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                    t.is_active ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-400'
                  }`}>
                    {t.is_active ? 'Visible' : 'Hidden'}
                  </span>
                </div>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4 italic">
                  "{t.content}"
                </p>
              </div>

              <div>
                <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                  <div className="w-11 h-11 rounded-full overflow-hidden bg-teal-50 border-2 border-teal-100 shrink-0 flex items-center justify-center">
                    {t.avatar_url ? (
                      <img
                        src={t.avatar_url}
                        alt={t.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center font-bold text-teal-700 text-xs">
                        {t.name.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 grow">
                    <h4 className="text-sm font-bold text-slate-800 truncate">{t.name}</h4>
                    <p className="text-xs text-slate-400 truncate">{t.designation}</p>
                    {t.organization && (
                      <p className="text-[11px] text-teal-600 truncate font-semibold">{t.organization}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 mt-3 border-t border-slate-100">
                  <span className="text-[11px] text-slate-400 mr-auto font-semibold">Order #{t.sort_order}</span>
                  <button
                    onClick={() => handleOpenEdit(t)}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-teal-600 hover:bg-teal-50 transition-colors cursor-pointer"
                    title="Edit"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(t.id)}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add / Edit Testimonial Modal */}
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
              {editingTestimonial ? 'Edit Testimonial' : 'Add Testimonial'}
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              Enter client review details and upload their doctor or pharmacist photo.
            </p>

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Doctor / Client Name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Doctor / Client Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dr. Rajesh Vardhan, Priya Sharma"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500"
                />
              </div>

              {/* Designation & Organization */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Designation / Role *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Head of Pharmacy"
                    value={formData.designation}
                    onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Hospital / Organization
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Apollo Hospital"
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              {/* Rating & Sort Order */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Rating</label>
                  <select
                    value={formData.rating}
                    onChange={(e) => setFormData({ ...formData, rating: parseInt(e.target.value, 10) })}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500"
                  >
                    <option value="5">⭐⭐⭐⭐⭐ 5 Stars</option>
                    <option value="4">⭐⭐⭐⭐ 4 Stars</option>
                    <option value="3">⭐⭐⭐ 3 Stars</option>
                    <option value="2">⭐⭐ 2 Stars</option>
                    <option value="1">⭐ 1 Star</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Display Order</label>
                  <input
                    type="number"
                    min="0"
                    value={formData.sort_order}
                    onChange={(e) => setFormData({ ...formData, sort_order: parseInt(e.target.value, 10) || 0 })}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              {/* Avatar Upload Section */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-slate-700 uppercase">
                    Client / Doctor Photo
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
                      Upload Photo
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
                      /* Preview Box with circular avatar */
                      <div className="relative bg-slate-50 border-2 border-slate-200 rounded-2xl p-4 flex items-center gap-4">
                        <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-teal-500 shadow-md shrink-0 bg-white">
                          <img
                            src={previewUrl}
                            alt="Avatar preview"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        
                        <div className="min-w-0 grow">
                          <p className="text-xs font-bold text-slate-800 truncate">
                            {selectedFile ? selectedFile.name : 'Current Photo'}
                          </p>
                          <p className="text-[11px] text-teal-600 font-semibold mt-0.5">
                            Ready to save with testimonial
                          </p>
                          <div className="flex items-center gap-3 mt-2 text-xs">
                            <button
                              type="button"
                              onClick={() => fileInputRef.current?.click()}
                              className="text-teal-600 hover:text-teal-700 font-bold cursor-pointer"
                            >
                              Change Photo
                            </button>
                            <span className="text-slate-300">|</span>
                            <button
                              type="button"
                              onClick={handleClearAvatar}
                              className="text-red-600 hover:text-red-700 font-bold cursor-pointer"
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
                        className={`border-2 border-dashed rounded-2xl p-5 text-center cursor-pointer transition-all ${
                          dragOver
                            ? 'border-teal-500 bg-teal-50/50 scale-[1.01]'
                            : 'border-slate-300 hover:border-teal-500 bg-slate-50/50 hover:bg-teal-50/20'
                        }`}
                      >
                        <div className="w-11 h-11 mx-auto mb-2 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center">
                          <UploadCloud className="w-5 h-5" />
                        </div>
                        <p className="text-sm font-bold text-slate-700">
                          Click to upload photo or drag & drop
                        </p>
                        <p className="text-xs text-slate-400 mt-0.5">
                          PNG, JPG, WEBP or GIF (max 5 MB)
                        </p>
                      </div>
                    )}

                    {/* Hidden Native File Input */}
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/png, image/jpeg, image/webp, image/gif"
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
                      placeholder="https://images.unsplash.com/... or https://..."
                      value={formData.avatar_url}
                      onChange={(e) => {
                        const val = e.target.value;
                        setFormData({ ...formData, avatar_url: val });
                        setPreviewUrl(val);
                        setSelectedFile(null);
                      }}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500"
                    />
                    {previewUrl && (
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center gap-3">
                        <img
                          src={previewUrl}
                          alt="URL preview"
                          className="w-12 h-12 rounded-full object-cover border border-slate-200"
                          onError={() => setError('Invalid image URL or image failed to load')}
                        />
                        <span className="text-xs text-slate-500">Avatar URL Preview</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Review Content */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Review Feedback *
                </label>
                <textarea
                  rows="3"
                  required
                  placeholder="Feedback on medicine supply, cold chain logistics, reliability, on-time delivery..."
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500 resize-none"
                />
              </div>

              {/* Visibility Checkbox */}
              <div className="flex items-center gap-3 pt-2">
                <input
                  type="checkbox"
                  id="testimonial_is_active"
                  checked={formData.is_active === 1}
                  onChange={(e) => setFormData({ ...formData, is_active: e.target.checked ? 1 : 0 })}
                  className="w-4 h-4 text-teal-600 rounded focus:ring-teal-500 cursor-pointer"
                />
                <label htmlFor="testimonial_is_active" className="text-sm font-semibold text-slate-700 cursor-pointer">
                  Visible in Website Carousel
                </label>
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
                  <span>{saving ? 'Saving...' : 'Save Testimonial'}</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
