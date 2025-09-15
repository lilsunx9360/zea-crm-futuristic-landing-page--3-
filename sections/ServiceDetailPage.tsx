import React from 'react';
import { ServiceCategory } from '../types';
import SocialIcons from '../components/SocialIcons';
import TrialForm from '../components/TrialForm';

interface ServiceDetailPageProps {
  category: ServiceCategory;
  onBack: () => void;
}

const BackArrowIcon = () => (
  <svg className="w-5 h-5 mr-2 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
  </svg>
);

const CheckIcon = () => (
  <svg className="w-6 h-6 text-[#fbbf24] mr-3 flex-shrink-0 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ category, onBack }) => {
  return (
    <div className="min-h-screen bg-black text-white p-4 sm:p-6 md:p-8 animate-fade-in">
      <div className="max-w-5xl mx-auto">
        <button
          onClick={onBack}
          className="flex items-center text-amber-400 hover:text-amber-300 transition-colors mb-8 group font-semibold"
        >
          <BackArrowIcon />
          Back to Services
        </button>
        
        <h1 className="text-4xl md:text-6xl font-bold mb-8 text-white">
          {category.heading}
        </h1>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
          <div className="aspect-video rounded-xl overflow-hidden shadow-2xl shadow-[#fbbf24]/20 border-2 border-gray-800 lg:order-2">
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${category.videoId}?autoplay=1&modestbranding=1&rel=0`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
          <div className="lg:order-1">
            <h2 className="text-3xl font-bold text-[#fbbf24] mb-6">Key Benefits</h2>
            <ul className="space-y-4">
              {category.points.map((point, index) => (
                <li key={index} className="flex items-start text-lg">
                  <CheckIcon />
                  <span className="text-gray-300">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <section className="mt-16">
            <div className="max-w-md mx-auto bg-slate-800 border border-slate-700 rounded-2xl shadow-lg p-4 md:p-8">
                <TrialForm />
            </div>
        </section>

        <div className="mt-16 text-center border-t border-gray-800 pt-10">
          <h3 className="text-2xl font-bold text-white mb-6">
            Stay <span className="text-[#fbbf24]">Connected</span>
          </h3>
          <SocialIcons />
        </div>

      </div>
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default ServiceDetailPage;