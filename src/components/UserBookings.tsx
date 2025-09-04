import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useBooking } from '../contexts/BookingContext';
import { Calendar, Users, Clock, CheckCircle, XCircle, Loader } from 'lucide-react';

const UserBookings: React.FC = () => {
  const { user } = useAuth();
  const { getUserBookings, packages } = useBooking();
  
  const userBookings = user ? getUserBookings(user.id) : [];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'text-green-600 bg-green-100';
      case 'rejected': return 'text-red-600 bg-red-100';
      case 'completed': return 'text-blue-600 bg-blue-100';
      default: return 'text-yellow-600 bg-yellow-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return CheckCircle;
      case 'rejected': return XCircle;
      case 'completed': return CheckCircle;
      default: return Loader;
    }
  };

  if (userBookings.length === 0) {
    return (
      <div className="text-center py-12">
        <Calendar className="h-16 w-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No bookings yet</h3>
        <p className="text-gray-600">You haven't made any booking requests yet. Start by creating your first booking!</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {userBookings.map(booking => {
        const StatusIcon = getStatusIcon(booking.status);
        const selectedPackage = booking.packageId ? packages.find(p => p.id === booking.packageId) : null;
        
        return (
          <div key={booking.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 capitalize">{booking.eventType} Event</h3>
                <p className="text-gray-600">Booking #{booking.id}</p>
              </div>
              <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${getStatusColor(booking.status)}`}>
                <StatusIcon className="h-4 w-4" />
                <span className="font-medium capitalize">{booking.status}</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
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
            </div>
            
            {selectedPackage && (
              <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-gray-900">Selected Package:</h4>
                <p className="text-gray-600">{selectedPackage.name} - ₹{selectedPackage.price} per person</p>
              </div>
            )}
            
            {booking.specialRequests && (
              <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-gray-900">Special Requests:</h4>
                <p className="text-gray-600">{booking.specialRequests}</p>
              </div>
            )}
            
            <div className="flex justify-between items-center pt-4 border-t">
              <span className="text-sm text-gray-500">
                Booked on {new Date(booking.createdAt).toLocaleDateString()}
              </span>
              <span className="text-xl font-bold text-red-700">₹{booking.totalAmount.toLocaleString()}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default UserBookings;