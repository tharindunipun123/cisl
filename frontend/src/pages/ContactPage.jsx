import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, MessageSquare, Calendar, Users } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { mockData } from '../data/mock';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    program: '',
    message: '',
    preferredTime: ''
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Thank you for your inquiry! We will contact you within 24 hours.');
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      program: '',
      message: '',
      preferredTime: ''
    });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Call Us",
      details: [mockData.contact.phone, "+94 11 234 5678"],
      description: "Mon-Fri 9:00 AM - 6:00 PM"
    },
    {
      icon: Mail,
      title: "Email Us",
      details: [mockData.contact.email, "admissions@ceyloninstitutelaw.lk"],
      description: "We reply within 24 hours"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      details: [mockData.contact.address],
      description: "Main Campus & Administration"
    },
    {
      icon: Clock,
      title: "Office Hours",
      details: ["Mon-Fri: 9:00 AM - 6:00 PM", "Sat: 9:00 AM - 2:00 PM"],
      description: "Sunday Closed"
    }
  ];

  const campuses = [
    {
      name: "Colombo Campus",
      address: "123 Galle Road, Colombo 03",
      phone: "+94 11 234 5678",
      programs: ["Legal Studies", "Legal Technology", "Full Stack Development"]
    },
    {
      name: "Kandy Campus",
      address: "456 Peradeniya Road, Kandy",
      phone: "+94 81 234 5678",
      programs: ["Software Development", "Mobile App Development"]
    },
    {
      name: "Galle Campus",
      address: "789 Matara Road, Galle",
      phone: "+94 91 234 5678",
      programs: ["Legal Studies", "Full Stack Development"]
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-red-600 to-red-800 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">Get In Touch</h1>
            <p className="text-xl text-red-100 max-w-3xl mx-auto">
              Ready to start your journey in law and technology? We're here to help you every step of the way. 
              Contact us today to learn more about our programs and how we can help you achieve your career goals.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => {
              const IconComponent = info.icon;
              return (
                <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 text-center">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-8 h-8 text-red-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-3">{info.title}</h3>
                  <div className="space-y-1 mb-2">
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-gray-700 font-medium">{detail}</p>
                    ))}
                  </div>
                  <p className="text-gray-500 text-sm">{info.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-slate-800 mb-6">Send Us a Message</h2>
              <p className="text-gray-600 mb-8">
                Fill out the form below and our admissions team will get back to you within 24 hours.
              </p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <Input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <Input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      placeholder="+94 77 123 4567"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Program of Interest
                    </label>
                    <Select onValueChange={(value) => handleInputChange('program', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a program" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="legal-studies">Legal Studies & Practice</SelectItem>
                        <SelectItem value="fullstack">Full Stack Web Development</SelectItem>
                        <SelectItem value="legal-tech">Legal Technology & AI</SelectItem>
                        <SelectItem value="mobile">Mobile App Development</SelectItem>
                        <SelectItem value="other">Other / Not Sure</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Contact Time
                  </label>
                  <Select onValueChange={(value) => handleInputChange('preferredTime', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="When would you like us to call?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="morning">Morning (9:00 AM - 12:00 PM)</SelectItem>
                      <SelectItem value="afternoon">Afternoon (12:00 PM - 5:00 PM)</SelectItem>
                      <SelectItem value="evening">Evening (5:00 PM - 8:00 PM)</SelectItem>
                      <SelectItem value="weekend">Weekend</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <Textarea
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    placeholder="Tell us about your career goals, questions, or any specific requirements..."
                    rows={4}
                  />
                </div>

                <Button 
                  type="submit"
                  size="lg"
                  className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white"
                >
                  <Send className="w-5 h-5 mr-2" />
                  Send Message
                </Button>
              </form>
            </div>

            {/* Quick Actions & Info */}
            <div>
              <h2 className="text-3xl font-bold text-slate-800 mb-6">Quick Actions</h2>
              
              {/* Quick Action Buttons */}
              <div className="space-y-4 mb-8">
                <Button 
                  size="lg" 
                  className="w-full bg-green-600 hover:bg-green-700 text-white justify-start"
                >
                  <MessageSquare className="w-5 h-5 mr-3" />
                  WhatsApp Chat: +94 77 123 4567
                </Button>
                
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="w-full border-red-600 text-red-600 hover:bg-red-600 hover:text-white justify-start"
                >
                  <Calendar className="w-5 h-5 mr-3" />
                  Schedule Campus Visit
                </Button>
                
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="w-full border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white justify-start"
                >
                  <Users className="w-5 h-5 mr-3" />
                  Join Info Session
                </Button>
              </div>

              {/* Campus Locations */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-4">Our Campus Locations</h3>
                <div className="space-y-4">
                  {campuses.map((campus, index) => (
                    <div key={index} className="border-b border-gray-200 pb-4 last:border-b-0 last:pb-0">
                      <h4 className="font-semibold text-slate-800">{campus.name}</h4>
                      <p className="text-gray-600 text-sm mb-2">{campus.address}</p>
                      <p className="text-gray-600 text-sm mb-2">{campus.phone}</p>
                      <div className="flex flex-wrap gap-1">
                        {campus.programs.map((program, idx) => (
                          <span key={idx} className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">
                            {program}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-600">Quick answers to common questions</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="font-bold text-slate-800 mb-3">What are the admission requirements?</h3>
              <p className="text-gray-600 text-sm">
                For legal programs: A/L qualification or equivalent. For software programs: Basic computer literacy. 
                No prior experience required - we teach from basics to advanced levels.
              </p>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="font-bold text-slate-800 mb-3">Do you offer job placement support?</h3>
              <p className="text-gray-600 text-sm">
                Yes! We offer 100% job placement guarantee. Our career services team works with you from 
                day one until you're successfully placed in your desired role.
              </p>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="font-bold text-slate-800 mb-3">Can I study part-time?</h3>
              <p className="text-gray-600 text-sm">
                Absolutely! We offer flexible schedules including evening and weekend classes designed 
                for working professionals. Online options are also available.
              </p>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="font-bold text-slate-800 mb-3">What is the fee structure?</h3>
              <p className="text-gray-600 text-sm">
                Fees vary by program. We offer flexible payment plans, early bird discounts, and 
                scholarships for deserving students. Contact us for detailed fee information.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-red-600 to-red-800 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Career?</h2>
          <p className="text-xl text-red-100 mb-8">
            Don't wait! Our March 2025 intake is filling up fast. Secure your spot today and take 
            the first step towards a rewarding career in law and technology.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 px-8 py-4">
              Apply Now - Save 20%
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-red-600 px-8 py-4">
              Download Brochure
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactPage;