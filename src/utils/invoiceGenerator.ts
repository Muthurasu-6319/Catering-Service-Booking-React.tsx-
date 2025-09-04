import jsPDF from 'jspdf';
import { Booking, Invoice } from '../contexts/BookingContext';

export const generatePDF = (invoice: Invoice, booking: Booking) => {
  const doc = new jsPDF();
  
  // Header
  doc.setFontSize(20);
  doc.text('Hari Raj Catering', 20, 30);
  doc.setFontSize(12);
  doc.text('Authentic Indian Catering Services', 20, 40);
  doc.text('Phone: +91-9876543210 | Email: info@harirajcatering.com', 20, 50);
  
  // Invoice Details
  doc.setFontSize(16);
  doc.text('INVOICE', 20, 70);
  doc.setFontSize(12);
  doc.text(`Invoice #: ${invoice.id}`, 20, 85);
  doc.text(`Date: ${new Date(invoice.generatedAt).toLocaleDateString()}`, 20, 95);
  doc.text(`Due Date: ${new Date(invoice.dueDate).toLocaleDateString()}`, 20, 105);
  
  // Customer Details
  doc.text('Bill To:', 20, 125);
  doc.text(booking.userName, 20, 135);
  doc.text(booking.userEmail, 20, 145);
  doc.text(booking.userPhone, 20, 155);
  
  // Event Details
  doc.text('Event Details:', 20, 175);
  doc.text(`Event Type: ${booking.eventType}`, 20, 185);
  doc.text(`Date: ${new Date(booking.eventDate).toLocaleDateString()}`, 20, 195);
  doc.text(`Time: ${booking.eventTime}`, 20, 205);
  doc.text(`Guests: ${booking.guests}`, 20, 215);
  
  // Amount
  doc.setFontSize(14);
  doc.text(`Total Amount: ₹${invoice.amount.toLocaleString()}`, 20, 240);
  
  // Footer
  doc.setFontSize(10);
  doc.text('Thank you for choosing Hari Raj Catering!', 20, 270);
  
  doc.save(`invoice-${invoice.id}.pdf`);
};

export const generateWordDoc = (invoice: Invoice, booking: Booking) => {
  const content = `
HARI RAJ CATERING
Authentic Indian Catering Services
Phone: +91-9876543210 | Email: info@harirajcatering.com

INVOICE

Invoice #: ${invoice.id}
Date: ${new Date(invoice.generatedAt).toLocaleDateString()}
Due Date: ${new Date(invoice.dueDate).toLocaleDateString()}

Bill To:
${booking.userName}
${booking.userEmail}
${booking.userPhone}

Event Details:
Event Type: ${booking.eventType}
Date: ${new Date(booking.eventDate).toLocaleDateString()}
Time: ${booking.eventTime}
Guests: ${booking.guests}

Total Amount: ₹${invoice.amount.toLocaleString()}

Thank you for choosing Hari Raj Catering!
  `;

  const blob = new Blob([content], { type: 'application/msword' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `invoice-${invoice.id}.doc`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};