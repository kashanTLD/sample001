"use client";

import Image from "next/image";
import {
  useScrollAnimation,
  useStaggeredAnimation,
} from "@/hooks/useScrollAnimation";
import { useState, useEffect } from "react";

interface AboutSectionProps {
  title: string;
  description: string;
  features: string[];
  ctaButton: {
    href: string;
    label: string;
  };
  image?: string;
  images?: Array<{
    slotName: string;
    imageUrl: string;
    category?: string;
  }>;
  theme?: {
    primaryColor: string;
    secondaryColor: string;
    accentColor?: string;
  };
}

export default function AboutSection({
  title,
  description,
  features,
  ctaButton,
  image,
  images = [],
  theme,
}: AboutSectionProps) {
  const { ref: titleRef, isVisible: titleVisible } =
    useScrollAnimation<HTMLHeadingElement>({ threshold: 0.2 });
  const { ref: descRef, isVisible: descVisible } =
    useScrollAnimation<HTMLParagraphElement>({ threshold: 0.2 });
  const { ref: featuresRef, visibleItems } = useStaggeredAnimation(
    features.length,
    100
  );
  const { ref: imageRef, isVisible: imageVisible } =
    useScrollAnimation<HTMLDivElement>({ threshold: 0.2 });

  // Theme colors with fallbacks
  const primaryColor = theme?.primaryColor || '#000000';
  const secondaryColor = theme?.secondaryColor || '#666666';
  const accentColor = theme?.accentColor || primaryColor;

  // Animation state
  const [isClient, setIsClient] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);
  
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Get about images from the images array
  const aboutImages = images.filter(img => 
    img.slotName.includes('about') || img.category === 'about'
  );

  return (
    <section
      id="about"
      className="relative min-h-screen overflow-hidden bg-white"
    >
      {/* Hero Section with Full-Width Background */}
      <div className="relative h-screen flex items-center justify-center">
        {/* Background Image/Video */}
        <div className="absolute inset-0 z-0">
          {aboutImages.length > 0 ? (
            <Image
              src={aboutImages[0].imageUrl}
              alt="About us hero"
              fill
              className="object-cover"
              priority
            />
          ) : image ? (
            <Image
              src={image}
              alt="About us hero"
              fill
              className="object-cover"
              priority
            />
          ) : (
            <div 
              className="w-full h-full"
              style={{
                background: `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`
              }}
            />
          )}
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-6">
          <h1
            ref={titleRef}
            className={`text-5xl md:text-6xl lg:text-7xl font-bold mb-6 transition-all duration-1000 ${
              titleVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
            style={{ 
              textShadow: '0 4px 20px rgba(0, 0, 0, 0.5)'
            }}
          >
            {title}
          </h1>
          
          <p
            ref={descRef}
            className={`text-xl md:text-2xl mb-8 leading-relaxed transition-all duration-1000 delay-200 ${
              descVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
            style={{ 
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.5)'
            }}
          >
            {description}
          </p>

          {ctaButton && (
            <div className="transition-all duration-1000 delay-400">
              <a
                href={ctaButton.href}
                className="inline-block px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                style={{
                  background: `linear-gradient(135deg, ${primaryColor} 0%, ${accentColor} 100%)`,
                  color: '#ffffff',
                  boxShadow: `0 8px 30px ${primaryColor}40`
                }}
              >
                {ctaButton.label}
              </a>
            </div>
          )}
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </div>

      {/* Company Story Section */}
      <div className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Content */}
              <div>
                <h2 
                  className="text-4xl md:text-5xl font-bold mb-8"
                  style={{ color: primaryColor }}
                >
                  Our Story
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                  We are passionate about delivering exceptional results and building lasting relationships with our clients. 
                  Our journey began with a simple mission: to provide innovative solutions that make a real difference.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                  Today, we continue to push boundaries and set new standards in our industry, always putting our clients' 
                  needs at the forefront of everything we do.
                </p>
                
                {/* Stats */}
                <div className="grid grid-cols-2 gap-8">
                  <div className="text-center">
                    <div 
                      className="text-3xl font-bold mb-2"
                      style={{ color: primaryColor }}
                    >
                      10+
                    </div>
                    <div className="text-gray-600">Years Experience</div>
                  </div>
                  <div className="text-center">
                    <div 
                      className="text-3xl font-bold mb-2"
                      style={{ color: primaryColor }}
                    >
                      500+
                    </div>
                    <div className="text-gray-600">Happy Clients</div>
                  </div>
                </div>
              </div>

              {/* Image Grid */}
              <div className="relative">
                {aboutImages.length > 1 ? (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-4">
                      <div className="relative h-64 rounded-2xl overflow-hidden shadow-lg">
                        <Image
                          src={aboutImages[1].imageUrl}
                          alt="About us 1"
                          fill
                          className="object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="relative h-32 rounded-2xl overflow-hidden shadow-lg">
                        <Image
                          src={aboutImages[2]?.imageUrl || aboutImages[1].imageUrl}
                          alt="About us 2"
                          fill
                          className="object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="relative h-32 rounded-2xl overflow-hidden shadow-lg">
                        <Image
                          src={aboutImages[3]?.imageUrl || aboutImages[1].imageUrl}
                          alt="About us 3"
                          fill
                          className="object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="relative h-64 rounded-2xl overflow-hidden shadow-lg">
                        <Image
                          src={aboutImages[4]?.imageUrl || aboutImages[1].imageUrl}
                          alt="About us 4"
                          fill
                          className="object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="relative h-96 rounded-2xl overflow-hidden shadow-lg">
                    <Image
                      src={aboutImages[0]?.imageUrl || image || '/placeholder-about.jpg'}
                      alt="About us"
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      {features && features.length > 0 && (
        <div className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 
                  className="text-4xl md:text-5xl font-bold mb-6"
                  style={{ color: primaryColor }}
                >
                  Why Choose Us
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  We deliver exceptional value through our commitment to excellence and innovation
                </p>
              </div>

              <div ref={featuresRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className={`group relative p-8 rounded-2xl transition-all duration-500 hover:scale-105 hover:shadow-xl ${
                      visibleItems.includes(index)
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-8"
                    }`}
                    style={{
                      background: `linear-gradient(135deg, ${primaryColor}05 0%, ${accentColor}08 100%)`,
                      border: `1px solid ${primaryColor}20`
                    }}
                    onMouseEnter={() => setActiveFeature(index)}
                    onMouseLeave={() => setActiveFeature(-1)}
                  >
                    {/* Icon */}
                    <div 
                      className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110"
                      style={{
                        background: `linear-gradient(135deg, ${primaryColor} 0%, ${accentColor} 100%)`,
                        boxShadow: `0 8px 25px ${primaryColor}30`
                      }}
                    >
                      <svg
                        className="w-8 h-8 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>

                    {/* Content */}
                    <h3 
                      className="text-xl font-semibold mb-4"
                      style={{ color: primaryColor }}
                    >
                      {feature}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      We deliver exceptional results through our proven methodology and attention to detail.
                    </p>

                    {/* Hover Effect */}
                    <div 
                      className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{
                        background: `linear-gradient(135deg, ${primaryColor}08 0%, ${accentColor}12 100%)`
                      }}
                    ></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      {ctaButton && (
        <div 
          className="py-20 text-center text-white"
          style={{
            background: `linear-gradient(135deg, ${primaryColor} 0%, ${accentColor} 100%)`
          }}
        >
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to Get Started?
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Let's work together to achieve your goals and exceed your expectations.
              </p>
              <a
                href={ctaButton.href}
                className="inline-block px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-2xl bg-white text-gray-900"
              >
                {ctaButton.label}
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}