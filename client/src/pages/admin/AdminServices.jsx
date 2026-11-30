import React, { useState, useEffect } from 'react';
import api from '../../api';
import { swal, toastr } from '../../utils/notify';
import { 
  Plus, 
  Edit, 
  Trash2, 
  CheckCircle2, 
  Truck, 
  Building2, 
  Boxes, 
  Clock, 
  HeartHandshake, 
  Package, 
  Activity 
} from 'lucide-react';

export default function AdminServices() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    icon_name: 'Truck',
    sort_order: 0
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const iconOptions = [
    { label: 'Truck (Distribution)', value: 'Truck', icon: Truck },
    { label: 'Building (Wholesale)', value: 'Building2', icon: Building2 },
    { label: 'Boxes (Supply Chain)', value: 'Boxes', icon: Boxes },
    { label: 'Clock (Timely Delivery)', value: 'Clock', icon: Clock },
    { label: 'Heart Handshake (Support)', value: 'HeartHandshake', icon: HeartHandshake },
    { label: 'Package (General)', value: 'Package', icon: Package },
    { label: 'Activity (Healthcare)', value: 'Activity', icon: Activity },
  ];

  const iconMap = {
    'Truck': Truck,
    'Building2': Building2,
    'Boxes': Boxes,
    'Clock': Clock,
    'HeartHandshake': HeartHandshake,
    'Package': Package,
    'Activity': Activity,
  };

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      setLoading(true);
      const res = await api.get('/services');
      setServices(res.data);
    } catch (err) {
      console.error('Failed to load services:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAdd = () => {
    setEditingService(null);
    setFormData({
      title: '',
      description: '',
      icon_name: 'Truck',
      sort_order: services.length + 1
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (s) => {
    setEditingService(s);
    setFormData({
      title: s.title,
      description: s.description || '',
      icon_name: s.icon_name || 'Truck',
      sort_order: s.sort_order || 0
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    const service = services.find((s) => s.id === id);
    const confirmed = await swal.confirm(
      'Delete Service?',
      `Are you sure you want to delete "${service?.title || 'this service'}"? This action cannot be undone.`,
      'Yes, Delete'
    );
    if (!confirmed) return;
    try {
      await api.delete(`/services/${id}`);
      toastr.success('Service deleted successfully');
      loadServices();
    } catch (err) {
      swal.error('Delete Failed', err.response?.data?.error || err.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingService) {
        await api.put(`/services/${editingService.id}`, formData);
        toastr.success('Service updated successfully');
      } else {
        await api.post('/services', formData);
        toastr.success('Service created successfully');
      }
      setIsModalOpen(false);
      loadServices();
    } catch (err) {
      const errMsg = err.response?.data?.error || err.message || 'Failed to save service';
      swal.error('Save Failed', errMsg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Healthcare Logistics Services</h2>
          <p className="text-sm text-slate-500">
            Manage distribution capabilities and services shown in the "Our Services" section.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-white bg-teal-600 hover:bg-teal-700 shadow-md shadow-teal-600/20 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Service</span>
        </button>
      </div>

      {message && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-sm flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{message}</span>
        </div>
      )}

      {/* Grid of Services */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full py-8 text-center text-slate-400">Loading services...</div>
        ) : services.length === 0 ? (
          <div className="col-span-full py-8 text-center text-slate-400">No services found. Click "Add New Service".</div>
        ) : (
          services.map((s) => {
            const IconComp = iconMap[s.icon_name] || Package;

            return (
              <div
                key={s.id}
                className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold text-slate-400 bg-slate-50 px-2.5 py-1 rounded-md">
                      #{s.sort_order}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-slate-800 mb-2">{s.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {s.description || 'Comprehensive distribution and support service.'}
                  </p>
                </div>

                <div className="flex items-center justify-end gap-2 pt-4 mt-4 border-t border-slate-100">
                  <button
                    onClick={() => handleOpenEdit(s)}
                    className="p-2 rounded-lg text-slate-500 hover:text-teal-600 hover:bg-teal-50 transition-colors cursor-pointer"
                    title="Edit"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(s.id)}
                    className="p-2 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-100 relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center font-bold text-lg cursor-pointer"
            >
              ✕
            </button>

            <h3 className="text-xl font-bold text-slate-800 mb-6">
              {editingService ? 'Edit Service' : 'Add New Service'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Service Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Cold-Chain Logistics"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Service Icon</label>
                <select
                  value={formData.icon_name}
                  onChange={(e) => setFormData({ ...formData, icon_name: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500"
                >
                  {iconOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Sort Order</label>
                <input
                  type="number"
                  value={formData.sort_order}
                  onChange={(e) => setFormData({ ...formData, sort_order: parseInt(e.target.value, 10) || 0 })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Description</label>
                <textarea
                  rows="3"
                  placeholder="Service highlights, specifications, or coverage..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500 resize-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-full text-sm font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 rounded-full text-sm font-bold text-white bg-teal-600 hover:bg-teal-700 shadow-md cursor-pointer disabled:opacity-50"
                >
                  {saving ? 'Saving...' : 'Save Service'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
