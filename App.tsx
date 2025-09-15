import React, { useState, useRef } from 'react';
import Hero from './sections/Hero';
import WhoYouAre from './sections/WhoYouAre';
import InfoSection from './sections/InfoSection';
import BookAppointment from './sections/BookAppointment';
import Community from './sections/Community';
import Footer from './sections/Footer';
import Modal from './components/Modal';
import { Role, ServiceCategory, BusinessCategory } from './types';
import ServiceDetailPage from './sections/ServiceDetailPage';

const TrialModalContent: React.FC<{onClose: () => void}> = ({ onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    hospitalName: '',
    email: '',
    role: Role.Owner,
    businessCategory: BusinessCategory.Hospitals,
    description: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const webhookUrl = 'https://n8n.urlfactory.website/webhook/zeacrm-contact-form';

    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...formData, formType: 'Free Trial' }),
      });

      if (response.ok) {
        console.log("Free Trial form submitted successfully!");
        setSubmitted(true);
      } else {
        console.error("Failed to submit Free Trial form.");
      }
    } catch (error) {
      console.error("Error submitting Free Trial form:", error);
    }
  };

  if (submitted) {
    return (
      <div className="text-center p-6 md:p-8">
        <h3 className="text-2xl font-bold text-white mb-4">Thank You!</h3>
        <p className="text-gray-300 mb-6">Your request has been submitted. We'll be in touch shortly.</p>
        <button
          onClick={onClose}
          className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-2 px-6 rounded-lg transition-colors"
        >
          Close
        </button>
      </div>
    );
  }

  const baseInputStyles = "w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-[#fbbf24] focus:border-[#fbbf24] outline-none transition";
  const customSelectArrowStyle = {
      backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%239ca3af' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
      backgroundPosition: `right 0.75rem center`,
      backgroundRepeat: `no-repeat`,
      backgroundSize: `1.25em 1.25em`
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 md:p-8 space-y-4">
      <h3 className="text-xl md:text-2xl font-bold text-center text-white mb-4">Start Your Free Trial</h3>
      <div>
        <label htmlFor="hospitalName" className="block text-sm font-medium text-gray-300 mb-2">Company Name</label>
        <input type="text" name="hospitalName" id="hospitalName" required value={formData.hospitalName} onChange={handleChange} className={baseInputStyles} />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email</label>
        <input type="email" name="email" id="email" required value={formData.email} onChange={handleChange} className={baseInputStyles} />
      </div>
      <div>
        <label htmlFor="role" className="block text-sm font-medium text-gray-300 mb-2">Role</label>
        <select name="role" id="role" required value={formData.role} onChange={handleChange} className={`${baseInputStyles} appearance-none pr-10`} style={customSelectArrowStyle}>
          {Object.values(Role).map(role => <option key={role} value={role}>{role}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="businessCategory" className="block text-sm font-medium text-gray-300 mb-2">Business Category</label>
        <select name="businessCategory" id="businessCategory" required value={formData.businessCategory} onChange={handleChange} className={`${baseInputStyles} appearance-none pr-10`} style={customSelectArrowStyle}>
          {Object.values(BusinessCategory).map(category => <option key={category} value={category}>{category}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-2">Description</label>
        <textarea name="description" id="description" rows={4} value={formData.description} onChange={handleChange} className={`${baseInputStyles} resize-none`}></textarea>
      </div>
      <button type="submit" className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300 !mt-6">
        Submit
      </button>
    </form>
  );
};

export default function App() {
  const [isTrialModalOpen, setIsTrialModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | null>(null);
  const whoYouAreRef = useRef<HTMLDivElement>(null);

  const handleScrollToWhoYouAre = () => {
    if (selectedCategory) {
      setSelectedCategory(null);
      // Allow time for the view to switch back before scrolling
      setTimeout(() => {
        whoYouAreRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      whoYouAreRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  const handleSelectCategory = (category: ServiceCategory) => {
    setSelectedCategory(category);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (selectedCategory) {
    return <ServiceDetailPage category={selectedCategory} onBack={() => setSelectedCategory(null)} />;
  }

  return (
    <div className="bg-black min-h-screen overflow-x-hidden">
      <main>
        <Hero 
          onStartTrial={() => setIsTrialModalOpen(true)} 
          onScrollToServices={handleScrollToWhoYouAre} 
        />
        <WhoYouAre ref={whoYouAreRef} onCategoryClick={handleSelectCategory} />
        <InfoSection />
        <BookAppointment />
        <Community />
        <Footer />
      </main>

      <Modal isOpen={isTrialModalOpen} onClose={() => setIsTrialModalOpen(false)}>
        <TrialModalContent onClose={() => setIsTrialModalOpen(false)} />
      </Modal>
    </div>
  );
}
