'use client';

import Image from 'next/image';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { useState, useEffect } from 'react';
import { ThemeData } from '@/types/template';

interface HeroSectionProps {
  title: string;
  subtitle: string;
  description: string;
  ctaButton: {
    href: string;
    label: string;
  };
  backgroundImage?: string;
  images?: Array<{
    id: string;
    imageUrl: string;
    slotName: string;
    altText: string;
  }>;
  theme?: ThemeData;
}

export default function HeroSection({ title, subtitle, description, ctaButton, backgroundImage, images = [], theme }: HeroSectionProps) {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation<HTMLHeadingElement>({ threshold: 0.3 });
  const { ref: subtitleRef, isVisible: subtitleVisible } = useScrollAnimation<HTMLHeadingElement>({ threshold: 0.3 });
  const { ref: ctaRef, isVisible: ctaVisible } = useScrollAnimation<HTMLDivElement>({ threshold: 0.3 });
  
  // Get hero images from the images array
  const heroImages = images.filter(img => img.slotName.startsWith('hero-image-'));
  
  // Theme colors with fallbacks
  const primaryColor = theme?.primaryColor || '#000000';
  const secondaryColor = theme?.secondaryColor || '#666666';
  const accentColor = theme?.accentColor || primaryColor;
  
  // Floating elements animation state
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background gradient */}
      <div 
        className="absolute inset-0"
        style={{
          background: `linear-gradient(135deg, 
            ${primaryColor} 0%, 
            ${secondaryColor} 25%, 
            ${primaryColor} 50%, 
            ${secondaryColor} 75%, 
            ${primaryColor} 100%)`,
          backgroundSize: '400% 400%',
          animation: 'gradient-shift 8s ease infinite'
        }}
      ></div>
      
      {/* Floating geometric shapes */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large floating circles */}
        <div 
          className="absolute w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full blur-2xl animate-float-slow"
          style={{
            left: `${20 + (isClient ? mousePosition.x * 0.02 : 0)}%`,
            top: `${10 + (isClient ? mousePosition.y * 0.01 : 0)}%`,
            background: `radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 70%)`,
            filter: 'blur(40px)'
          }}
        ></div>
        <div 
          className="absolute w-40 h-40 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-80 lg:h-80 rounded-full blur-2xl animate-float-reverse"
          style={{
            right: `${15 + (isClient ? mousePosition.x * 0.015 : 0)}%`,
            bottom: `${20 + (isClient ? mousePosition.y * 0.02 : 0)}%`,
            background: `radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%)`,
            filter: 'blur(50px)'
          }}
        ></div>
        
        {/* Medium floating elements */}
        <div 
          className="absolute w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 animate-bounce-slow"
          style={{
            right: `${40 + (isClient ? mousePosition.x * 0.02 : 0)}%`,
            top: `${60 + (isClient ? mousePosition.y * 0.03 : 0)}%`,
            width: 0,
            height: 0,
            borderLeft: '8px solid transparent',
            borderRight: '8px solid transparent',
            borderBottom: `14px solid rgba(255, 255, 255, 0.4)`,
            filter: 'blur(0.5px)'
          }}
        ></div>
        
        {/* Small floating dots */}
        {[...Array(8)].map((_, i) => {
          // Use deterministic positioning to avoid hydration mismatches
          const positions = [
            { left: 10, top: 20 },
            { left: 80, top: 15 },
            { left: 25, top: 70 },
            { left: 90, top: 60 },
            { left: 15, top: 45 },
            { left: 75, top: 80 },
            { left: 50, top: 25 },
            { left: 35, top: 85 },
          ];
          const pos = positions[i] || { left: 50, top: 50 };
          
          return (
             <div
               key={i}
               className="absolute w-2 h-2 sm:w-3 sm:h-3 md:w-4 md:h-4 rounded-full animate-pulse"
               style={{
                 left: `${pos.left}%`,
                 top: `${pos.top}%`,
                 animationDelay: `${i * 0.5}s`,
                 animationDuration: `${2 + (i * 0.3)}s`,
                 background: 'rgba(255, 255, 255, 0.7)',
                 filter: 'blur(0.5px)'
               }}
             ></div>
          );
        })}
      </div>

      {/* Hero images overlay */}
      {heroImages.length > 0 && (
        <div className="absolute inset-0 hero-images-overlay">
          {heroImages.slice(0, 3).map((img, index) => (
            <div
              key={img.id}
              className={`absolute hero-image-${index + 1} animate-float-image`}
              style={{
                animationDelay: `${index * 0.8}s`,
                animationDuration: `${4 + index * 0.5}s`,
              }}
            >
               <Image
                 src={img.imageUrl}
                 alt={img.altText}
                 width={150 + index * 30}
                 height={150 + index * 30}
                 className="object-cover rounded-2xl shadow-2xl opacity-90 transition-opacity duration-500 w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 lg:w-48 lg:h-48"
                 quality={85}
               />
            </div>
          ))}
        </div>
      )}

      {/* Main content container */}
      <div className="relative z-10 min-h-screen flex flex-col lg:flex-row">
        {/* Left side - Content */}
        <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12 lg:py-0">
          <div className="max-w-2xl text-center lg:text-left">
            <div className="hero-content-wrapper">
              <h1 
                ref={titleRef}
                className={`text-display-2xl sm:text-display-xl md:text-display-2xl lg:text-display-2xl xl:text-display-2xl mb-4 sm:mb-6 transition-all duration-1000 ${
                  titleVisible 
                    ? 'opacity-100 translate-x-0' 
                    : 'opacity-0 -translate-x-12'
                }`}
                style={{ 
                  color: '#ffffff',
                  textShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
                }}
              >
                {title}
              </h1>
              
              {subtitle && (
                <h2 
                  ref={subtitleRef}
                  className={`text-description-lg sm:text-description-xl md:text-description-xl mb-6 sm:mb-8 transition-all duration-1000 delay-200 ${
                    subtitleVisible 
                      ? 'opacity-100 translate-x-0' 
                      : 'opacity-0 -translate-x-12'
                  }`}
                  style={{ 
                    color: 'rgba(255, 255, 255, 0.9)',
                    textShadow: '0 2px 10px rgba(0, 0, 0, 0.2)'
                  }}
                >
                  {subtitle}
                </h2>
              )}
            
              {ctaButton && (
                <div 
                  ref={ctaRef}
                  className={`transition-all duration-1000 delay-600 ${
                    ctaVisible 
                      ? 'opacity-100 translate-x-0' 
                      : 'opacity-0 -translate-x-12'
                  }`}
                >
                  <a
                    href={ctaButton.href}
                    className="inline-block px-6 py-3 sm:px-8 sm:py-4 text-label-lg sm:text-label-lg rounded-full transition-all duration-300 hover:scale-105 group relative overflow-hidden"
                    style={{
                      background: 'linear-gradient(135deg, #ffffff 0%, rgba(255, 255, 255, 0.95) 100%)',
                      color: primaryColor,
                      boxShadow: '0 8px 30px rgba(0, 0, 0, 0.2)'
                    }}
                  >
                    <span className="relative z-10">{ctaButton.label}</span>
                    <div 
                      className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                      style={{ background: primaryColor }}
                    ></div>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right side - Visual elements */}
        <div className="flex-1 relative hidden lg:flex items-center justify-center">
          <div 
            className="relative flex items-center justify-center"
            style={{
              width: '300px',
              height: '300px'
            }}
          >
             {/* Central visual element */}
             <div 
               className="relative flex items-center justify-center"
               style={{
                 width: '150px',
                 height: '150px'
               }}
             >
               <div 
                 className="animate-spin-slow absolute"
                 style={{
                   width: '150px',
                   height: '150px',
                   border: '2px solid rgba(255, 255, 255, 0.3)',
                   borderRadius: '50%',
                   borderTopColor: 'rgba(255, 255, 255, 1)',
                   borderRightColor: 'rgba(255, 255, 255, 1)'
                 }}
               ></div>
               <div 
                 className="animate-spin-reverse absolute"
                 style={{
                   width: '120px',
                   height: '120px',
                   border: '2px solid rgba(255, 255, 255, 0.2)',
                   borderRadius: '50%',
                   borderBottomColor: 'rgba(255, 255, 255, 1)',
                   borderLeftColor: 'rgba(255, 255, 255, 1)'
                 }}
               ></div>
               <div 
                 className="relative flex items-center justify-center"
                 style={{
                   width: '60px',
                   height: '60px',
                   background: 'radial-gradient(circle, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0.8) 100%)',
                   borderRadius: '50%',
                   boxShadow: '0 0 30px rgba(255, 255, 255, 0.5)'
                 }}
               >
                 <div 
                   className="animate-pulse-glow"
                   style={{
                     width: '30px',
                     height: '30px',
                     background: primaryColor,
                     borderRadius: '50%',
                     boxShadow: '0 0 20px rgba(0, 0, 0, 0.3)'
                   }}
                 ></div>
               </div>
             </div>
             
             {/* Orbiting elements */}
             <div 
               className="absolute inset-0"
               style={{
                 width: '100%',
                 height: '100%'
               }}
             >
               {[...Array(6)].map((_, i) => (
                 <div
                   key={i}
                   className="absolute"
                   style={{
                     width: '10px',
                     height: '10px',
                     background: 'rgba(255, 255, 255, 1)',
                     borderRadius: '50%',
                     top: '50%',
                     left: '50%',
                     transformOrigin: '0 0',
                     animation: 'orbit 6s linear infinite',
                     animationDelay: `${i * 0.5}s`,
                     boxShadow: '0 0 10px rgba(255, 255, 255, 0.5)',
                     transform: `rotate(${i * 60}deg) translateX(120px) rotate(${-i * 60}deg)`
                   }}
                 ></div>
               ))}
             </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="animate-bounce">
          <div 
            className="w-5 h-8 sm:w-6 sm:h-10 border-2 rounded-full flex justify-center"
            style={{ borderColor: 'rgba(255, 255, 255, 0.5)' }}
          >
            <div 
              className="w-1 h-2 sm:h-3 rounded-full mt-1 sm:mt-2 animate-pulse"
              style={{ background: 'rgba(255, 255, 255, 0.7)' }}
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
}
