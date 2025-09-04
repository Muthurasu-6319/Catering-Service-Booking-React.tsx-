import React, { useState } from 'react';
import { useBooking } from '../contexts/BookingContext';
import { Plus, Edit, Trash2, Save, X } from 'lucide-react';

const AdminPackages: React.FC = () => {
  const { packages, addPackage, updatePackage, deletePackage } = useBooking();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    type: 'wedding' as 'wedding' | 'corporate' | 'family' | 'party',
    price: '',
    description: '',
    includes: '',
    image: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const packageData = {
      name: formData.name,
      type: formData.type,
      price: parseInt(formData.price),
      description: formData.description,
      includes: formData.includes.split(',').map(item => item.trim()),
      image: formData.image || 'https://images.pexels.com/photos/1071883/pexels-photo-1071883.jpeg'
    };

    if (editingId) {
      updatePackage(editingId, packageData);
      setEditingId(null);
    } else {
      addPackage(packageData);
    }
    
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: '',
      type: 'wedding',
      price: '',
      description: '',
      includes: '',
      image: ''
    });
    setShowForm(false);
    setEditingId(null);
  };

  const handleEdit = (pkg: any) => {
    setFormData({
      name: pkg.name,
      type: pkg.type,
      price: pkg.price.toString(),
      description: pkg.description,
      includes: pkg.includes.join(', '),
      image: pkg.image
    });
    setEditingId(pkg.id);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this package?')) {
      deletePackage(id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900 font-serif">Package Management</h2>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center space-x-2 bg-red-700 text-white px-4 py-2 rounded-lg hover:bg-red-800 transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>Add Package</span>
        </button>
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              {editingId ? 'Edit Package' : 'Add New Package'}
            </h3>
            <button
              onClick={resetForm}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Package Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-700 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Package Type</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value as any})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-700 focus:border-transparent"
              >
                <option value="wedding">Wedding</option>
                <option value="corporate">Corporate</option>
                <option value="family">Family</option>
                <option value="party">Party</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Price per Person (₹)</label>
              <input
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({...formData, price: e.target.value})}
                required
                min="1"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-700 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
              <input
                type="url"
                value={formData.image}
                onChange={(e) => setFormData({...formData, image: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-700 focus:border-transparent"
                placeholder="https://images.pexels.com/..."
              />
            </div>
            
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                required
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-700 focus:border-transparent"
              />
            </div>
            
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Includes (comma-separated)</label>
              <input
                type="text"
                value={formData.includes}
                onChange={(e) => setFormData({...formData, includes: e.target.value})}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-700 focus:border-transparent"
                placeholder="Multi-course meal, Live counters, Service staff"
              />
            </div>
            
            <div className="md:col-span-2 flex justify-end space-x-3">
              <button
                type="button"
                onClick={resetForm}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex items-center space-x-2 bg-red-700 text-white px-4 py-2 rounded-lg hover:bg-red-800 transition-colors"
              >
                <Save className="h-4 w-4" />
                <span>{editingId ? 'Update' : 'Add'} Package</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Packages List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {packages.map(pkg => (
          <div key={pkg.id} className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition-shadow">
            <img 
              src={pkg.image} 
              alt={pkg.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold text-gray-900">{pkg.name}</h3>
                <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium capitalize">
                  {pkg.type}
                </span>
              </div>
              <p className="text-gray-600 mb-4">{pkg.description}</p>
              
              <div className="mb-4">
                <h4 className="font-medium text-gray-900 mb-2">Includes:</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  {pkg.includes.map((item, index) => (
                    <li key={index}>• {item}</li>
                  ))}
                </ul>
              </div>
              
              <div className="flex items-center justify-between pt-4 border-t">
                <span className="text-xl font-bold text-red-700">₹{pkg.price}/person</span>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEdit(pkg)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(pkg.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminPackages;