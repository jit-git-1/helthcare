import React, { useState, useEffect, useRef } from 'react';
import api from '../../api';
import { swal, toastr } from '../../utils/notify';
import {
  Plus,
  Edit,
  Trash2,
  AlertCircle,
  GraduationCap,
  UploadCloud,
  Loader2,
  Search,
  ExternalLink,
} from 'lucide-react';

const LEVELS = ['All Levels', 'Beginner', 'Intermediate', 'Advanced', 'Professional', 'Executive'];

const emptyForm = {
  title: '',
  category: '',
  short_description: '',
  description: '',
  image_url: '',
  duration: '4 Weeks',
  level: 'All Levels',
  instructor: '',
  lessons_count: 8,
  sort_order: 0,
  is_active: 1,
};

export default function AdminClasses() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingClass, setEditingClass] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  // Image upload state
  const [uploadMode, setUploadMode] = useState('file'); // 'file' | 'url'
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadClasses();
  }, []);

  const loadClasses = async () => {
    try {
      setLoading(true);
      const res = await api.get('/classes');
      setClasses(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error('Failed to load classes:', err);
      toastr.error(err.response?.data?.error || 'Failed to load classes');
    } finally {
      setLoading(false);
    }
  };

  const categories = [...new Set(classes.map((c) => c.category).filter(Boolean))];

  const q = search.toLowerCase();
  const visibleClasses = classes.filter((c) => {
    const matchCat = categoryFilter === 'All' || c.category === categoryFilter;
    const matchSearch =
      !q ||
      c.title?.toLowerCase().includes(q) ||
      c.category?.toLowerCase().includes(q) ||
      c.instructor?.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  const resetImageState = (imageUrl = '') => {
    setSelectedFile(null);
    setPreviewUrl(imageUrl);
    setUploadMode(imageUrl && imageUrl.startsWith('http') ? 'url' : 'file');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleOpenAdd = () => {
    setEditingClass(null);
    setFormData({ ...emptyForm, sort_order: classes.length + 1 });
    resetImageState('');
    setError('');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (c) => {
    setEditingClass(c);
    setFormData({
      title: c.title || '',
      category: c.category || '',
      short_description: c.short_description || '',
      description: c.description || '',
      image_url: c.image_url || '',
      duration: c.duration || '',
      level: c.level || 'All Levels',
      instructor: c.instructor || '',
      lessons_count: c.lessons_count ?? 8,
      sort_order: c.sort_order || 0,
      is_active: c.is_active ? 1 : 0,
    });
    resetImageState(c.image_url || '');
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
      setError('Image file must be 5 MB or smaller');
      return;
    }
    setError('');
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleClearImage = () => {
    setSelectedFile(null);
    setPreviewUrl('');
    setFormData((prev) => ({ ...prev, image_url: '' }));
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleToggleActive = async (c) => {
    try {
      await api.put(`/classes/${c.id}`, { ...c, is_active: !c.is_active });
      toastr.success(c.is_active ? 'Class hidden from website' : 'Class is now visible');
      loadClasses();
    } catch (err) {
      toastr.error(err.response?.data?.error || err.message);
    }
  };

  const handleDelete = async (c) => {
    const confirmed = await swal.confirm(
      'Delete Class?',
      `Are you sure you want to delete "${c.title}"? This action cannot be undone.`,
      'Yes, Delete'
    );
    if (!confirmed) return;
    try {
      await api.delete(`/classes/${c.id}`);
      toastr.success('Class deleted successfully');
      loadClasses();
    } catch (err) {
      swal.error('Delete Failed', err.response?.data?.error || err.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.category.trim()) {
      setError('Title and category are required');
      return;
    }
    setSaving(true);
    setError('');
    try {
      let finalImageUrl = formData.image_url;

      if (selectedFile) {
        const uploadData = new FormData();
        uploadData.append('image', selectedFile);
        const uploadRes = await api.post('/classes/upload', uploadData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        finalImageUrl = uploadRes.data.image_url;
      }

      const payload = {
        title: formData.title.trim(),
        category: formData.category.trim(),
        short_description: formData.short_description.trim(),
        description: formData.description.trim(),
        image_url: finalImageUrl,
        duration: formData.duration.trim(),
        level: formData.level,
        instructor: formData.instructor.trim(),
        lessons_count: parseInt(formData.lessons_count, 10) || 0,
        sort_order: parseInt(formData.sort_order, 10) || 0,
        is_active: formData.is_active === 1,
      };

      if (editingClass) {
        await api.put(`/classes/${editingClass.id}`, payload);
        toastr.success('Class updated successfully');
      } else {
        await api.post('/classes', payload);
        toastr.success('Class created successfully');
      }
      setIsModalOpen(false);
      loadClasses();
    } catch (err) {
      const errMsg = err.response?.data?.error || err.message || 'Failed to save class';
      setError(errMsg);
      toastr.error(errMsg);
    } finally {
      setSaving(false);
    }
  };

  const inputCls =
    'w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500';
  const labelCls = 'block text-xs font-bold text-slate-700 uppercase mb-1';

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Explore Learning — Classes</h2>
          <p className="text-sm text-slate-500">
            Add, update, or remove the classes shown on the website's Explore Learning page.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <a
            href="/explore-learning"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-semibold text-teal-700 bg-teal-50 hover:bg-teal-100 border border-teal-200"
          >
            <span>View Page</span>
            <ExternalLink className="w-4 h-4" />
          </a>
          <button
            onClick={handleOpenAdd}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-white bg-teal-600 hover:bg-teal-700 shadow-md shadow-teal-600/20 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Class</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search title, category, instructor..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-3 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="sm:w-60 px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500"
        >
          <option value="All">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50 border-b border-slate-100 text-xs uppercase font-bold text-slate-500">
              <tr>
                <th className="py-4 px-6">Image</th>
                <th className="py-4 px-6">Class Title</th>
                <th className="py-4 px-6">Category</th>
                <th className="py-4 px-6">Duration / Level</th>
                <th className="py-4 px-6">Sort</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan="7" className="py-10 text-center text-slate-400">Loading classes...</td>
                </tr>
              ) : visibleClasses.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-10 text-center text-slate-400">
                    {classes.length === 0
                      ? 'No classes yet. Click "Add New Class" to create one.'
                      : 'No classes match your filters.'}
                  </td>
                </tr>
              ) : (
                visibleClasses.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-6">
                      <div className="w-20 h-14 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 flex items-center justify-center">
                        {c.image_url ? (
                          <img src={c.image_url} alt={c.title} className="w-full h-full object-cover" />
                        ) : (
                          <GraduationCap className="w-6 h-6 text-slate-300" />
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-6 font-bold text-slate-800 max-w-sm">
                      {c.title}
                      {c.short_description && (
                        <p className="text-xs font-normal text-slate-400 line-clamp-1 mt-0.5">{c.short_description}</p>
                      )}
                    </td>
                    <td className="py-3 px-6">
                      <span className="px-2.5 py-1 rounded-md bg-teal-50 text-teal-700 text-xs font-semibold whitespace-nowrap">
                        {c.category}
                      </span>
                    </td>
                    <td className="py-3 px-6 text-xs">
                      <div className="font-semibold text-slate-700">{c.duration || '—'}</div>
                      <div className="text-slate-400">{c.level}</div>
                    </td>
                    <td className="py-3 px-6 font-semibold text-slate-700">#{c.sort_order}</td>
                    <td className="py-3 px-6">
                      <button
                        onClick={() => handleToggleActive(c)}
                        title="Click to toggle visibility"
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold cursor-pointer ${
                          c.is_active ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {c.is_active ? 'Active' : 'Hidden'}
                      </button>
                    </td>
                    <td className="py-3 px-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleOpenEdit(c)}
                          className="p-2 rounded-lg text-slate-500 hover:text-teal-600 hover:bg-teal-50 transition-colors cursor-pointer"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(c)}
                          className="p-2 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-slate-900/50 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 relative my-8">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center font-bold text-lg cursor-pointer transition-colors"
            >
              ✕
            </button>

            <h3 className="text-xl font-bold text-slate-800 mb-1">
              {editingClass ? 'Edit Class' : 'Add New Class'}
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              These details appear on the Explore Learning grid and the class detail page.
            </p>

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Title */}
              <div>
                <label className={labelCls}>Class Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Basic Life Support (BLS) & First Aid"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className={inputCls}
                />
              </div>

              {/* Category & Sort */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className={labelCls}>Category *</label>
                  <input
                    type="text"
                    required
                    list="class-categories"
                    placeholder="Pick existing or type a new category"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className={inputCls}
                  />
                  <datalist id="class-categories">
                    {categories.map((cat) => (
                      <option key={cat} value={cat} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label className={labelCls}>Sort Order</label>
                  <input
                    type="number"
                    min="0"
                    value={formData.sort_order}
                    onChange={(e) => setFormData({ ...formData, sort_order: e.target.value })}
                    className={inputCls}
                  />
                </div>
              </div>

              {/* Image */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-slate-700 uppercase">Class Image</label>
                  <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg text-[11px] font-semibold">
                    {['file', 'url'].map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setUploadMode(mode)}
                        className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                          uploadMode === mode ? 'bg-white text-teal-700 shadow-xs' : 'text-slate-500 hover:text-slate-700'
                        }`}
                      >
                        {mode === 'file' ? 'Upload File' : 'Image URL'}
                      </button>
                    ))}
                  </div>
                </div>

                {uploadMode === 'file' ? (
                  <div>
                    {previewUrl ? (
                      <div className="relative bg-slate-50 border-2 border-slate-200 rounded-2xl p-4 flex flex-col gap-3">
                        <div className="w-full h-44 bg-white rounded-xl border border-slate-200/80 p-1 overflow-hidden">
                          <img src={previewUrl} alt="Class preview" className="w-full h-full object-cover rounded-lg" />
                        </div>
                        <div className="flex items-center justify-between w-full text-xs">
                          <span className="text-slate-500 truncate max-w-[240px]">
                            {selectedFile ? selectedFile.name : 'Current Image'}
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
                              onClick={handleClearImage}
                              className="text-red-600 hover:text-red-700 font-semibold cursor-pointer"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div
                        onClick={() => fileInputRef.current?.click()}
                        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                        onDragLeave={() => setDragOver(false)}
                        onDrop={(e) => {
                          e.preventDefault();
                          setDragOver(false);
                          if (e.dataTransfer.files?.[0]) handleFileSelect(e.dataTransfer.files[0]);
                        }}
                        className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all ${
                          dragOver
                            ? 'border-teal-500 bg-teal-50/50'
                            : 'border-slate-300 hover:border-teal-500 bg-slate-50/50 hover:bg-teal-50/20'
                        }`}
                      >
                        <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center">
                          <UploadCloud className="w-6 h-6" />
                        </div>
                        <p className="text-sm font-bold text-slate-700">Click to upload class image or drag & drop</p>
                        <p className="text-xs text-slate-400 mt-1">PNG, JPG, WEBP or GIF (max 5 MB) — landscape works best</p>
                      </div>
                    )}
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/png, image/jpeg, image/webp, image/gif"
                      className="hidden"
                      onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
                    />
                  </div>
                ) : (
                  <div className="space-y-2">
                    <input
                      type="text"
                      placeholder="https://example.com/class-image.jpg"
                      value={formData.image_url}
                      onChange={(e) => {
                        setFormData({ ...formData, image_url: e.target.value });
                        setPreviewUrl(e.target.value);
                        setSelectedFile(null);
                      }}
                      className={inputCls}
                    />
                    {previewUrl && (
                      <div className="h-32 bg-slate-50 rounded-xl border border-slate-200 p-1 flex items-center justify-center overflow-hidden">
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

              {/* Short description */}
              <div>
                <label className={labelCls}>Short Description (shown on grid card)</label>
                <textarea
                  rows="2"
                  maxLength={300}
                  placeholder="One or two lines summarising the class"
                  value={formData.short_description}
                  onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
                  className={`${inputCls} resize-none`}
                />
                <p className="text-[11px] text-slate-400 text-right">{formData.short_description.length}/300</p>
              </div>

              {/* Full description */}
              <div>
                <label className={labelCls}>Full Description (Read More page)</label>
                <textarea
                  rows="5"
                  placeholder="Curriculum, who it's for, outcomes..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className={`${inputCls} resize-y`}
                />
              </div>

              {/* Meta */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className={labelCls}>Duration</label>
                  <input
                    type="text"
                    placeholder="e.g. 4 Weeks"
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Level</label>
                  <select
                    value={formData.level}
                    onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                    className={inputCls}
                  >
                    {[...new Set([...LEVELS, formData.level].filter(Boolean))].map((l) => (
                      <option key={l} value={l}>{l}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Lessons</label>
                  <input
                    type="number"
                    min="0"
                    value={formData.lessons_count}
                    onChange={(e) => setFormData({ ...formData, lessons_count: e.target.value })}
                    className={inputCls}
                  />
                </div>
              </div>

              <div>
                <label className={labelCls}>Instructor</label>
                <input
                  type="text"
                  placeholder="e.g. Dr. Priya Sharma (Emergency Medicine)"
                  value={formData.instructor}
                  onChange={(e) => setFormData({ ...formData, instructor: e.target.value })}
                  className={inputCls}
                />
              </div>

              {/* Visibility */}
              <div className="flex items-center gap-3 pt-2">
                <input
                  type="checkbox"
                  id="class_is_active"
                  checked={formData.is_active === 1}
                  onChange={(e) => setFormData({ ...formData, is_active: e.target.checked ? 1 : 0 })}
                  className="w-4 h-4 text-teal-600 rounded focus:ring-teal-500"
                />
                <label htmlFor="class_is_active" className="text-sm font-semibold text-slate-700">
                  Visible on Website
                </label>
              </div>

              {/* Actions */}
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
                  <span>{saving ? 'Saving Class...' : 'Save Class'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
