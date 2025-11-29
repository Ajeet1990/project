import React from 'react';
import { HeroSlider } from '../components/HeroSlider';
import { Page } from '../types';
import { Code, PenTool, BarChart3, ArrowRight, ShieldCheck, Clock, Users } from 'lucide-react';
import { Button } from '../components/Button';
import { TestimonialSlider } from '../components/TestimonialSlider';
import { ClientLogos } from '../components/ClientLogos';

interface HomeProps {
  onNavigate: (page: Page) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="animate-in fade-in duration-500">
      <HeroSlider onNavigate={onNavigate} />

      {/* Intro Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Image Side */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Digital Excellence Team" 
                className="relative rounded-2xl shadow-xl w-full object-cover h-[400px] transition-transform duration-500 hover:scale-[1.01]"
              />
            </div>

            {/* Text Side */}
            <div className="text-left">
              <span className="text-indigo-600 font-semibold tracking-wide uppercase text-sm">Welcome to Nexus</span>
              <h2 className="mt-3 text-3xl md:text-4xl font-bold text-slate-900 leading-tight">Building Digital Excellence</h2>
              <p className="mt-6 text-lg text-slate-600 leading-relaxed">
                We are a full-service digital agency dedicated to helping brands navigate the modern digital landscape with creativity and technology.
              </p>
              <div className="mt-8">
                <Button onClick={() => onNavigate(Page.ABOUT)} variant="outline">
                  Learn More About Us
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all border border-slate-100">
              <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mb-6">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Enterprise Security</h3>
              <p className="text-slate-600 mb-6">
                Top-tier security protocols protecting your data and your customer's privacy at every touchpoint.
              </p>
              <button onClick={() => onNavigate(Page.SERVICES)} className="text-indigo-600 font-medium inline-flex items-center hover:text-indigo-800">
                Learn more <ArrowRight size={16} className="ml-1" />
              </button>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all border border-slate-100">
              <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mb-6">
                <Clock size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Fast Delivery</h3>
              <p className="text-slate-600 mb-6">
                Agile methodologies ensure we deliver high-quality solutions rapidly without compromising on excellence.
              </p>
              <button onClick={() => onNavigate(Page.SERVICES)} className="text-indigo-600 font-medium inline-flex items-center hover:text-indigo-800">
                Learn more <ArrowRight size={16} className="ml-1" />
              </button>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all border border-slate-100">
              <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mb-6">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Expert Support</h3>
              <p className="text-slate-600 mb-6">
                24/7 dedicated support team ready to assist you with maintenance and continuous improvements.
              </p>
              <button onClick={() => onNavigate(Page.SERVICES)} className="text-indigo-600 font-medium inline-flex items-center hover:text-indigo-800">
                Learn more <ArrowRight size={16} className="ml-1" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="w-full md:w-1/2 relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-indigo-100 rounded-full blur-2xl opacity-70"></div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-blue-100 rounded-full blur-2xl opacity-70"></div>
              <img 
                src="https://picsum.photos/800/600?random=4" 
                alt="Team working" 
                className="relative rounded-2xl shadow-2xl w-full object-cover h-[400px]"
              />
            </div>
            <div className="w-full md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                Transforming Ideas into <span className="text-indigo-600">Digital Reality</span>
              </h2>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                Whether you need a cutting-edge mobile application, a scalable web platform, or an AI-driven analytics dashboard, our team has the expertise to bring your vision to life.
              </p>
              
              <div className="space-y-4 mb-8">
                {[
                  { icon: Code, text: "Custom Software Development" },
                  { icon: PenTool, text: "UI/UX Design & Branding" },
                  { icon: BarChart3, text: "Data Analytics & AI" }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center p-3 bg-slate-50 rounded-lg border border-slate-100">
                    <item.icon className="text-indigo-600 mr-4" size={20} />
                    <span className="font-medium text-slate-800">{item.text}</span>
                  </div>
                ))}
              </div>

              <Button onClick={() => onNavigate(Page.SERVICES)}>
                View All Services
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-indigo-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to start your next project?</h2>
          <p className="text-indigo-200 text-xl mb-10 max-w-2xl mx-auto">
            Let's discuss how we can help your business grow. Schedule a free consultation with our experts today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" size="lg" className="bg-white text-black hover:bg-slate-100" onClick={() => onNavigate(Page.CONTACT)}>
              Get in Touch
            </Button>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10" onClick={() => onNavigate(Page.ABOUT)}>
              Read Our Story
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <TestimonialSlider />
      
      {/* Client Logos Section */}
      <ClientLogos />
    </div>
  );
};