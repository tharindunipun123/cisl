import React from 'react';
import { GraduationCap, Users, Award, Target, Building, Clock, BookOpen, Code } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Button } from '../components/ui/button';

const AboutPage = () => {
  const stats = [
    { number: "500+", label: "Graduates Placed", icon: Users },
    { number: "95%", label: "Success Rate", icon: Award },
    { number: "8+", label: "Years Experience", icon: Clock },
    { number: "50+", label: "Partner Companies", icon: Building }
  ];

  const team = [
    {
      name: "Dr. Samitha Rajapaksa",
      role: "Director & Legal Education Head",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
      credentials: "LLB (Hons), PhD in Constitutional Law, Former Supreme Court Registrar"
    },
    {
      name: "Kasun Perera",
      role: "Technical Director & Lead Developer",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
      credentials: "BSc Computer Science, MSc Software Engineering, 15+ years industry experience"
    },
    {
      name: "Nayomi Silva",
      role: "Academic Coordinator",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
      credentials: "LLM Commercial Law, MBA, Former Corporate Legal Counsel"
    },
    {
      name: "Dinesh Fernando",
      role: "Software Development Instructor",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&h=300&fit=crop&crop=face",
      credentials: "Full Stack Developer, React Specialist, AWS Certified Solutions Architect"
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-red-600 to-red-800 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">About Ceylon Institute</h1>
            <p className="text-xl text-red-100 max-w-3xl mx-auto">
              Pioneering integrated education in software development and legal studies 
              to build Sri Lanka's next generation of professionals
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <div className="flex items-center mb-6">
                <Target className="w-8 h-8 text-red-600 mr-3" />
                <h2 className="text-3xl font-bold text-slate-800">Our Mission</h2>
              </div>
              <p className="text-gray-600 leading-relaxed mb-6">
                To empower Sri Lankan students with world-class education in both technology 
                and law, creating versatile professionals who can thrive in the digital economy 
                while understanding legal frameworks that govern modern business.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We bridge the gap between traditional legal education and modern technology, 
                preparing students for careers that require both technical skills and legal knowledge.
              </p>
            </div>
            <div>
              <div className="flex items-center mb-6">
                <BookOpen className="w-8 h-8 text-red-600 mr-3" />
                <h2 className="text-3xl font-bold text-slate-800">Our Vision</h2>
              </div>
              <p className="text-gray-600 leading-relaxed mb-6">
                To be Sri Lanka's premier institute for integrated technology and legal education, 
                recognized for producing graduates who lead innovation in legal technology, 
                compliance, and digital transformation.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We envision a future where our graduates become pioneers in legal tech, 
                digital governance, and technology-driven legal services across South Asia.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">Our Impact</h2>
            <p className="text-gray-600">Numbers that speak for our commitment to excellence</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-4xl font-bold text-red-600 mb-2">{stat.number}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">Why Choose CISL?</h2>
            <p className="text-gray-600">What makes us different from traditional institutes</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <Code className="w-12 h-12 text-red-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-800 mb-3">Unique Dual Curriculum</h3>
              <p className="text-gray-600">First institute in Sri Lanka to offer integrated legal and technology education</p>
            </div>
            <div className="text-center p-6">
              <Users className="w-12 h-12 text-red-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-800 mb-3">Industry Expert Faculty</h3>
              <p className="text-gray-600">Learn from practicing lawyers and senior developers with real-world experience</p>
            </div>
            <div className="text-center p-6">
              <Building className="w-12 h-12 text-red-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-800 mb-3">Strong Industry Connections</h3>
              <p className="text-gray-600">Direct partnerships with top law firms and technology companies</p>
            </div>
            <div className="text-center p-6">
              <Award className="w-12 h-12 text-red-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-800 mb-3">100% Job Guarantee</h3>
              <p className="text-gray-600">We guarantee placement or provide full refund - that's our commitment</p>
            </div>
            <div className="text-center p-6">
              <GraduationCap className="w-12 h-12 text-red-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-800 mb-3">Practical Learning</h3>
              <p className="text-gray-600">Hands-on projects with real clients and actual legal cases</p>
            </div>
            <div className="text-center p-6">
              <Clock className="w-12 h-12 text-red-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-800 mb-3">Flexible Scheduling</h3>
              <p className="text-gray-600">Evening and weekend classes designed for working professionals</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">Meet Our Expert Team</h2>
            <p className="text-gray-600">Industry leaders who bring real-world experience to the classroom</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-bold text-slate-800 mb-2">{member.name}</h3>
                <p className="text-red-600 font-semibold mb-3">{member.role}</p>
                <p className="text-sm text-gray-600">{member.credentials}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-red-600 to-red-800 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Your Journey?</h2>
          <p className="text-xl text-red-100 mb-8 max-w-2xl mx-auto">
            Join hundreds of successful graduates who have built rewarding careers in law and technology
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 px-8 py-4">
              View Our Programs
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-red-600 px-8 py-4">
              Contact Us Today
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;