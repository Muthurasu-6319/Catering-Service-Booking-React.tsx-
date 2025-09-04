import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Users, Award, Phone } from 'lucide-react';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-red-900 via-red-800 to-orange-600 text-white">
        <div className="absolute inset-0 bg-black opacity-30"></div>
        <div 
          className="relative h-screen flex items-center justify-center"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-red-900/80 via-red-800/70 to-orange-600/80"></div>
          <div className="relative text-center px-4 max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-bold font-serif mb-6 bg-gradient-to-r from-yellow-400 to-orange-300 bg-clip-text text-transparent">
              Authentic Flavors for Every Occasion
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-100 max-w-2xl mx-auto leading-relaxed">
              Experience the richness of traditional Indian cuisine crafted with love and served with excellence
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/packages"
                className="bg-yellow-500 text-black px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-400 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Book Catering
              </Link>
              <Link
                to="/menu"
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-red-800 transition-all duration-300 transform hover:scale-105"
              >
                View Menu
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 font-serif mb-4">Why Choose Hari Raj Catering?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We bring authentic Indian flavors to your special moments with unmatched quality and service
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-8 w-8 text-red-700" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">25+ Years Experience</h3>
              <p className="text-gray-600">Trusted by thousands of families for their most important celebrations</p>
            </div>
            
            <div className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow">
              <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-yellow-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Expert Chefs</h3>
              <p className="text-gray-600">Experienced culinary masters specializing in authentic Indian cuisine</p>
            </div>
            
            <div className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Quality Assured</h3>
              <p className="text-gray-600">Fresh ingredients and traditional recipes for unforgettable taste</p>
            </div>
          </div>
        </div>
      </section>

      {/* Specialties Section */}
      <section className="py-16 bg-gradient-to-r from-orange-50 to-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 font-serif mb-4">Our Specialties</h2>
            <p className="text-xl text-gray-600">Discover our signature dishes loved by thousands</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                name: 'North Indian',
                image: 'https://images.pexels.com/photos/5949895/pexels-photo-5949895.jpeg',
                description: 'Rich curries, naans, and kebabs'
              },
              {
                name: 'South Indian',
                image: 'https://images.pexels.com/photos/5949893/pexels-photo-5949893.jpeg',
                description: 'Dosas, sambar, and coconut curries'
              },
              {
                name: 'Street Food',
                image: 'https://images.pexels.com/photos/4676409/pexels-photo-4676409.jpeg',
                description: 'Chaats, pani puri, and snacks'
              },
              {
                name: 'Sweets & Desserts',
                image: 'https://images.pexels.com/photos/12737866/pexels-photo-12737866.jpeg',
                description: 'Traditional mithai and desserts'
              }
            ].map((specialty, index) => (
              <div key={index} className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <img 
                  src={specialty.image} 
                  alt={specialty.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{specialty.name}</h3>
                  <p className="text-gray-600 text-sm">{specialty.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-red-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold font-serif mb-4">Ready to Book Your Event?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Let us make your special occasion unforgettable with our authentic Indian catering services
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/packages"
              className="bg-yellow-500 text-black px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-400 transition-all duration-300 transform hover:scale-105"
            >
              View Packages
            </Link>
            <a
              href="tel:+919876543210"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-red-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
            >
              <Phone className="h-5 w-5" />
              <span>Call Now</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;