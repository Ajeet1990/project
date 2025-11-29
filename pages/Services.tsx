import React from 'react';
import { Code, Monitor, Smartphone, Globe, Cloud, Database, BarChart, PenTool, Lock } from 'lucide-react';
import { Button } from '../components/Button';
import { Page } from '../types';

interface ServicesProps {
  onNavigate: (page: Page) => void;
}

const SERVICES_LIST = [
  {
    icon: Monitor,
    title: "Web Development",
    description: "Responsive, fast, and secure websites built with modern frameworks like React and Next.js."
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description: "Native and cross-platform mobile applications for iOS and Android that users love."
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description: "Scalable cloud infrastructure setup and management on AWS, Google Cloud, or Azure."
  },
  {
    icon: Database,
    title: "Backend Systems",
    description: "Robust API development and database architecture design for high-performance applications."
  },
  {
    icon: PenTool,
    title: "UI/UX Design",
    description: "User-centric design that creates intuitive and engaging digital experiences."
  },
  {
    icon: BarChart,
    title: "Digital Marketing",
    description: "Data-driven SEO, SEM, and social media campaigns to boost your online visibility."
  },
  {
    icon: Lock,
    title: "Cybersecurity",
    description: "Comprehensive security audits and implementation to protect your digital assets."
  },
  {
    icon: Globe,
    title: "E-Commerce",
    description: "Full-stack e-commerce solutions from storefront design to payment gateway integration."
  },
  {
    icon: Code,
    title: "Legacy Modernization",
    description: "Upgrading and refactoring old systems to modern technology stacks."
  }
];

export const Services: React.FC<ServicesProps> = ({ onNavigate }) => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <div className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Comprehensive digital solutions tailored to your business needs. 
            We combine technology and creativity to deliver exceptional results.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_LIST.map((service, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-shadow border border-slate-100 group"
            >
              <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                <service.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Process Section */}
      <div className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">How We Work</h2>
            <p className="mt-4 text-slate-600">Our proven methodology ensures project success</p>
          </div>
          
          <div className="relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 -translate-y-1/2 z-0"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
              {[
                { step: "01", title: "Discovery", desc: "Understanding your goals and requirements." },
                { step: "02", title: "Strategy", desc: "Planning the roadmap and architecture." },
                { step: "03", title: "Development", desc: "Building with clean, efficient code." },
                { step: "04", title: "Launch", desc: "Deploying and optimizing for growth." }
              ].map((item, idx) => (
                <div key={idx} className="bg-white p-6 rounded-xl border border-slate-200 text-center shadow-sm">
                  <div className="w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-bold mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="py-20 text-center px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6">Need a custom solution?</h2>
        <Button size="lg" onClick={() => onNavigate(Page.CONTACT)}>
          Get a Quote
        </Button>
      </div>
    </div>
  );
};
