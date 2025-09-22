"use client";

import Link from "next/link";
import Image from "next/image";
 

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
  // Theme colors with fallbacks
  const primaryColor = themeData?.primaryColor || '#000000';
  const accentColor = themeData?.accentColor || primaryColor;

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
      id="contact"
      className="border-t"
      style={{ background: '#0B0B0C', borderColor: 'rgba(255,255,255,0.08)' }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Brand (centered) */}
        <div className="flex flex-col items-center text-center gap-3">
          {logoImage && (
            <Image
              src={logoImage}
              alt={`${businessName} logo`}
              width={180}
              height={54}
              className="h-12 w-auto"
            />
          )}
          <h3 className="text-heading-sm font-semibold" style={{ color: '#FFFFFF' }}>
            {businessName}
          </h3>
          {businessDescription && (
            <p className="max-w-2xl text-body-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>
              {businessDescription}
            </p>
          )}
        </div>

        {/* Links (centered) */}
        <nav className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3">
          {[
            { href: "#home", label: "Home" },
            { href: "#about", label: "About" },
            { href: "#services", label: "Services" },
            { href: "#testimonials", label: "Testimonials" },
            { href: "#gallery", label: "Gallery" },
            { href: "#contact", label: "Contact" },
          ].map((link, i) => (
            <Link
              key={i}
              href={link.href}
              className="text-body-sm transition-colors"
              style={{ color: 'rgba(255,255,255,0.8)' }}
            >
              <span className="hover:underline" style={{ textDecorationColor: accentColor }}>{link.label}</span>
            </Link>
          ))}
        </nav>

        {/* Social (centered) */}
        {businessData?.socialLinks && businessData.socialLinks.length > 0 && (
          <div className="mt-6 flex justify-center gap-2">
            {businessData.socialLinks.map((social, index) => {
              const iconPath = getSocialIcon(social.platform);
              return (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-md flex items-center justify-center border transition-colors hover:bg-white/10"
                  style={{ borderColor: 'rgba(255,255,255,0.12)', color: '#FFFFFF' }}
                  title={`Follow us on ${social.platform}`}
                >
                  {iconPath ? (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      {iconPath}
                    </svg>
                  ) : (
                    <span className="text-xs">{social.platform}</span>
                  )}
                </a>
              );
            })}
          </div>
        )}

        {/* Divider */}
        <div className="mt-10 border-t" style={{ borderColor: 'rgba(255,255,255,0.08)' }} />

        {/* Copyright */}
        <div className="mt-6 flex flex-col items-center gap-3 text-center">
          <p className="text-body-xs" style={{ color: 'rgba(255,255,255,0.6)' }}>
            {copyright || `© ${new Date().getFullYear()} ${businessName}. All rights reserved.`}
          </p>
          <div className="flex items-center gap-4 text-body-xs" style={{ color: 'rgba(255,255,255,0.6)' }}>
            <span>Privacy</span>
            <span className="opacity-30">•</span>
            <span>Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
