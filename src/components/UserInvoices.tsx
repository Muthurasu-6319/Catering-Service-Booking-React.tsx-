import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useBooking } from '../contexts/BookingContext';
import { Download, FileText, CreditCard } from 'lucide-react';
import { generatePDF, generateWordDoc } from '../utils/invoiceGenerator';

const UserInvoices: React.FC = () => {
  const { user } = useAuth();
  const { getUserInvoices, getUserBookings } = useBooking();
  
  const userInvoices = user ? getUserInvoices(user.id) : [];
  const userBookings = user ? getUserBookings(user.id) : [];

  const getInvoiceBooking = (invoiceBookingId: string) => {
    return userBookings.find(b => b.id === invoiceBookingId);
  };

  const handleDownloadPDF = (invoice: any) => {
    const booking = getInvoiceBooking(invoice.bookingId);
    if (booking) {
      generatePDF(invoice, booking);
    }
  };

  const handleDownloadWord = (invoice: any) => {
    const booking = getInvoiceBooking(invoice.bookingId);
    if (booking) {
      generateWordDoc(invoice, booking);
    }
  };

  if (userInvoices.length === 0) {
    return (
      <div className="text-center py-12">
        <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No invoices yet</h3>
        <p className="text-gray-600">Invoices will appear here once your bookings are approved.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {userInvoices.map(invoice => {
        const booking = getInvoiceBooking(invoice.bookingId);
        if (!booking) return null;
        
        return (
          <div key={invoice.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Invoice #{invoice.id}</h3>
                <p className="text-gray-600 capitalize">{booking.eventType} Event</p>
              </div>
              <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${
                invoice.status === 'paid' ? 'text-green-600 bg-green-100' : 'text-yellow-600 bg-yellow-100'
              }`}>
                <CreditCard className="h-4 w-4" />
                <span className="font-medium capitalize">{invoice.status}</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h4 className="font-medium text-gray-900">Event Details:</h4>
                <p className="text-gray-600">{new Date(booking.eventDate).toLocaleDateString()} at {booking.eventTime}</p>
                <p className="text-gray-600">{booking.guests} guests</p>
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Invoice Details:</h4>
                <p className="text-gray-600">Generated: {new Date(invoice.generatedAt).toLocaleDateString()}</p>
                <p className="text-gray-600">Due: {new Date(invoice.dueDate).toLocaleDateString()}</p>
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center pt-4 border-t">
              <span className="text-2xl font-bold text-red-700 mb-4 md:mb-0">₹{invoice.amount.toLocaleString()}</span>
              <div className="flex space-x-3">
                <button
                  onClick={() => handleDownloadPDF(invoice)}
                  className="flex items-center space-x-2 bg-red-700 text-white px-4 py-2 rounded-lg hover:bg-red-800 transition-colors"
                >
                  <Download className="h-4 w-4" />
                  <span>PDF</span>
                </button>
                <button
                  onClick={() => handleDownloadWord(invoice)}
                  className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Download className="h-4 w-4" />
                  <span>Word</span>
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default UserInvoices;