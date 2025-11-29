import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "CTO, TechFlow",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80",
    content: "Nexus delivered our project on time and exceeded our expectations. The team's expertise in cloud solutions is unmatched.",
    rating: 5
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Founder, StartUp Inc",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80",
    content: "Working with Nexus was a game-changer for our business. Their strategic approach to digital marketing doubled our leads.",
    rating: 5
  },
  {
    id: 3,
    name: "Emily Davis",
    role: "Marketing Director, GlobalTech",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80",
    content: "The UI/UX design team is phenomenal. They transformed our complex platform into an intuitive and beautiful experience.",
    rating: 5
  },
  {
    id: 4,
    name: "David Wilson",
    role: "CEO, FutureSystems",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80",
    content: "Reliable, professional, and innovative. Nexus is the partner you want when building scalable software solutions.",
    rating: 5
  },
  {
    id: 5,
    name: "Lisa Anderson",
    role: "Product Manager, Innovate",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80",
    content: "Their dedication to code quality and security is impressive. We feel safe knowing Nexus is handling our infrastructure.",
    rating: 5
  }
];

export const TestimonialSlider: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsToShow, setItemsToShow] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setItemsToShow(1);
      } else if (window.innerWidth < 1024) {
        setItemsToShow(2);
      } else {
        setItemsToShow(3);
      }
    };

    handleResize(); // Initialize
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, TESTIMONIALS.length - itemsToShow);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
  };

  return (
    <section className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-indigo-600 font-semibold tracking-wide uppercase text-sm">Testimonials</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold text-slate-900">What Our Clients Say</h2>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            Don't just take our word for it. Hear from the businesses we've helped transform.
          </p>
        </div>

        <div className="relative group px-4 md:px-12">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * (100 / itemsToShow)}%)` }}
            >
              {TESTIMONIALS.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="flex-shrink-0 px-4"
                  style={{ width: `${100 / itemsToShow}%` }}
                >
                  <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 h-full flex flex-col hover:-translate-y-2 hover:shadow-xl hover:bg-white transition-all duration-300">
                    <div className="flex items-center mb-6">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm mr-4"
                      />
                      <div>
                        <h4 className="font-bold text-slate-900 leading-none">{testimonial.name}</h4>
                        <p className="text-sm text-indigo-600 mt-1">{testimonial.role}</p>
                      </div>
                    </div>
                    
                    <div className="mb-6 flex-grow relative">
                      <Quote className="text-indigo-100 absolute -top-2 -left-2 w-10 h-10 -z-10" fill="currentColor" />
                      <p className="text-slate-600 italic leading-relaxed relative z-10">
                        "{testimonial.content}"
                      </p>
                    </div>

                    <div className="flex text-yellow-400 pt-4 border-t border-slate-200">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} size={16} fill="currentColor" />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-4 bg-white p-3 rounded-full shadow-lg text-slate-600 hover:text-indigo-600 hover:scale-110 transition-all z-20 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-4 bg-white p-3 rounded-full shadow-lg text-slate-600 hover:text-indigo-600 hover:scale-110 transition-all z-20 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            aria-label="Next testimonial"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  );
};
