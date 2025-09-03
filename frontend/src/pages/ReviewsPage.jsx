import React, { useState } from 'react';
import { Star, Quote, ThumbsUp, Filter, GraduationCap, Briefcase } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';

const ReviewsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const reviews = [
    {
      id: 1,
      name: "Saman Kumara",
      role: "Software Developer at WSO2",
      program: "Full Stack Web Development",
      rating: 5,
      date: "February 2025",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      review: "CISL completely transformed my career. The combination of practical coding and legal knowledge gave me a unique edge. I landed a job at WSO2 within 3 months of completing the program. The instructors are industry experts who really care about student success.",
      category: "software",
      salary: "Rs. 120,000",
      featured: true
    },
    {
      id: 2,
      name: "Priya Mendis",
      role: "Legal Compliance Officer at Commercial Bank",
      program: "Legal Studies & Practice",
      rating: 5,
      date: "January 2025",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      review: "The legal program at CISL is outstanding. The curriculum covers both traditional law and modern legal technology. I was hired immediately after graduation with a fantastic salary. The career support team was incredibly helpful throughout the process.",
      category: "legal",
      salary: "Rs. 85,000"
    },
    {
      id: 3,
      name: "Kasun Silva",
      role: "Legal Tech Consultant at Ernst & Young",
      program: "Legal Technology & AI",
      rating: 5,
      date: "December 2024",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      review: "This program opened up a completely new career path for me. The intersection of law and technology is the future, and CISL prepared me perfectly. I'm now working with international clients on legal tech solutions. Highly recommended!",
      category: "hybrid",
      salary: "Rs. 140,000"
    },
    {
      id: 4,
      name: "Nayani Perera",
      role: "Mobile App Developer at IFS",
      program: "Mobile App Development",
      rating: 5,
      date: "November 2024",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b97c?w=150&h=150&fit=crop&crop=face",
      review: "The mobile development course was exactly what I needed to switch careers. From zero coding experience to building full mobile apps in 5 months. The job placement support was amazing - they helped me prepare for interviews and negotiate salary.",
      category: "software",
      salary: "Rs. 95,000"
    },
    {
      id: 5,
      name: "Chaminda Wickramasinghe",
      role: "Corporate Lawyer at John Keells Holdings",
      program: "Legal Studies & Practice",
      rating: 5,
      date: "October 2024",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face",
      review: "CISL provided me with both the theoretical foundation and practical skills needed for corporate law. The networking opportunities and industry connections were invaluable. I secured my position even before graduation!",
      category: "legal",
      salary: "Rs. 110,000"
    },
    {
      id: 6,
      name: "Dilani Rodrigo",
      role: "Full Stack Developer at Virtusa",
      program: "Full Stack Web Development",
      rating: 5,
      date: "September 2024",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
      review: "Coming from a non-tech background, I was nervous about learning programming. But the instructors at CISL made it so easy to understand. The project-based learning approach really helped me build a strong portfolio.",
      category: "software",
      salary: "Rs. 88,000"
    }
  ];

  const categories = [
    { id: 'all', name: 'All Reviews', count: reviews.length },
    { id: 'software', name: 'Software Development', count: reviews.filter(r => r.category === 'software').length },
    { id: 'legal', name: 'Legal Studies', count: reviews.filter(r => r.category === 'legal').length },
    { id: 'hybrid', name: 'Legal Technology', count: reviews.filter(r => r.category === 'hybrid').length }
  ];

  const filteredReviews = reviews.filter(review => 
    selectedCategory === 'all' || review.category === selectedCategory
  );

  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
  const totalReviews = reviews.length;

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-red-600 to-red-800 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">Student Success Stories</h1>
            <p className="text-xl text-red-100 max-w-3xl mx-auto mb-8">
              Hear from our graduates who have successfully launched their careers in law and technology
            </p>
            
            {/* Rating Overview */}
            <div className="flex items-center justify-center space-x-8 text-lg">
              <div className="flex items-center">
                <div className="flex mr-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="font-bold">{averageRating.toFixed(1)}/5</span>
              </div>
              <div className="text-red-100">
                Based on {totalReviews} reviews
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.id)}
                className={selectedCategory === category.id ? 
                  "bg-red-600 hover:bg-red-700" : 
                  "border-red-600 text-red-600 hover:bg-red-600 hover:text-white"
                }
              >
                <Filter className="w-4 h-4 mr-2" />
                {category.name} ({category.count})
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredReviews.map((review) => (
              <div
                key={review.id}
                className={`bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border ${review.featured ? 'border-red-300 ring-2 ring-red-100' : 'border-gray-100'}`}
              >
                {/* Featured Badge */}
                {review.featured && (
                  <Badge className="bg-red-600 text-white mb-4">
                    ⭐ Featured Review
                  </Badge>
                )}

                {/* Quote Icon */}
                <Quote className="w-8 h-8 text-red-200 mb-4" />

                {/* Review Text */}
                <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                  "{review.review}"
                </p>

                {/* Rating */}
                <div className="flex items-center mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="ml-2 text-gray-600 font-medium">{review.rating}/5</span>
                </div>

                {/* Reviewer Info */}
                <div className="flex items-center space-x-4 mb-4">
                  <img
                    src={review.image}
                    alt={review.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-slate-800 text-lg">{review.name}</h4>
                    <p className="text-red-600 font-medium">{review.role}</p>
                    <p className="text-gray-500 text-sm">{review.date}</p>
                  </div>
                </div>

                {/* Program and Salary Info */}
                <div className="border-t pt-4 flex justify-between items-center">
                  <div className="flex items-center text-sm text-gray-600">
                    {review.category === 'software' ? 
                      <GraduationCap className="w-4 h-4 mr-1" /> : 
                      <Briefcase className="w-4 h-4 mr-1" />
                    }
                    <span>{review.program}</span>
                  </div>
                  <div className="text-green-600 font-semibold">
                    Starting: {review.salary}/month
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Statistics */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">Our Success Rate</h2>
            <p className="text-gray-600">Real numbers from our graduate placements</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center bg-white rounded-lg p-6 shadow-lg">
              <div className="text-4xl font-bold text-red-600 mb-2">98%</div>
              <div className="text-gray-600">Job Placement Rate</div>
            </div>
            <div className="text-center bg-white rounded-lg p-6 shadow-lg">
              <div className="text-4xl font-bold text-red-600 mb-2">Rs. 95K</div>
              <div className="text-gray-600">Average Starting Salary</div>
            </div>
            <div className="text-center bg-white rounded-lg p-6 shadow-lg">
              <div className="text-4xl font-bold text-red-600 mb-2">4.9</div>
              <div className="text-gray-600">Average Rating</div>
            </div>
            <div className="text-center bg-white rounded-lg p-6 shadow-lg">
              <div className="text-4xl font-bold text-red-600 mb-2">3 Months</div>
              <div className="text-gray-600">Average Time to Placement</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-red-600 to-red-800 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Join Our Success Stories?</h2>
          <p className="text-xl text-red-100 mb-8">
            Start your journey today and become our next success story. With our 100% job placement guarantee, 
            your career transformation is just one step away.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 px-8 py-4">
              Apply Now - March Intake
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-red-600 px-8 py-4">
              Talk to Our Graduates
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ReviewsPage;