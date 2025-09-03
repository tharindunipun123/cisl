import React from 'react';
import { Button } from './ui/button';

const AboutSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-4xl font-bold text-slate-800 mb-6">
              About Ceylon Institute of Software & Law
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Ceylon Institute of Software & Law (CISL) is Sri Lanka's premier institute for 
                integrated education in technology and legal studies. We empower students with 
                comprehensive skills in software development and legal practice to meet the 
                growing demands of Sri Lanka's digital economy.
              </p>
              <p>
                Founded by a team of experienced lawyers and software professionals, CISL 
                addresses the critical skill gap in both the legal and technology sectors. 
                Our unique approach combines traditional legal education with cutting-edge 
                software development training.
              </p>
              <p>
                Today, CISL is powered by a network of practicing attorneys, senior developers, 
                and industry experts. Our mission is to build the most competent and employable 
                workforce in Sri Lanka's legal and technology sectors.
              </p>
            </div>
            <Button 
              size="lg"
              className="mt-8 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-8 py-4 rounded-lg transition-all duration-300 hover:scale-105"
            >
              Learn More About Us
            </Button>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1558023608-bbcc13ffdc24?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwxfHxTcmklMjBMYW5rYW4lMjBzdHVkZW50c3xlbnwwfHx8fDE3NTY4NzUxOTh8MA&ixlib=rb-4.1.0&q=85"
                alt="CISL Students"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-red-400 to-red-600 rounded-full opacity-20"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full opacity-20"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;