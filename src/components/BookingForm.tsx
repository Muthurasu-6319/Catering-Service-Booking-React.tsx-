import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useBooking } from '../contexts/BookingContext';
import { X, Calendar, Users, Clock, MessageSquare } from 'lucide-react';

interface BookingFormProps {
  onClose: () => void;
}

const BookingForm: React.FC<BookingFormProps> = ({ onClose }) => {
  const { user } = useAuth();
  const { packages, menuItems, createBooking } = useBooking();
  const [formData, setFormData] = useState({
    eventType: '',
    eventDate: '',
    eventTime: '',
    guests: '',
    packageId: '',
    menuItems: [] as string[],
    specialRequests: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    const selectedPackage = packages.find(p => p.id === formData.packageId);
    const selectedMenuItems = menuItems.filter(m => formData.menuItems.includes(m.id));
    
    const packagePrice = selectedPackage ? selectedPackage.price * parseInt(formData.guests) : 0;
    const menuPrice = selectedMenuItems.reduce((total, item) => total + (item.price * parseInt(formData.guests)), 0);
    const totalAmount = packagePrice + menuPrice;

    createBooking({
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      userPhone: user.phone,
      eventType: formData.eventType,
      eventDate: formData.eventDate,
      eventTime: formData.eventTime,
      guests: parseInt(formData.guests),
      packageId: formData.packageId || undefined,
      menuItems: formData.menuItems,
      specialRequests: formData.specialRequests,
      totalAmount
    });

    alert('Booking request submitted successfully!');
    onClose();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleMenuItemChange = (itemId: string, checked: boolean) => {
    if (checked) {
      setFormData({
        ...formData,
        menuItems: [...formData.menuItems, itemId]
      });
    } else {
      setFormData({
        ...formData,
        menuItems: formData.menuItems.filter(id => id !== itemId)
      });
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-red-700 text-white p-6 rounded-t-lg">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold font-serif">New Booking Request</h2>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Event Details */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
                <Calendar className="h-5 w-5" />
                <span>Event Details</span>
              </h3>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Event Type</label>
                <select
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-700 focus:border-transparent"
                >
                  <option value="">Select event type</option>
                  <option value="wedding">Wedding</option>
                  <option value="corporate">Corporate Event</option>
                  <option value="family">Family Function</option>
                  <option value="party">Party</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Event Date</label>
                <input
                  type="date"
                  name="eventDate"
                  value={formData.eventDate}
                  onChange={handleChange}
                  required
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-700 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Event Time</label>
                <input
                  type="time"
                  name="eventTime"
                  value={formData.eventTime}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-700 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Number of Guests</label>
                <input
                  type="number"
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  required
                  min="10"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-700 focus:border-transparent"
                  placeholder="Minimum 10 guests"
                />
              </div>
            </div>

            {/* Package Selection */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
                <Users className="h-5 w-5" />
                <span>Package Selection</span>
              </h3>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Choose Package (Optional)</label>
                <div className="space-y-2">
                  {packages.map(pkg => (
                    <label key={pkg.id} className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50">
                      <input
                        type="radio"
                        name="packageId"
                        value={pkg.id}
                        checked={formData.packageId === pkg.id}
                        onChange={handleChange}
                        className="text-red-700 focus:ring-red-700"
                      />
                      <div className="flex-1">
                        <div className="font-medium text-gray-900">{pkg.name}</div>
                        <div className="text-sm text-gray-600">₹{pkg.price} per person</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Additional Menu Items</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {menuItems.map(item => (
                <label key={item.id} className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50">
                  <input
                    type="checkbox"
                    checked={formData.menuItems.includes(item.id)}
                    onChange={(e) => handleMenuItemChange(item.id, e.target.checked)}
                    className="text-red-700 focus:ring-red-700"
                  />
                  <div className="flex-1">
                    <div className="font-medium text-gray-900">{item.name}</div>
                    <div className="text-sm text-gray-600">₹{item.price} per serving</div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Special Requests */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2 flex items-center space-x-2">
              <MessageSquare className="h-5 w-5" />
              <span>Special Requests</span>
            </h3>
            <textarea
              name="specialRequests"
              value={formData.specialRequests}
              onChange={handleChange}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-700 focus:border-transparent"
              placeholder="Any dietary restrictions, special requirements, or additional notes..."
            />
          </div>

          {/* Submit */}
          <div className="flex justify-end space-x-4 pt-6 border-t">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-red-700 text-white rounded-lg hover:bg-red-800 transition-colors"
            >
              Submit Booking Request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingForm;