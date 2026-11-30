import React, { useState, useEffect, useRef } from 'react';
import api from '../../api';
import { swal, toastr } from '../../utils/notify';
import {
  Plus,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  Package,
  UploadCloud,
  X,
  Image as ImageIcon,
  Link2,
  Loader2
} from 'lucide-react';

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    description: '',
    image_url: '',
    sort_order: 0,
    is_active: 1
  });

  // Image Upload State
  const [uploadMode, setUploadMode] = useState('file'); // 'file' | 'url'
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const res = await api.get('/products');
      setProducts(res.data);
    } catch (err) {
      console.error('Failed to load products:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      category: '',
      description: '',
      image_url: '',
      sort_order: products.length + 1,
      is_active: 1
    });
    setSelectedFile(null);
    setPreviewUrl('');
    setUploadMode('file');
    setError('');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (p) => {
    setEditingProduct(p);
    setFormData({
      name: p.name,
      category: p.category || '',
      description: p.description || '',
      image_url: p.image_url || '',
      sort_order: p.sort_order || 0,
      is_active: p.is_active ? 1 : 0
    });
    setSelectedFile(null);
    setPreviewUrl(p.image_url || '');
    setUploadMode(p.image_url && p.image_url.startsWith('http') ? 'url' : 'file');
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
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
  };

  const handleClearImage = () => {
    setSelectedFile(null);
    setPreviewUrl('');
    setFormData((prev) => ({ ...prev, image_url: '' }));
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDelete = async (id) => {
    const product = products.find((item) => item.id === id);
    const confirmed = await swal.confirm(
      'Delete Product?',
      `Are you sure you want to delete "${product?.name || 'this product'}"? This action cannot be undone.`,
      'Yes, Delete'
    );
    if (!confirmed) return;
    try {
      await api.delete(`/products/${id}`);
      toastr.success('Product deleted successfully');
      loadProducts();
    } catch (err) {
      swal.error('Delete Failed', err.response?.data?.error || err.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      let finalImageUrl = formData.image_url;

      // If user selected a new image file, upload it to the backend first
      if (selectedFile) {
        const uploadData = new FormData();
        uploadData.append('image', selectedFile);
        const uploadRes = await api.post('/products/upload', uploadData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        finalImageUrl = uploadRes.data.image_url;
      }

      const payload = {
        name: formData.name.trim(),
        category: formData.category.trim(),
        description: formData.description.trim(),
        image_url: finalImageUrl,
        sort_order: parseInt(formData.sort_order, 10) || 0,
        is_active: formData.is_active === 1
      };

      if (editingProduct) {
        await api.put(`/products/${editingProduct.id}`, payload);
        toastr.success('Product updated successfully');
      } else {
        await api.post('/products', payload);
        toastr.success('Product created successfully');
      }
      setIsModalOpen(false);
      loadProducts();
    } catch (err) {
      const errMsg = err.response?.data?.error || err.message || 'Failed to save product';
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
          <h2 className="text-2xl font-bold text-slate-800">Pharmaceutical Products & Categories</h2>
          <p className="text-sm text-slate-500">
            Add, update, or remove medicine categories shown on the homepage and products catalog.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-white bg-teal-600 hover:bg-teal-700 shadow-md shadow-teal-600/20 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product</span>
        </button>
      </div>

      {message && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-sm flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{message}</span>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50 border-b border-slate-100 text-xs uppercase font-bold text-slate-500">
              <tr>
                <th className="py-4 px-6">Image</th>
                <th className="py-4 px-6">Product / Category Name</th>
                <th className="py-4 px-6">Category Type</th>
                <th className="py-4 px-6">Sort Order</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan="6" className="py-10 text-center text-slate-400">Loading products...</td>
                </tr>
              ) : products.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-10 text-center text-slate-400">No products found. Click "Add New Product" to create one.</td>
                </tr>
              ) : (
                products.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-6">
                      <div className="w-14 h-14 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0 flex items-center justify-center">
                        {p.image_url ? (
                          <img
                            src={p.image_url}
                            alt={p.name}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.target.src = 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=150&q=80';
                            }}
                          />
                        ) : (
                          <Package className="w-6 h-6 text-slate-300" />
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-6 font-bold text-slate-800">
                      {p.name}
                      {p.description && (
                        <p className="text-xs font-normal text-slate-400 line-clamp-1 mt-0.5">{p.description}</p>
                      )}
                    </td>
                    <td className="py-3 px-6">
                      <span className="px-2.5 py-1 rounded-md bg-teal-50 text-teal-700 text-xs font-semibold">
                        {p.category || 'General'}
                      </span>
                    </td>
                    <td className="py-3 px-6 font-semibold text-slate-700">
                      #{p.sort_order}
                    </td>
                    <td className="py-3 px-6">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                        p.is_active ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {p.is_active ? 'Active' : 'Hidden'}
                      </span>
                    </td>
                    <td className="py-3 px-6 text-right">
                      <div className="flex items-center justify-end gap-2">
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
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Product Modal */}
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
              {editingProduct ? 'Edit Product' : 'Add New Product'}
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              Enter product details and upload product imagery to showcase in the catalog.
            </p>

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Product Name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Product / Form Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Tablets & Capsules, Injections, Syrups"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500"
                />
              </div>

              {/* Category & Sort Order */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Category Type</label>
                  <input
                    type="text"
                    placeholder="e.g. Oral Solids, Injectables"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Sort Order</label>
                  <input
                    type="number"
                    min="0"
                    value={formData.sort_order}
                    onChange={(e) => setFormData({ ...formData, sort_order: parseInt(e.target.value, 10) || 0 })}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              {/* Product Image Upload Section */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-slate-700 uppercase">
                    Product Image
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
                        <div className="w-full h-36 bg-white rounded-xl border border-slate-200/80 p-1 flex items-center justify-center overflow-hidden">
                          <img
                            src={previewUrl}
                            alt="Product preview"
                            className="w-full h-full object-cover rounded-lg"
                          />
                        </div>
                        
                        <div className="flex items-center justify-between w-full pt-1 text-xs">
                          <span className="text-slate-500 truncate max-w-[200px]">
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
                          Click to upload product image or drag & drop
                        </p>
                        <p className="text-xs text-slate-400 mt-1">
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
                      placeholder="https://example.com/product-image.jpg"
                      value={formData.image_url}
                      onChange={(e) => {
                        const val = e.target.value;
                        setFormData({ ...formData, image_url: val });
                        setPreviewUrl(val);
                        setSelectedFile(null);
                      }}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500"
                    />
                    {previewUrl && (
                      <div className="h-28 bg-slate-50 rounded-xl border border-slate-200 p-1 flex items-center justify-center overflow-hidden">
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

              {/* Description */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Description</label>
                <textarea
                  rows="3"
                  placeholder="Details, therapeutic applications, packaging info..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500 resize-none"
                />
              </div>

              {/* Visibility Checkbox */}
              <div className="flex items-center gap-3 pt-2">
                <input
                  type="checkbox"
                  id="is_active"
                  checked={formData.is_active === 1}
                  onChange={(e) => setFormData({ ...formData, is_active: e.target.checked ? 1 : 0 })}
                  className="w-4 h-4 text-teal-600 rounded focus:ring-teal-500"
                />
                <label htmlFor="is_active" className="text-sm font-semibold text-slate-700">
                  Visible on Website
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
                  <span>{saving ? 'Saving Product...' : 'Save Product'}</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
