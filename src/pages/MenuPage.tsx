import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useBooking } from '../contexts/BookingContext';
import { Leaf, Fish, Sprout, Star } from 'lucide-react';

const MenuPage: React.FC = () => {
  const { menuItems } = useBooking();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { key: 'all', label: 'All Items', icon: Star },
    { key: 'veg', label: 'Vegetarian', icon: Leaf },
    { key: 'non-veg', label: 'Non-Vegetarian', icon: Fish },
    { key: 'vegan', label: 'Vegan', icon: Sprout },
    { key: 'jain', label: 'Jain-Friendly', icon: Leaf }
  ];

  const filteredItems = selectedCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'veg': return 'bg-green-100 text-green-800';
      case 'non-veg': return 'bg-red-100 text-red-800';
      case 'vegan': return 'bg-emerald-100 text-emerald-800';
      case 'jain': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 font-serif mb-4">
            Our Delicious Menu
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our wide range of authentic Indian dishes, prepared with traditional recipes and fresh ingredients
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(category => {
            const IconComponent = category.icon;
            return (
              <button
                key={category.key}
                onClick={() => setSelectedCategory(category.key)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category.key
                    ? 'bg-red-700 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-red-50 hover:text-red-700 shadow'
                }`}
              >
                <IconComponent className="h-5 w-5" />
                <span>{category.label}</span>
              </button>
            );
          })}
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map(item => (
            <div key={item.id} className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <img 
                src={item.image} 
                alt={item.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(item.category)}`}>
                    {item.category}
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-4">{item.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-red-700">₹{item.price}</span>
                  <span className="text-sm text-gray-500">per serving</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 bg-gradient-to-r from-red-700 to-orange-600 rounded-lg p-8 text-center text-white">
          <h2 className="text-3xl font-bold font-serif mb-4">Ready to Order?</h2>
          <p className="text-lg mb-6 opacity-90">
            Customize your menu and book our catering services for your next event
          </p>
          <Link
            to="/packages"
            className="inline-block bg-yellow-500 text-black px-8 py-3 rounded-lg font-semibold text-lg hover:bg-yellow-400 transition-all duration-300 transform hover:scale-105"
          >
            Choose Package
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MenuPage;