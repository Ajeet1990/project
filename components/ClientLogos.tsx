import React from 'react';

const CLIENTS = [
  { name: 'TechCorp', url: 'https://placehold.co/160x60/e2e8f0/475569?text=TechCorp' },
  { name: 'Innova', url: 'https://placehold.co/160x60/e2e8f0/475569?text=Innova' },
  { name: 'FastScale', url: 'https://placehold.co/160x60/e2e8f0/475569?text=FastScale' },
  { name: 'BlueSky', url: 'https://placehold.co/160x60/e2e8f0/475569?text=BlueSky' },
  { name: 'NexaGen', url: 'https://placehold.co/160x60/e2e8f0/475569?text=NexaGen' },
  { name: 'Orbit', url: 'https://placehold.co/160x60/e2e8f0/475569?text=Orbit' },
  { name: 'Vortex', url: 'https://placehold.co/160x60/e2e8f0/475569?text=Vortex' },
  { name: 'Zenith', url: 'https://placehold.co/160x60/e2e8f0/475569?text=Zenith' },
  { name: 'Apex', url: 'https://placehold.co/160x60/e2e8f0/475569?text=Apex' },
  { name: 'Horizon', url: 'https://placehold.co/160x60/e2e8f0/475569?text=Horizon' },
  { name: 'Quantum', url: 'https://placehold.co/160x60/e2e8f0/475569?text=Quantum' },
  { name: 'Synergy', url: 'https://placehold.co/160x60/e2e8f0/475569?text=Synergy' },
];

export const ClientLogos: React.FC = () => {
  return (
    <section className="py-16 bg-slate-50 border-t border-slate-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 text-center">
        <p className="text-sm font-semibold text-indigo-600 uppercase tracking-wider">Trusted Partners</p>
        <h3 className="mt-2 text-2xl font-bold text-slate-900">Powering Innovation for Industry Leaders</h3>
      </div>

      <div className="relative w-full overflow-hidden">
        {/* Gradient Masks for fading edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-slate-50 to-transparent z-10"></div>
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-slate-50 to-transparent z-10"></div>

        {/* Scrolling Track */}
        <div className="flex w-max animate-scroll hover:pause">
          {/* First set of logos */}
          <div className="flex">
            {CLIENTS.map((client, index) => (
              <div 
                key={`logo-1-${index}`} 
                className="flex items-center justify-center h-24 w-[160px] mx-6 sm:w-[200px] sm:mx-8 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              >
                <img 
                  src={client.url} 
                  alt={`${client.name} logo`} 
                  className="max-h-12 w-auto object-contain"
                />
              </div>
            ))}
          </div>
          
          {/* Duplicate set for seamless loop */}
          <div className="flex">
            {CLIENTS.map((client, index) => (
              <div 
                key={`logo-2-${index}`} 
                className="flex items-center justify-center h-24 w-[160px] mx-6 sm:w-[200px] sm:mx-8 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              >
                <img 
                  src={client.url} 
                  alt={`${client.name} logo`} 
                  className="max-h-12 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .hover\\:pause:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};