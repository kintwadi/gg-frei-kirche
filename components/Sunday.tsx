import React from 'react';
import { Content } from '../types';
import Section from './Section';
import { MapPin, Clock, Music, BookOpen, Coffee, Smile } from 'lucide-react';

interface SundayProps {
  content: Content['sunday'];
}

const Sunday: React.FC<SundayProps> = ({ content }) => {
  const getIcon = (index: number) => {
    switch(index) {
      case 0: return <Music className="w-5 h-5 text-gold" />;
      case 1: return <BookOpen className="w-5 h-5 text-gold" />;
      case 2: return <Smile className="w-5 h-5 text-gold" />;
      default: return <Coffee className="w-5 h-5 text-gold" />;
    }
  };

  return (
    <Section id="sunday" className="bg-white">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        
        {/* Info Card */}
        <div className="bg-cream p-8 md:p-12 rounded-2xl shadow-xl border-l-8 border-gold">
          <h2 className="text-3xl font-sans font-bold text-navy mb-6">{content.title}</h2>
          
          <div className="space-y-6">
            <div className="flex items-start">
              <Clock className="w-6 h-6 text-navy mt-1 mr-4 shrink-0" />
              <div>
                <p className="font-bold text-lg text-navy">Zeit / Time</p>
                <p className="text-charcoal font-serif text-lg">{content.time}</p>
              </div>
            </div>

            <div className="flex items-start">
              <MapPin className="w-6 h-6 text-navy mt-1 mr-4 shrink-0" />
              <div>
                <p className="font-bold text-lg text-navy">Ort / Location</p>
                <p className="text-charcoal font-serif text-lg">{content.address}</p>
                <a href="https://maps.google.com/?q=Walther-Rathenau-Straße 14, 64521 Groß-Gerau" target="_blank" rel="noreferrer" className="text-gold hover:underline text-sm font-bold mt-1 inline-block">
                  Google Maps &rarr;
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Expectations */}
        <div>
          <h3 className="text-2xl font-sans font-bold text-navy mb-8">{content.whatToExpectTitle}</h3>
          <ul className="space-y-6">
            {content.expectations.map((item, idx) => (
              <li key={idx} className="flex items-center bg-gray-50 p-4 rounded-lg hover:shadow-md transition-shadow">
                <div className="bg-navy/10 p-2 rounded-full mr-4">
                  {getIcon(idx)}
                </div>
                <span className="text-lg text-charcoal font-serif">{item}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </Section>
  );
};

export default Sunday;