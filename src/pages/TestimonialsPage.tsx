import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Quote } from 'lucide-react';

const TestimonialsPage: React.FC = () => {
  const testimonials = [
    {
      id: '1',
      name: 'Priya Sharma',
      event: 'Wedding Celebration',
      rating: 5,
      comment: 'Hari Raj Catering made our wedding absolutely perfect! The food was delicious and the service was impeccable. All our guests are still talking about the amazing flavors.',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg'
    },
    {
      id: '2',
      name: 'Rajesh Kumar',
      event: 'Corporate Event',
      rating: 5,
      comment: 'Professional service and outstanding food quality. They handled our 500-person corporate event flawlessly. Highly recommended for business functions.',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg'
    },
    {
      id: '3',
      name: 'Meera Patel',
      event: 'Family Gathering',
      rating: 5,
      comment: 'The authentic taste of home! Every dish was prepared to perfection. The team was courteous and the presentation was beautiful.',
      image: 'https://images.pexels.com/photos/1239288/pexels-photo-1239288.jpeg'
    },
    {
      id: '4',
      name: 'Amit Singh',
      event: 'Birthday Party',
      rating: 5,
      comment: 'Exceeded all expectations! The variety of dishes and the quality of service made our celebration memorable. Thank you for the wonderful experience.',
      image: 'https://images.pexels.com/photos/1222270/pexels-photo-1222270.jpeg'
    },
    {
      id: '5',
      name: 'Kavita Reddy',
      event: 'Housewarming',
      rating: 5,
      comment: 'From the initial consultation to the final cleanup, everything was handled professionally. The food was fresh, flavorful, and beautifully presented.',
      image: 'https://images.pexels.com/photos/1239289/pexels-photo-1239289.jpeg'
    },
    {
      id: '6',
      name: 'Suresh Gupta',
      event: 'Anniversary Celebration',
      rating: 5,
      comment: 'Outstanding catering service! They accommodated all our dietary requirements and special requests. The guests loved every single dish.',
      image: 'https://images.pexels.com/photos/1222272/pexels-photo-1222272.jpeg'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 font-serif mb-4">
            Customer Testimonials
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Hear what our valued customers have to say about their catering experience with us
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="text-center">
            <div className="text-4xl font-bold text-red-700 mb-2">500+</div>
            <div className="text-gray-600">Happy Customers</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-red-700 mb-2">25+</div>
            <div className="text-gray-600">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-red-700 mb-2">5000+</div>
            <div className="text-gray-600">Events Catered</div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map(testimonial => (
            <div key={testimonial.id} className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-4">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h3 className="font-semibold text-gray-900">{testimonial.name}</h3>
                  <p className="text-sm text-gray-600">{testimonial.event}</p>
                </div>
              </div>
              
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              
              <div className="relative">
                <Quote className="h-8 w-8 text-red-200 absolute -top-2 -left-2" />
                <p className="text-gray-700 italic leading-relaxed pl-6">
                  {testimonial.comment}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 bg-gradient-to-r from-red-700 to-orange-600 rounded-lg p-8 text-center text-white">
          <h2 className="text-3xl font-bold font-serif mb-4">Join Our Happy Customers</h2>
          <p className="text-lg mb-6 max-w-2xl mx-auto">
            Let us create an unforgettable culinary experience for your next event
          </p>
          <Link
            to="/packages"
            className="inline-block bg-yellow-500 text-black px-8 py-3 rounded-lg font-semibold text-lg hover:bg-yellow-400 transition-colors"
          >
            Book Your Event
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TestimonialsPage;