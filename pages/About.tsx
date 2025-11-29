import React from 'react';
import { CheckCircle2, Award, Users, Globe } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Hero */}
      <div className="relative bg-slate-900 py-24 px-4 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-indigo-900/20 skew-x-12 translate-x-20"></div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">About Nexus</h1>
          <p className="text-xl text-indigo-100 max-w-3xl mx-auto font-light">
            We are a collective of thinkers, makers, and problem solvers dedicated to building a better digital future.
          </p>
        </div>
      </div>

      {/* Our Story */}
      <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <img 
              src="https://picsum.photos/800/800?random=5" 
              alt="Office meeting" 
              className="rounded-2xl shadow-xl w-full"
            />
          </div>
          <div className="lg:w-1/2">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Story</h2>
            <div className="space-y-4 text-slate-600 text-lg leading-relaxed">
              <p>
                Founded in 2015, Nexus began with a simple mission: to bridge the gap between complex technology and business needs. What started as a small team of three developers has grown into a global agency.
              </p>
              <p>
                We believe in the power of collaboration. By working closely with our clients, we don't just act as vendors; we become partners in their success. Our approach combines technical expertise with deep industry knowledge.
              </p>
              <p>
                Today, we are proud to have served over 200 clients across 15 countries, delivering solutions that drive real value and measurable growth.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="flex items-start">
                <CheckCircle2 className="text-indigo-600 mt-1 mr-3 flex-shrink-0" size={20} />
                <span className="font-medium text-slate-900">Client-First Approach</span>
              </div>
              <div className="flex items-start">
                <CheckCircle2 className="text-indigo-600 mt-1 mr-3 flex-shrink-0" size={20} />
                <span className="font-medium text-slate-900">Technical Excellence</span>
              </div>
              <div className="flex items-start">
                <CheckCircle2 className="text-indigo-600 mt-1 mr-3 flex-shrink-0" size={20} />
                <span className="font-medium text-slate-900">Transparent Pricing</span>
              </div>
              <div className="flex items-start">
                <CheckCircle2 className="text-indigo-600 mt-1 mr-3 flex-shrink-0" size={20} />
                <span className="font-medium text-slate-900">Agile Delivery</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-indigo-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            <div className="p-4">
              <div className="text-4xl font-bold mb-2">200+</div>
              <div className="text-indigo-200">Projects Completed</div>
            </div>
            <div className="p-4">
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-indigo-200">Team Members</div>
            </div>
            <div className="p-4">
              <div className="text-4xl font-bold mb-2">15</div>
              <div className="text-indigo-200">Countries Served</div>
            </div>
            <div className="p-4">
              <div className="text-4xl font-bold mb-2">98%</div>
              <div className="text-indigo-200">Client Retention</div>
            </div>
          </div>
        </div>
      </div>

      {/* Team */}
      <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900">Meet The Team</h2>
          <p className="mt-4 text-slate-600">The minds behind our success</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { name: "Sarah Jenkins", role: "CEO & Founder", img: "https://picsum.photos/400/400?random=6" },
            { name: "David Chen", role: "CTO", img: "https://picsum.photos/400/400?random=7" },
            { name: "Emily Rodriguez", role: "Design Lead", img: "https://picsum.photos/400/400?random=8" }
          ].map((member, idx) => (
            <div key={idx} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all group">
              <div className="h-64 overflow-hidden">
                <img 
                  src={member.img} 
                  alt={member.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-slate-900">{member.name}</h3>
                <p className="text-indigo-600 font-medium">{member.role}</p>
                <div className="flex justify-center space-x-4 mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                   {/* Social icons placeholders */}
                   <div className="w-8 h-8 rounded-full bg-slate-100 hover:bg-indigo-100 flex items-center justify-center cursor-pointer text-slate-600 hover:text-indigo-600">
                      <Globe size={16} />
                   </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
