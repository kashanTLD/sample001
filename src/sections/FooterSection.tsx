"use client";

import Link from "next/link";
import Image from "next/image";
import { useScrollAnimation, useStaggeredAnimation } from "@/hooks/useScrollAnimation";
import { useState, useEffect } from "react";

interface SocialLink {
  platform: string;
  url: string;
}

interface ThemeData {
  primaryColor: string;
  secondaryColor: string;
  accentColor?: string;
}

interface ServiceArea {
  city: string;
  region: string;
  description?: string;
}

interface BusinessData {
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
  socialLinks?: SocialLink[];
  serviceAreas?: ServiceArea[];
}

interface FooterSectionProps {
  businessName: string;
  businessDescription?: string;
  logoImage?: string;
  businessData?: BusinessData;
  themeData?: ThemeData;
  copyright?: string;
}

export default function FooterSection({
  businessName,
  businessDescription,
  logoImage,
  businessData,
  themeData,
  copyright,
}: FooterSectionProps) {
  const { ref: footerRef, isVisible: footerVisible } =
    useScrollAnimation<HTMLElement>({ threshold: 0.1 });
  const { ref: serviceAreasRef, visibleItems: serviceAreasVisible } = useStaggeredAnimation(
    businessData?.serviceAreas?.length || 0,
    100
  );
  const { ref: socialRef, visibleItems: socialVisible } = useStaggeredAnimation(
    businessData?.socialLinks?.length || 0,
    150
  );

  // Theme colors with fallbacks
  const primaryColor = themeData?.primaryColor || '#000000';
  const secondaryColor = themeData?.secondaryColor || '#666666';
  const accentColor = themeData?.accentColor || primaryColor;

  // Interactive state
  const [isClient, setIsClient] = useState(false);
  const [hoveredSocial, setHoveredSocial] = useState<string | null>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const getSocialIcon = (platform: string) => {
    const platformLower = platform.toLowerCase();
    switch (platformLower) {
      case "facebook":
        return (
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        );
      case "instagram":
        return (
          <>
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0 5.838a4 4 0 100 8 4 4 0 000-8zm6.406-2.845a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z"/>
          </>
        );
      case "twitter":
        return (
          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
        );
      case "linkedin":
        return (
          <>
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
          </>
        );
      case "youtube":
        return (
          <>
            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <footer
      ref={footerRef}
      id="contact"
      className="relative py-16 sm:py-20 lg:py-24 overflow-hidden"
      style={{
        background: `linear-gradient(135deg, 
          ${primaryColor} 0%, 
          ${secondaryColor} 25%, 
          ${primaryColor} 50%, 
          ${secondaryColor} 75%, 
          ${primaryColor} 100%)`,
        backgroundSize: '400% 400%',
        animation: 'gradient-shift 25s ease infinite'
      }}
    >
      {/* Subtle Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Smaller floating orbs */}
        <div 
          className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full blur-3xl animate-float-slow opacity-20"
          style={{
            left: `${20 + (isClient ? Math.sin(Date.now() / 30000) * 2 : 0)}%`,
            top: `${15 + (isClient ? Math.cos(Date.now() / 35000) * 1 : 0)}%`,
            background: `radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%)`,
            filter: 'blur(60px)'
          }}
        ></div>
        
        <div 
          className="absolute w-48 h-48 sm:w-64 sm:h-64 rounded-full blur-3xl animate-float-reverse opacity-15"
        style={{
            right: `${25 + (isClient ? Math.sin(Date.now() / 40000) * 3 : 0)}%`,
            bottom: `${20 + (isClient ? Math.cos(Date.now() / 45000) * 2 : 0)}%`,
            background: `radial-gradient(circle, rgba(255, 255, 255, 0.08) 0%, transparent 70%)`,
            filter: 'blur(50px)'
          }}
        ></div>

        {/* Fewer floating dots */}
        {[...Array(6)].map((_, i) => {
          const positions = [
            { left: 10, top: 20 },
            { left: 90, top: 15 },
            { left: 15, top: 80 },
            { left: 85, top: 75 },
            { left: 50, top: 10 },
            { left: 30, top: 90 },
          ];
          const pos = positions[i] || { left: 50, top: 50 };
          
          return (
            <div
              key={i}
              className="absolute w-2 h-2 sm:w-3 sm:h-3 rounded-full animate-pulse opacity-30"
        style={{
                left: `${pos.left}%`,
                top: `${pos.top}%`,
                animationDelay: `${i * 1}s`,
                animationDuration: `${3 + (i * 0.5)}s`,
                background: 'rgba(255, 255, 255, 0.6)',
                filter: 'blur(0.5px)'
              }}
            ></div>
          );
        })}
      </div>

      <div className="relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {/* Business Info Section */}
            <div className="md:col-span-2 lg:col-span-1">
              <div 
                className={`relative bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 transition-all duration-1000 ${
                  footerVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{
                  boxShadow: `0 15px 30px ${primaryColor}15`
                }}
              >
                {/* Logo */}
            {logoImage && (
              <div className="mb-6">
                <Image
                  src={logoImage}
                  alt={`${businessName} logo`}
                  width={200}
                  height={64}
                      className="h-12 w-auto hover:scale-105 transition-transform duration-300"
                />
              </div>
            )}

                {/* Business Name */}
                <h3 
                  className="text-heading-md font-bold mb-3"
                  style={{ color: '#ffffff' }}
                >
              {businessName}
            </h3>

                {/* Business Description */}
              {businessDescription && (
                  <p 
                    className="text-body-sm leading-relaxed mb-6"
                    style={{ color: 'rgba(255, 255, 255, 0.8)' }}
                  >
                  {businessDescription}
                </p>
              )}

            {/* Social Links */}
                {businessData?.socialLinks && businessData.socialLinks.length > 0 && (
                  <div ref={socialRef}>
                    <h4 
                      className="text-label-sm font-semibold mb-3"
                      style={{ color: '#ffffff' }}
                    >
                      Follow Us
                    </h4>
                    <div className="flex space-x-3">
                    {businessData.socialLinks.map((social, index) => {
                      const iconPath = getSocialIcon(social.platform);
                      return (
                        <a
                          key={index}
                          href={social.url}
                            className={`group relative transition-all duration-500 ${
                              socialVisible.includes(index)
                                ? "opacity-100 translate-y-0"
                                : "opacity-0 translate-y-4"
                            }`}
                            style={{ animationDelay: `${index * 0.1}s` }}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={`Follow us on ${social.platform}`}
                            onMouseEnter={() => setHoveredSocial(social.platform)}
                            onMouseLeave={() => setHoveredSocial(null)}
                          >
                            <div 
                              className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                              style={{
                                background: hoveredSocial === social.platform 
                                  ? `linear-gradient(135deg, ${primaryColor} 0%, ${accentColor} 100%)`
                                  : 'rgba(255, 255, 255, 0.1)',
                                boxShadow: hoveredSocial === social.platform 
                                  ? `0 6px 20px ${primaryColor}30`
                                  : '0 3px 10px rgba(255, 255, 255, 0.1)'
                              }}
                        >
                          {iconPath ? (
                            <svg
                                  className="w-5 h-5 text-white"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                            >
                              {iconPath}
                            </svg>
                          ) : (
                                <span className="text-xs text-white">{social.platform}</span>
                          )}
                            </div>
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}
              </div>
          </div>

            {/* Quick Links Section */}
            <div>
              <div 
                className={`relative bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 transition-all duration-1000 delay-200 ${
                  footerVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{
                  boxShadow: `0 15px 30px ${secondaryColor}15`
                }}
              >
                <h4 
                  className="text-heading-sm font-bold mb-6"
                  style={{ color: '#ffffff' }}
              >
                Quick Links
                </h4>

                <div className="space-y-3">
                  {[
                    { href: "#home", label: "Home" },
                    { href: "#about", label: "About" },
                    { href: "#services", label: "Services" },
                    { href: "#testimonials", label: "Testimonials" },
                    { href: "#gallery", label: "Gallery" },
                    { href: "#contact", label: "Contact" }
                  ].map((link, index) => (
                    <Link
                      key={index}
                      href={link.href}
                      className="group flex items-center space-x-3 transition-all duration-300 hover:translate-x-2"
                    >
                      <div 
                        className="w-1.5 h-1.5 rounded-full transition-all duration-300 group-hover:scale-125"
                        style={{ background: primaryColor }}
                      ></div>
                      <span 
                        className="text-body-sm transition-colors duration-300"
                        style={{ color: 'rgba(255, 255, 255, 0.8)' }}
                      >
                        {link.label}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Info Section */}
            <div>
              <div 
                className={`relative bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 transition-all duration-1000 delay-400 ${
                  footerVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{
                  boxShadow: `0 15px 30px ${accentColor}15`
                }}
              >
                <h4 
                  className="text-heading-sm font-bold mb-6"
                  style={{ color: '#ffffff' }}
                >
                  Contact Info
                </h4>

                <div className="space-y-4">
                  {/* Email */}
                  <div className="flex items-start space-x-3">
                    <div 
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{
                        background: `linear-gradient(135deg, ${primaryColor} 0%, ${accentColor} 100%)`,
                        boxShadow: `0 3px 10px ${primaryColor}30`
                      }}
                    >
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                      </svg>
                    </div>
                    <div>
                      <p 
                        className="text-label-xs font-semibold"
                        style={{ color: 'rgba(255, 255, 255, 0.9)' }}
                      >
                        Email
                      </p>
                      <p 
                        className="text-body-xs"
                        style={{ color: '#ffffff' }}
                      >
                        {businessData?.email}
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start space-x-3">
                    <div 
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{
                        background: `linear-gradient(135deg, ${primaryColor} 0%, ${accentColor} 100%)`,
                        boxShadow: `0 3px 10px ${primaryColor}30`
                      }}
                    >
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                      </svg>
                    </div>
                    <div>
                      <p 
                        className="text-label-xs font-semibold"
                        style={{ color: 'rgba(255, 255, 255, 0.9)' }}
                      >
                        Phone
                      </p>
                      <p 
                        className="text-body-xs"
                        style={{ color: '#ffffff' }}
                      >
                        {businessData?.phone}
                      </p>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex items-start space-x-3">
                    <div 
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{
                        background: `linear-gradient(135deg, ${primaryColor} 0%, ${accentColor} 100%)`,
                        boxShadow: `0 3px 10px ${primaryColor}30`
                      }}
                    >
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <div>
                      <p 
                        className="text-label-xs font-semibold"
                        style={{ color: 'rgba(255, 255, 255, 0.9)' }}
                      >
                        Address
                      </p>
                      <div 
                        className="text-body-xs"
                        style={{ color: '#ffffff' }}
                      >
                        <div>{businessData?.address.street}</div>
                        <div>
                          {businessData?.address.city}, {businessData?.address.state} {businessData?.address.zipCode}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Service Areas Section */}
            {businessData?.serviceAreas && businessData.serviceAreas.length > 0 && (
              <div>
                <div 
                  className={`relative bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 transition-all duration-1000 delay-600 ${
                      footerVisible
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-8"
                    }`}
                  style={{
                    boxShadow: `0 15px 30px ${primaryColor}15`
                  }}
                >
                  <h4 
                    className="text-heading-sm font-bold mb-6"
                    style={{ color: '#ffffff' }}
                  >
                    Service Areas
                  </h4>
                  <div
                    ref={serviceAreasRef}
                    className="space-y-3"
                  >
                    {businessData.serviceAreas.slice(0, 6).map((area, index) => (
                      <div
                        key={index}
                        className={`group relative bg-white/5 backdrop-blur-sm rounded-lg p-3 border border-white/10 transition-all duration-500 hover:bg-white/10 hover:scale-105 ${
                          serviceAreasVisible.includes(index)
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-4"
                        }`}
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <h5 
                          className="text-label-sm font-semibold mb-1"
                          style={{ color: '#ffffff' }}
                        >
                          {area.city}
                        </h5>
                        <p 
                          className="text-caption"
                          style={{ color: 'rgba(255, 255, 255, 0.7)' }}
                        >
                          {area.region}
                        </p>
                      </div>
                    ))}
                    {businessData.serviceAreas.length > 6 && (
                      <p 
                        className="text-caption text-center"
                        style={{ color: 'rgba(255, 255, 255, 0.6)' }}
                      >
                        +{businessData.serviceAreas.length - 6} more areas
                      </p>
                    )}
                  </div>
                  </div>
                </div>
              )}
          </div>

          {/* Copyright Section */}
          <div 
            className={`border-t border-white/20 pt-8 text-center transition-all duration-1000 delay-800 ${
                  footerVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
              >
            <div className="inline-flex items-center space-x-3 px-6 py-3 bg-white/10 backdrop-blur-lg rounded-full border border-white/20">
              <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: primaryColor }}></div>
              <p 
                className="text-body-sm font-medium"
                style={{ color: 'rgba(255, 255, 255, 0.8)' }}
              >
                {copyright || `© ${new Date().getFullYear()} ${businessName}. All rights reserved.`}
              </p>
              <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: accentColor }}></div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
