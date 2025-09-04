import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface MenuItem {
  id: string;
  name: string;
  category: 'veg' | 'non-veg' | 'vegan' | 'jain';
  price: number;
  description: string;
  image: string;
}

export interface Package {
  id: string;
  name: string;
  type: 'wedding' | 'corporate' | 'family' | 'party';
  price: number;
  description: string;
  includes: string[];
  image: string;
}

export interface Booking {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  eventType: string;
  eventDate: string;
  eventTime: string;
  guests: number;
  packageId?: string;
  menuItems: string[];
  specialRequests: string;
  status: 'pending' | 'approved' | 'rejected' | 'completed';
  totalAmount: number;
  createdAt: string;
}

export interface Invoice {
  id: string;
  bookingId: string;
  amount: number;
  status: 'pending' | 'paid';
  generatedAt: string;
  dueDate: string;
}

interface BookingContextType {
  menuItems: MenuItem[];
  packages: Package[];
  bookings: Booking[];
  invoices: Invoice[];
  addMenuItem: (item: Omit<MenuItem, 'id'>) => void;
  updateMenuItem: (id: string, item: Partial<MenuItem>) => void;
  deleteMenuItem: (id: string) => void;
  addPackage: (pkg: Omit<Package, 'id'>) => void;
  updatePackage: (id: string, pkg: Partial<Package>) => void;
  deletePackage: (id: string) => void;
  createBooking: (booking: Omit<Booking, 'id' | 'createdAt' | 'status'>) => void;
  updateBookingStatus: (id: string, status: Booking['status']) => void;
  generateInvoice: (bookingId: string) => void;
  getUserBookings: (userId: string) => Booking[];
  getUserInvoices: (userId: string) => Invoice[];
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (context === undefined) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};

export const BookingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([
    {
      id: '1',
      name: 'Butter Chicken',
      category: 'non-veg',
      price: 350,
      description: 'Creamy tomato-based curry with tender chicken pieces',
      image: 'https://images.pexels.com/photos/5949895/pexels-photo-5949895.jpeg'
    },
    {
      id: '2',
      name: 'Paneer Makhani',
      category: 'veg',
      price: 280,
      description: 'Rich cottage cheese curry in creamy tomato gravy',
      image: 'https://images.pexels.com/photos/4676409/pexels-photo-4676409.jpeg'
    },
    {
      id: '3',
      name: 'Biryani',
      category: 'non-veg',
      price: 420,
      description: 'Aromatic basmati rice with spiced meat',
      image: 'https://images.pexels.com/photos/12737866/pexels-photo-12737866.jpeg'
    },
    {
      id: '4',
      name: 'Dal Tadka',
      category: 'vegan',
      price: 180,
      description: 'Yellow lentils tempered with cumin and herbs',
      image: 'https://images.pexels.com/photos/5949893/pexels-photo-5949893.jpeg'
    }
  ]);

  const [packages, setPackages] = useState<Package[]>([
    {
      id: '1',
      name: 'Royal Wedding Package',
      type: 'wedding',
      price: 1500,
      description: 'Complete wedding feast for your special day',
      includes: ['Multi-course meal', 'Live counters', 'Dessert station', 'Service staff'],
      image: 'https://images.pexels.com/photos/1071883/pexels-photo-1071883.jpeg'
    },
    {
      id: '2',
      name: 'Corporate Lunch',
      type: 'corporate',
      price: 450,
      description: 'Professional catering for business events',
      includes: ['Buffet setup', 'Multiple cuisines', 'Service staff', 'Clean-up'],
      image: 'https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg'
    }
  ]);

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);

  const addMenuItem = (item: Omit<MenuItem, 'id'>) => {
    const newItem = { ...item, id: Date.now().toString() };
    setMenuItems(prev => [...prev, newItem]);
  };

  const updateMenuItem = (id: string, item: Partial<MenuItem>) => {
    setMenuItems(prev => prev.map(m => m.id === id ? { ...m, ...item } : m));
  };

  const deleteMenuItem = (id: string) => {
    setMenuItems(prev => prev.filter(m => m.id !== id));
  };

  const addPackage = (pkg: Omit<Package, 'id'>) => {
    const newPackage = { ...pkg, id: Date.now().toString() };
    setPackages(prev => [...prev, newPackage]);
  };

  const updatePackage = (id: string, pkg: Partial<Package>) => {
    setPackages(prev => prev.map(p => p.id === id ? { ...p, ...pkg } : p));
  };

  const deletePackage = (id: string) => {
    setPackages(prev => prev.filter(p => p.id !== id));
  };

  const createBooking = (booking: Omit<Booking, 'id' | 'createdAt' | 'status'>) => {
    const newBooking = {
      ...booking,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      status: 'pending' as const
    };
    setBookings(prev => [...prev, newBooking]);
  };

  const updateBookingStatus = (id: string, status: Booking['status']) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b));
    
    // Auto-generate invoice when booking is approved
    if (status === 'approved') {
      const booking = bookings.find(b => b.id === id);
      if (booking) {
        generateInvoice(id);
      }
    }
  };

  const generateInvoice = (bookingId: string) => {
    const booking = bookings.find(b => b.id === bookingId);
    if (booking) {
      const newInvoice: Invoice = {
        id: Date.now().toString(),
        bookingId,
        amount: booking.totalAmount,
        status: 'pending',
        generatedAt: new Date().toISOString(),
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
      };
      setInvoices(prev => [...prev, newInvoice]);
    }
  };

  const getUserBookings = (userId: string) => {
    return bookings.filter(b => b.userId === userId);
  };

  const getUserInvoices = (userId: string) => {
    const userBookings = getUserBookings(userId);
    return invoices.filter(i => userBookings.some(b => b.id === i.bookingId));
  };

  const value = {
    menuItems,
    packages,
    bookings,
    invoices,
    addMenuItem,
    updateMenuItem,
    deleteMenuItem,
    addPackage,
    updatePackage,
    deletePackage,
    createBooking,
    updateBookingStatus,
    generateInvoice,
    getUserBookings,
    getUserInvoices
  };

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
};