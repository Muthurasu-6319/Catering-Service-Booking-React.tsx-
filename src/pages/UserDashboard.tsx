import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useBooking } from '../contexts/BookingContext';
import BookingForm from '../components/BookingForm';
import UserBookings from '../components/UserBookings';
import UserInvoices from '../components/UserInvoices';
import UserProfile from '../components/UserProfile';
import { Calendar, FileText, User, Plus } from 'lucide-react';

const UserDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('bookings');
  const [showBookingForm, setShowBookingForm] = useState(false);
  const { user } = useAuth();

  const tabs = [
    { key: 'bookings', label: 'My Bookings', icon: Calendar },
    { key: 'invoices', label: 'My Invoices', icon: FileText },
    { key: 'profile', label: 'Profile', icon: User }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 font-serif">
                Welcome back, {user?.name}!
              </h1>
              <p className="text-gray-600 mt-1">Manage your catering bookings and view invoices</p>
            </div>
            <button
              onClick={() => setShowBookingForm(true)}
              className="mt-4 md:mt-0 bg-red-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-800 transition-colors flex items-center space-x-2"
            >
              <Plus className="h-5 w-5" />
              <span>New Booking</span>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {tabs.map(tab => {
                const IconComponent = tab.icon;
                return (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`flex items-center space-x-2 py-4 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === tab.key
                        ? 'border-red-700 text-red-700'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <IconComponent className="h-5 w-5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
          
          <div className="p-6">
            {activeTab === 'bookings' && <UserBookings />}
            {activeTab === 'invoices' && <UserInvoices />}
            {activeTab === 'profile' && <UserProfile />}
          </div>
        </div>

        {/* Booking Form Modal */}
        {showBookingForm && (
          <BookingForm onClose={() => setShowBookingForm(false)} />
        )}
      </div>
    </div>
  );
};

export default UserDashboard;