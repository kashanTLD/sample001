"use client";

import {
  useScrollAnimation,
  useStaggeredAnimation,
} from "@/hooks/useScrollAnimation";
import { Image as ImageType } from "@/types/template";
import Image from "next/image";
import { useState, useEffect } from "react";

interface Service {
  name: string;
  description: string;
  price: string;
  features: string[];
}

interface ServicesSectionProps {
  title: string;
  description: string;
  services: Service[];
  theme?: {
    primaryColor: string;
    secondaryColor: string;
    accentColor?: string;
  };
  images: ImageType[];
}

export default function ServicesSection({
  title,
  description,
  services,
  theme,
  images,
}: ServicesSectionProps) {
  const { ref: titleRef, isVisible: titleVisible } =
    useScrollAnimation<HTMLHeadingElement>({ threshold: 0.2 });
  const { ref: descRef, isVisible: descVisible } =
    useScrollAnimation<HTMLParagraphElement>({ threshold: 0.2 });
  const { ref: gridRef, visibleItems } = useStaggeredAnimation(
    services.length,
    200
  );

  // Theme colors with fallbacks
  const primaryColor = theme?.primaryColor || '#000000';
  const secondaryColor = theme?.secondaryColor || '#666666';

  // Interactive state
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <section 
      id="services" 
      className="relative min-h-screen overflow-hidden"
      style={{
        background: `linear-gradient(135deg, 
          ${primaryColor}05 0%, 
          ${secondaryColor}08 25%, 
          ${primaryColor}10 50%, 
          ${secondaryColor}06 75%, 
          ${primaryColor}05 100%)`,
        backgroundSize: '400% 400%',
        animation: 'gradient-shift 15s ease infinite'
      }}
    >
      {/* Floating Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large floating orbs */}
        <div 
          className="absolute w-96 h-96 sm:w-[500px] sm:h-[500px] rounded-full blur-3xl animate-float-slow"
          style={{
            left: `${10 + (isClient ? Math.sin(Date.now() / 10000) * 5 : 0)}%`,
            top: `${20 + (isClient ? Math.cos(Date.now() / 12000) * 3 : 0)}%`,
            background: `radial-gradient(circle, ${primaryColor}20 0%, ${primaryColor}10 30%, transparent 70%)`,
            filter: 'blur(60px)',
            boxShadow: `0 0 80px ${primaryColor}15`
          }}
        ></div>
        
        <div 
          className="absolute w-80 h-80 sm:w-[400px] sm:h-[400px] rounded-full blur-3xl animate-float-reverse"
          style={{
            right: `${15 + (isClient ? Math.sin(Date.now() / 15000) * 4 : 0)}%`,
            bottom: `${25 + (isClient ? Math.cos(Date.now() / 18000) * 2 : 0)}%`,
            background: `radial-gradient(circle, ${secondaryColor}18 0%, ${secondaryColor}08 30%, transparent 70%)`,
            filter: 'blur(50px)',
            boxShadow: `0 0 70px ${secondaryColor}12`
          }}
        ></div>

        {/* Decorative mesh overlay */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            background: `radial-gradient(ellipse at top left, ${primaryColor}08 0%, transparent 50%), 
                        radial-gradient(ellipse at bottom right, ${secondaryColor}06 0%, transparent 50%)`,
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

          {/* Advanced Interactive Service Cards */}
          <div
            ref={gridRef}
            className="flex items-center justify-center flex-wrap gap-8 lg:gap-12 w-full"
          >
            {services.map((service, index) => (
              <div
                key={index}
                className={`group relative transition-all duration-1000 ${
                  visibleItems.includes(index)
                    ? "opacity-100 translate-y-0 scale-100"
                    : "opacity-0 translate-y-12 scale-95"
                }`}
                style={{ animationDelay: `${index * 0.2}s` }}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Main Card Container */}
                <div className="relative h-full">
                  {/* Card Background with Glass Morphism */}
                  <div 
                    className="relative bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 overflow-hidden"
                    style={{
                      boxShadow: hoveredCard === index 
                        ? `0 25px 50px ${primaryColor}20, 0 0 0 1px ${primaryColor}30`
                        : `0 10px 30px ${primaryColor}10`
                    }}
                  >
                    {/* Image Section */}
                    <div className="relative mb-6">
                      <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                        <Image
                          src={
                            images.find(img => img.slotName === `services-image-${index + 1}`)?.imageUrl ||
                            "https://images.pexels.com/photos/6195895/pexels-photo-6195895.jpeg"
                          }
                          alt={
                            images.find(img => img.slotName === `services-image-${index + 1}`)?.altText ||
                            `${service.name} service`
                          }
                          width={400}
                          height={400}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
                      </div>
                      
                      {/* Floating Price Badge */}
                      <div 
                        className="absolute -top-3 -right-3 px-4 py-2 rounded-full shadow-lg transition-all duration-300 group-hover:scale-110"
                        style={{
                          background: `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`,
                          color: '#ffffff'
                        }}
                      >
                        <span className="text-sm font-bold">{service.price}</span>
                      </div>

                      {/* Service Icon Overlay */}
                      <div className="absolute top-4 left-4 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="space-y-4">
                      {/* Service Title */}
                      <h3 
                        className="text-heading-lg font-bold transition-colors duration-300"
                        style={{ 
                          color: primaryColor,
                          textShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
                        }}
                      >
                        {service.name}
                      </h3>

                      {/* Service Description */}
                      <p 
                        className="text-body-md leading-relaxed transition-colors duration-300"
                        style={{ 
                          color: secondaryColor,
                          textShadow: '0 1px 2px rgba(0, 0, 0, 0.1)'
                        }}
                      >
                        {service.description}
                      </p>

                      {/* Features List */}
                      {service.features?.length > 0 && (
                        <div className="space-y-3">
                          <h4 
                            className="text-label-md font-semibold"
                            style={{ color: primaryColor }}
                          >
                            What&apos;s Included:
                          </h4>
                          <ul className="space-y-2">
                            {service.features.slice(0, 4).map((feature, featureIndex) => (
                              <li 
                                key={featureIndex} 
                                className="flex items-start space-x-3 transition-all duration-300 hover:translate-x-1"
                              >
                                <div 
                                  className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                                  style={{
                                    background: `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`,
                                    boxShadow: `0 2px 8px ${primaryColor}30`
                                  }}
                                >
                                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                  </svg>
                                </div>
                                <span 
                                  className="text-body-sm"
                                  style={{ color: secondaryColor }}
                                >
                                  {feature}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Interactive CTA Button */}
                      <div className="pt-4">
                        <button 
                          className="w-full px-6 py-3 rounded-xl transition-all duration-300 hover:scale-105 group relative overflow-hidden"
                          style={{
                            background: `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`,
                            color: '#ffffff',
                            boxShadow: `0 8px 25px ${primaryColor}30`
                          }}
                        >
                          <span className="relative z-10 font-semibold">Get Started</span>
                          <div 
                            className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                            style={{ background: 'rgba(255, 255, 255, 0.2)' }}
                          ></div>
                        </button>
                      </div>
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute -top-2 -left-2 w-4 h-4 rounded-full animate-pulse"
                         style={{ background: primaryColor, animationDelay: `${index * 0.5}s` }}></div>
                    <div className="absolute -bottom-2 -right-2 w-3 h-3 rounded-full animate-pulse"
                         style={{ background: secondaryColor, animationDelay: `${index * 0.7}s` }}></div>
                  </div>

                  {/* Hover Glow Effect */}
                  {hoveredCard === index && (
                    <div 
                      className="absolute inset-0 rounded-3xl blur-xl opacity-30 -z-10 transition-opacity duration-300"
                      style={{
                        background: `radial-gradient(circle, ${primaryColor}40 0%, transparent 70%)`,
                        filter: 'blur(20px)'
                      }}
                    ></div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Decorative Elements */}
          <div className="mt-20 text-center">
            <div className="inline-flex items-center space-x-4 px-8 py-4 bg-white/10 backdrop-blur-lg rounded-full border border-white/20">
              <div className="w-3 h-3 rounded-full animate-pulse" style={{ background: primaryColor }}></div>
              <span 
                className="text-body-md font-medium"
                style={{ color: secondaryColor }}
              >
                Professional Services Tailored to Your Needs
              </span>
              <div className="w-3 h-3 rounded-full animate-pulse" style={{ background: secondaryColor }}></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
