import React from 'react';
import { useBooking } from '../contexts/BookingContext';
import { FileText, Download, Eye, CreditCard } from 'lucide-react';
import { generatePDF, generateWordDoc } from '../utils/invoiceGenerator';

const AdminInvoices: React.FC = () => {
  const { invoices, bookings } = useBooking();

  const getInvoiceBooking = (bookingId: string) => {
    return bookings.find(b => b.id === bookingId);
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

  if (invoices.length === 0) {
    return (
      <div className="text-center py-12">
        <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No invoices generated</h3>
        <p className="text-gray-600">Invoices will be automatically generated when bookings are approved.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900 font-serif">Invoice Management</h2>
      </div>

      <div className="space-y-4">
        {invoices.map(invoice => {
          const booking = getInvoiceBooking(invoice.bookingId);
          if (!booking) return null;
          
          return (
            <div key={invoice.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Invoice #{invoice.id}</h3>
                  <p className="text-gray-600">Customer: {booking.userName}</p>
                  <p className="text-gray-600 capitalize">{booking.eventType} Event</p>
                </div>
                <div className={`flex items-center space-x-2 px-3 py-1 rounded-full mt-2 lg:mt-0 ${
                  invoice.status === 'paid' ? 'text-green-600 bg-green-100' : 'text-yellow-600 bg-yellow-100'
                }`}>
                  <CreditCard className="h-4 w-4" />
                  <span className="font-medium capitalize">{invoice.status}</span>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <h4 className="font-medium text-gray-900">Event Date:</h4>
                  <p className="text-gray-600">{new Date(booking.eventDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Generated:</h4>
                  <p className="text-gray-600">{new Date(invoice.generatedAt).toLocaleDateString()}</p>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Due Date:</h4>
                  <p className="text-gray-600">{new Date(invoice.dueDate).toLocaleDateString()}</p>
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
    </div>
  );
};

export default AdminInvoices;