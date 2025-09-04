import React from 'react';
import { useBooking } from '../contexts/BookingContext';
import { Calendar, Users, Clock, CheckCircle, XCircle, Eye } from 'lucide-react';

const AdminBookings: React.FC = () => {
  const { bookings, updateBookingStatus, packages } = useBooking();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'text-green-600 bg-green-100';
      case 'rejected': return 'text-red-600 bg-red-100';
      case 'completed': return 'text-blue-600 bg-blue-100';
      default: return 'text-yellow-600 bg-yellow-100';
    }
  };

  const handleStatusChange = (bookingId: string, newStatus: 'approved' | 'rejected') => {
    updateBookingStatus(bookingId, newStatus);
  };

  if (bookings.length === 0) {
    return (
      <div className="text-center py-12">
        <Calendar className="h-16 w-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No bookings yet</h3>
        <p className="text-gray-600">Booking requests will appear here when customers submit them.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {bookings.map(booking => {
        const selectedPackage = booking.packageId ? packages.find(p => p.id === booking.packageId) : null;
        
        return (
          <div key={booking.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 capitalize">{booking.eventType} Event</h3>
                <p className="text-gray-600">Customer: {booking.userName}</p>
                <p className="text-gray-600">Booking #{booking.id}</p>
              </div>
              <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${getStatusColor(booking.status)} mt-2 lg:mt-0`}>
                <span className="font-medium capitalize">{booking.status}</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <div className="flex items-center space-x-2 text-gray-600">
                <Calendar className="h-4 w-4" />
                <span>{new Date(booking.eventDate).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <Clock className="h-4 w-4" />
                <span>{booking.eventTime}</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <Users className="h-4 w-4" />
                <span>{booking.guests} guests</span>
              </div>
              <div className="text-gray-600">
                <span className="font-medium">₹{booking.totalAmount.toLocaleString()}</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Customer Details:</h4>
                <div className="space-y-1 text-gray-600">
                  <p>Email: {booking.userEmail}</p>
                  <p>Phone: {booking.userPhone}</p>
                </div>
              </div>
              
              {selectedPackage && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Selected Package:</h4>
                  <p className="text-gray-600">{selectedPackage.name} - ₹{selectedPackage.price} per person</p>
                </div>
              )}
            </div>
            
            {booking.specialRequests && (
              <div className="mb-6 p-3 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">Special Requests:</h4>
                <p className="text-gray-600">{booking.specialRequests}</p>
              </div>
            )}
            
            {booking.status === 'pending' && (
              <div className="flex space-x-3 pt-4 border-t">
                <button
                  onClick={() => handleStatusChange(booking.id, 'approved')}
                  className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                >
                  <CheckCircle className="h-4 w-4" />
                  <span>Approve</span>
                </button>
                <button
                  onClick={() => handleStatusChange(booking.id, 'rejected')}
                  className="flex items-center space-x-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                >
                  <XCircle className="h-4 w-4" />
                  <span>Reject</span>
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default AdminBookings;