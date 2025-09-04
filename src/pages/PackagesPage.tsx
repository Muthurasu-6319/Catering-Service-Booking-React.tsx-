import React from 'react';
import { Link } from 'react-router-dom';
import { useBooking } from '../contexts/BookingContext';
import { useAuth } from '../contexts/AuthContext';
import { Crown, Users, Calendar, CheckCircle } from 'lucide-react';

const PackagesPage: React.FC = () => {
  const { packages } = useBooking();
  const { isAuthenticated } = useAuth();

  const getPackageIcon = (type: string) => {
    switch (type) {
      case 'wedding': return Crown;
      case 'corporate': return Users;
      case 'family': return Calendar;
      case 'party': return CheckCircle;
      default: return Crown;
    }
  };

  const getPackageGradient = (type: string) => {
    switch (type) {
      case 'wedding': return 'from-red-500 to-pink-500';
      case 'corporate': return 'from-blue-500 to-indigo-500';
      case 'family': return 'from-green-500 to-emerald-500';
      case 'party': return 'from-orange-500 to-red-500';
      default: return 'from-red-500 to-orange-500';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 font-serif mb-4">
            Catering Packages
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose from our carefully crafted packages designed for every type of celebration
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {packages.map(pkg => {
            const IconComponent = getPackageIcon(pkg.type);
            return (
              <div key={pkg.id} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="relative">
                  <img 
                    src={pkg.image} 
                    alt={pkg.name}
                    className="w-full h-64 object-cover"
                  />
                  <div className={`absolute top-4 left-4 bg-gradient-to-r ${getPackageGradient(pkg.type)} text-white px-4 py-2 rounded-full`}>
                    <div className="flex items-center space-x-2">
                      <IconComponent className="h-5 w-5" />
                      <span className="font-semibold capitalize">{pkg.type}</span>
                    </div>
                  </div>
                </div>
                
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 font-serif mb-4">{pkg.name}</h3>
                  <p className="text-gray-600 mb-6">{pkg.description}</p>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Package Includes:</h4>
                    <ul className="space-y-2">
                      {pkg.includes.map((item, index) => (
                        <li key={index} className="flex items-center space-x-2 text-gray-600">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-3xl font-bold text-red-700">₹{pkg.price}</span>
                      <span className="text-gray-500 ml-2">per person</span>
                    </div>
                    <Link
                      to={isAuthenticated ? "/dashboard" : "/login"}
                      className="bg-red-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-800 transition-colors"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Custom Package CTA */}
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl p-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 font-serif mb-4">Need a Custom Package?</h2>
          <p className="text-lg text-gray-800 mb-6 max-w-2xl mx-auto">
            Every event is unique. Let us create a personalized catering experience tailored to your specific needs and preferences
          </p>
          <Link
            to="/contact"
            className="inline-block bg-red-700 text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-red-800 transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PackagesPage;