import React from 'react';
import { Calendar, MapPin } from 'lucide-react';
import { Button } from './ui/button';
import { mockData } from '../data/mock';

const EventsSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-4xl font-bold text-slate-800 mb-4">
              Upcoming Events
            </h2>
            <p className="text-gray-600">
              Join our upcoming programs and workshops
            </p>
          </div>
          <Button 
            variant="outline"
            className="border-red-600 text-red-600 hover:bg-red-600 hover:text-white transition-all duration-300"
          >
            See All Events
          </Button>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockData.events.map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group border border-gray-100"
            >
              {/* Event Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {/* Date Badge */}
                <div className="absolute top-4 right-4 bg-red-600 text-white rounded-lg p-3 text-center shadow-lg">
                  <div className="text-2xl font-bold">{event.date}</div>
                  <div className="text-sm uppercase">{event.month}</div>
                </div>
              </div>

              {/* Event Content */}
              <div className="p-6">
                <div className="flex items-center text-sm text-gray-500 mb-3">
                  <MapPin size={16} className="mr-2" />
                  <span>{event.location}</span>
                </div>
                
                <h3 className="text-lg font-bold text-slate-800 mb-4 group-hover:text-red-600 transition-colors leading-tight">
                  {event.title}
                </h3>

                <Button 
                  className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white transition-all duration-300"
                >
                  Register Now
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsSection;