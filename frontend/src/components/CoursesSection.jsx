import React from 'react';
import { Clock, MapPin, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { mockData } from '../data/mock';

const CoursesSection = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">
            Training Programs
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Choose from our comprehensive programs designed to prepare you for successful careers 
            in law, software development, or the intersection of both fields
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {mockData.courses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
            >
              {/* Course Image */}
              <div className="relative h-48 overflow-hidden">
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
                <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-red-600 transition-colors">
                  {course.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {course.description}
                </p>

                {/* Course Details */}
                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock size={16} className="mr-2" />
                    <span>Duration: {course.duration}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <MapPin size={16} className="mr-2" />
                    <span>Mode: {course.mode}</span>
                  </div>
                  <div className="flex items-center text-sm font-semibold text-green-600">
                    <TrendingUp size={16} className="mr-2" />
                    <span>Expected Salary: {course.salary}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <Button 
                    className="flex-1 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white transition-all duration-300"
                  >
                    Apply Now
                  </Button>
                  <Button 
                    variant="outline" 
                    className="flex-1 border-red-600 text-red-600 hover:bg-red-600 hover:text-white transition-all duration-300"
                  >
                    Read More
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-red-600 to-red-800 rounded-2xl p-8 md:p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">
            100% Job Guaranteed OR 100% Refund!
          </h3>
          <p className="text-xl mb-8 text-red-100">
            March Intake Registrations Are Now Open
          </p>
          <Button 
            size="lg"
            className="bg-white text-red-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold rounded-lg transition-all duration-300 hover:scale-105"
          >
            Join Now
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;