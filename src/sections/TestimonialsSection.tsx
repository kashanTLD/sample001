"use client";

import {
  useScrollAnimation,
  useStaggeredAnimation,
} from "@/hooks/useScrollAnimation";
import { useState, useEffect } from "react";

interface TestimonialsSectionProps {
  title: string;
  description: string;
  testimonials: Testimonial[];
  theme?: {
    primaryColor: string;
    secondaryColor: string;
    accentColor?: string;
  };
}

interface Testimonial {
  name: string;
  role: string;
  text: string;
  company: string;
  rating?: number;
}

export default function TestimonialsSection({ title, description, testimonials, theme }: TestimonialsSectionProps) {
  const { ref: titleRef, isVisible: titleVisible } =
    useScrollAnimation<HTMLHeadingElement>({ threshold: 0.2 });
  const { ref: descRef, isVisible: descVisible } =
    useScrollAnimation<HTMLParagraphElement>({ threshold: 0.2 });
  const { ref: gridRef, visibleItems } = useStaggeredAnimation(
    testimonials.length,
    150
  );

  // Theme colors with fallbacks
  const primaryColor = theme?.primaryColor || '#000000';
  const secondaryColor = theme?.secondaryColor || '#666666';
  const accentColor = theme?.accentColor || primaryColor;

  // Interactive state
  const [activeTestimonial, setActiveTestimonial] = useState<number>(0);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    
    // Auto-rotate testimonials
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section 
      id="testimonials" 
      className="relative min-h-screen overflow-hidden bg-white"
    >
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Animated quote marks */}
        <div 
          className="absolute top-20 left-10 text-9xl opacity-5 animate-float-slow"
          style={{ 
            color: primaryColor,
            fontFamily: 'serif',
            animationDuration: '8s'
          }}
        >
          "
        </div>
        <div 
          className="absolute bottom-20 right-10 text-9xl opacity-5 animate-float-reverse"
          style={{ 
            color: secondaryColor,
            fontFamily: 'serif',
            animationDuration: '10s'
          }}
        >
          "
        </div>

        {/* Floating testimonial cards background */}
        {testimonials.slice(0, 3).map((_, index) => (
          <div
            key={index}
            className="absolute w-32 h-20 bg-white/5 backdrop-blur-sm rounded-2xl animate-float-slow"
            style={{
              left: `${20 + index * 25}%`,
              top: `${30 + index * 20}%`,
              animationDelay: `${index * 2}s`,
              animationDuration: `${6 + index * 2}s`,
              transform: `rotate(${index * 15}deg)`
            }}
          ></div>
        ))}

        {/* Gradient mesh overlay */}
        <div 
          className="absolute inset-0 opacity-25"
          style={{
            background: `radial-gradient(ellipse at center, ${primaryColor}10 0%, transparent 70%), 
                        radial-gradient(ellipse at top right, ${secondaryColor}08 0%, transparent 60%)`,
            mixBlendMode: 'multiply'
          }}
        ></div>
      </div>

      <div className="relative z-10 min-h-screen flex items-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          {/* Section Header */}
          <div className="text-center mb-16 lg:mb-20">
            <h2
              ref={titleRef}
              className={`text-display-lg sm:text-display-xl md:text-display-xl lg:text-display-xl mb-6 transition-all duration-1000 ${
                titleVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ 
                color: primaryColor,
                textShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
              }}
            >
              {title}
            </h2>
            <p
              ref={descRef}
              className={`text-description-lg sm:text-description-xl md:text-description-xl max-w-4xl mx-auto leading-relaxed transition-all duration-1000 delay-200 ${
                descVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ 
                color: secondaryColor,
                textShadow: '0 1px 5px rgba(0, 0, 0, 0.1)'
              }}
            >
              {description}
            </p>
          </div>

          {/* Innovative Testimonial Showcase */}
          <div className="relative">
            {/* Main Featured Testimonial */}
            <div className="relative mb-16">
              <div 
                className="relative bg-white/15 backdrop-blur-xl rounded-3xl p-8 lg:p-12 border border-white/20 shadow-black/20 shadow-2xl transition-all duration-1000"
              >
                {/* Quote Icon */}
                <div 
                  className="absolute -top-6 left-8 w-12 h-12 rounded-full flex items-center justify-center shadow-lg"
                  style={{
                    background: `linear-gradient(135deg, ${primaryColor} 0%, ${accentColor} 100%)`,
                    color: '#ffffff'
                  }}
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/>
                  </svg>
                </div>

                {/* Testimonial Content */}
                <div className="pt-8">
                  <blockquote 
                    className="text-heading-lg lg:text-heading-xl font-medium leading-relaxed mb-8 transition-all duration-500"
                    style={{ 
                      color: primaryColor,
                      textShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
                    }}
                  >
                    "{testimonials[activeTestimonial]?.text}"
                  </blockquote>

                  {/* Author Info */}
                  <div className="flex items-center space-x-4">
                    <div 
                      className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white shadow-lg"
                      style={{
                        background: `linear-gradient(135deg, ${primaryColor} 0%, ${accentColor} 100%)`,
                        boxShadow: `0 8px 25px ${primaryColor}30`
                      }}
                    >
                      {testimonials[activeTestimonial]?.name.charAt(0)}
                    </div>
                    <div>
                      <h4 
                        className="text-heading-md font-bold"
                        style={{ color: primaryColor }}
                      >
                        {testimonials[activeTestimonial]?.name}
                      </h4>
                      <p 
                        className="text-body-md"
                        style={{ color: secondaryColor }}
                      >
                        {testimonials[activeTestimonial]?.role}
                      </p>
                      <p 
                        className="text-label-md font-semibold"
                        style={{ color: accentColor }}
                      >
                        {testimonials[activeTestimonial]?.company}
                      </p>
                    </div>
                  </div>

                  {/* Rating Stars */}
                  <div className="flex mt-6 space-x-1">
                    {Array.from({ length: 5 }, (_, i) => (
                      <svg
                        key={i}
                        className="w-6 h-6 transition-all duration-300 hover:scale-110"
                        style={{ 
                          color: i < (testimonials[activeTestimonial]?.rating || 5) ? accentColor : secondaryColor + '40',
                          filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))'
                        }}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonial Navigation Dots */}
            <div className="flex justify-center space-x-3 mb-12">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`w-4 h-4 rounded-full transition-all duration-300 ${
                    activeTestimonial === index ? 'scale-125' : 'scale-100'
                  }`}
                  style={{
                    background: activeTestimonial === index ? primaryColor : secondaryColor + '40',
                    boxShadow: activeTestimonial === index ? `0 0 20px ${primaryColor}40` : 'none'
                  }}
                ></button>
              ))}
            </div>

           

          
          </div>
        </div>
      </div>
    </section>
  );
}
