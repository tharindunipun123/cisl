import React, { useState } from 'react';
import { Calendar, MapPin, Clock, Users, Filter } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { mockData } from '../data/mock';

const EventsPage = () => {
  const [selectedType, setSelectedType] = useState('all');

  // Extended events data
  const allEvents = [
    ...mockData.events,
    {
      id: 4,
      title: "Legal Career Fair & Networking Event",
      date: "05",
      month: "April",
      location: "Colombo, Sri Lanka (Physical)",
      image: "https://images.pexels.com/photos/8731031/pexels-photo-8731031.jpeg",
      type: "networking",
      time: "2:00 PM - 6:00 PM",
      description: "Meet top law firms, legal departments, and legal tech companies. Network with alumni and industry professionals.",
      capacity: "200 attendees",
      featured: true
    },
    {
      id: 5,
      title: "Introduction to Legal Technology Workshop",
      date: "12",
      month: "April",
      location: "Online",
      image: "https://images.unsplash.com/photo-1660734194655-d5a4ca09d82e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwyfHxTcmklMjBMYW5rYW4lMjBzdHVkZW50c3xlbnwwfHx8fDE3NTY4NzUxOTh8MA&ixlib=rb-4.1.0&q=85",
      type: "workshop",
      time: "10:00 AM - 12:00 PM",
      description: "Free workshop covering AI in legal research, document automation, and legal practice management systems.",
      capacity: "100 attendees"
    },
    {
      id: 6,
      title: "Software Development Open House",
      date: "18",
      month: "April",
      location: "Kandy, Sri Lanka (Physical)",
      image: "https://images.unsplash.com/photo-1579403124614-197f69d8187b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BtZW50fGVufDB8fHx8MTc1Njg3NTIwOXww&ixlib=rb-4.1.0&q=85",
      type: "openhouse",
      time: "9:00 AM - 3:00 PM",
      description: "Campus visit, meet our instructors, see our labs, and attend mini coding sessions. Free lunch included.",
      capacity: "50 attendees"
    }
  ];

  const eventTypes = [
    { id: 'all', name: 'All Events', count: allEvents.length },
    { id: 'intake', name: 'Program Intakes', count: allEvents.filter(e => e.type === 'intake' || e.title.includes('Intake')).length },
    { id: 'workshop', name: 'Workshops', count: allEvents.filter(e => e.type === 'workshop' || e.title.includes('Workshop')).length },
    { id: 'networking', name: 'Networking', count: allEvents.filter(e => e.type === 'networking').length },
    { id: 'openhouse', name: 'Open House', count: allEvents.filter(e => e.type === 'openhouse').length }
  ];

  const filteredEvents = allEvents.filter(event => {
    if (selectedType === 'all') return true;
    return event.type === selectedType || 
           (selectedType === 'intake' && event.title.includes('Intake'));
  });

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-red-600 to-red-800 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">Upcoming Events</h1>
            <p className="text-xl text-red-100 max-w-3xl mx-auto">
              Join our upcoming programs, workshops, and networking events to advance your career 
              in law and technology
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap gap-3 justify-center">
            {eventTypes.map((type) => (
              <Button
                key={type.id}
                variant={selectedType === type.id ? "default" : "outline"}
                onClick={() => setSelectedType(type.id)}
                className={selectedType === type.id ? 
                  "bg-red-600 hover:bg-red-700" : 
                  "border-red-600 text-red-600 hover:bg-red-600 hover:text-white"
                }
              >
                <Filter className="w-4 h-4 mr-2" />
                {type.name} ({type.count})
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((event) => (
              <div
                key={event.id}
                className={`bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group border ${event.featured ? 'border-red-300 ring-2 ring-red-100' : 'border-gray-100'}`}
              >
                {/* Featured Badge */}
                {event.featured && (
                  <div className="bg-red-600 text-white text-center py-2 px-4 text-sm font-semibold">
                    ⭐ Featured Event
                  </div>
                )}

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
                  <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-red-600 transition-colors leading-tight">
                    {event.title}
                  </h3>

                  {/* Event Details */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-500">
                      <MapPin size={16} className="mr-2 flex-shrink-0" />
                      <span>{event.location}</span>
                    </div>
                    {event.time && (
                      <div className="flex items-center text-sm text-gray-500">
                        <Clock size={16} className="mr-2 flex-shrink-0" />
                        <span>{event.time}</span>
                      </div>
                    )}
                    {event.capacity && (
                      <div className="flex items-center text-sm text-gray-500">
                        <Users size={16} className="mr-2 flex-shrink-0" />
                        <span>{event.capacity}</span>
                      </div>
                    )}
                  </div>

                  {/* Event Description */}
                  {event.description && (
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                      {event.description}
                    </p>
                  )}

                  {/* Event Type Badge */}
                  <div className="mb-4">
                    <Badge 
                      className={`
                        ${event.type === 'networking' ? 'bg-green-100 text-green-800' :
                          event.type === 'workshop' ? 'bg-blue-100 text-blue-800' :
                          event.type === 'openhouse' ? 'bg-purple-100 text-purple-800' :
                          'bg-red-100 text-red-800'}
                      `}
                    >
                      {event.type === 'networking' ? 'Networking' :
                       event.type === 'workshop' ? 'Workshop' :
                       event.type === 'openhouse' ? 'Open House' :
                       'Program Intake'}
                    </Badge>
                  </div>

                  <Button 
                    className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white transition-all duration-300"
                  >
                    Register Now
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {filteredEvents.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No events found for the selected category.</p>
              <Button 
                onClick={() => setSelectedType('all')}
                className="mt-4 bg-red-600 hover:bg-red-700"
              >
                Show All Events
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Calendar className="w-16 h-16 text-red-600 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-slate-800 mb-4">Never Miss an Event</h2>
          <p className="text-gray-600 mb-8">
            Subscribe to our newsletter to get notified about upcoming events, workshops, and program intakes
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-600"
            />
            <Button className="bg-red-600 hover:bg-red-700 px-6 py-3">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default EventsPage;