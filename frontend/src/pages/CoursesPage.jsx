import React, { useState } from 'react';
import { Clock, MapPin, TrendingUp, Filter, Search } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { mockData } from '../data/mock';

const CoursesPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: 'All Programs', count: mockData.courses.length },
    { id: 'law', name: 'Legal Studies', count: mockData.courses.filter(c => c.category === 'law').length },
    { id: 'software', name: 'Software Development', count: mockData.courses.filter(c => c.category === 'software').length },
    { id: 'hybrid', name: 'Legal Technology', count: mockData.courses.filter(c => c.category === 'hybrid').length }
  ];

  const filteredCourses = mockData.courses.filter(course => {
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const features = [
    "100% Job Placement Guarantee",
    "Industry Expert Instructors",
    "Hands-on Project Experience",
    "Flexible Online/Physical Learning",
    "Career Counseling & Support",
    "Real-world Case Studies"
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-red-600 to-red-800 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">Our Training Programs</h1>
            <p className="text-xl text-red-100 max-w-3xl mx-auto mb-8">
              Choose from our comprehensive programs designed to prepare you for successful careers 
              in law, software development, or the innovative intersection of both fields
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              {features.map((feature, index) => (
                <Badge key={index} className="bg-white/20 text-white border-white/30 px-3 py-1">
                  {feature}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Search programs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  size="sm"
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
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredCourses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group border border-gray-100"
              >
                {/* Course Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge 
                      className={`
                        ${course.category === 'law' ? 'bg-red-600' : 
                          course.category === 'software' ? 'bg-blue-600' : 'bg-purple-600'} 
                        text-white
                      `}
                    >
                      {course.mode}
                    </Badge>
                  </div>
                </div>

                {/* Course Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-slate-800 mb-3 group-hover:text-red-600 transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {course.description}
                  </p>

                  {/* Course Details */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center text-sm text-gray-500">
                      <Clock size={16} className="mr-2" />
                      <span className="font-medium">Duration:</span>
                      <span className="ml-2">{course.duration}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <MapPin size={16} className="mr-2" />
                      <span className="font-medium">Mode:</span>
                      <span className="ml-2">{course.mode}</span>
                    </div>
                    <div className="flex items-center text-sm font-semibold text-green-600">
                      <TrendingUp size={16} className="mr-2" />
                      <span className="font-medium">Expected Salary:</span>
                      <span className="ml-2">{course.salary}</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button 
                      className="flex-1 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white transition-all duration-300 hover:scale-105"
                    >
                      Apply Now
                    </Button>
                    <Button 
                      variant="outline" 
                      className="flex-1 border-red-600 text-red-600 hover:bg-red-600 hover:text-white transition-all duration-300"
                    >
                      View Details
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No programs found matching your criteria.</p>
              <Button 
                onClick={() => {setSelectedCategory('all'); setSearchTerm('');}}
                className="mt-4 bg-red-600 hover:bg-red-700"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-red-600 to-red-800 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">100% Job Guaranteed OR 100% Refund!</h2>
          <p className="text-xl text-red-100 mb-8">
            We're so confident in our training quality that we guarantee job placement. 
            If you don't get placed within 6 months of course completion, we'll refund your full fees.
          </p>
          <div className="bg-white/10 rounded-lg p-6 mb-8">
            <h3 className="text-2xl font-bold mb-4">March 2025 Intake Now Open</h3>
            <p className="text-red-100 mb-4">Limited seats available. Early bird discount available for first 50 registrations.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 px-8 py-4">
                Register Now - Save 20%
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-red-600 px-8 py-4">
                Schedule a Consultation
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CoursesPage;