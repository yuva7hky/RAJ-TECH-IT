import React from 'react';
import { Contact } from '../components/sections/Contact';
import { FAQ } from '../components/sections/FAQ';
import { SEOHead } from '../components/seo/SEOHead';
import { SITE_CONFIG, buildAbsoluteUrl } from '../config/siteConfig';

export const ContactPage: React.FC = () => {
  return (
    <div className="space-y-12 pb-16">
      <SEOHead
        title={`Contact ${SITE_CONFIG.SITE_NAME} — Start Your Website or Web App Project`}
        description={`Reach ${SITE_CONFIG.SITE_NAME} via our project inquiry form, WhatsApp (${SITE_CONFIG.CONTACT_PHONE}), email (${SITE_CONFIG.CONTACT_EMAIL}), or Instagram (${SITE_CONFIG.SOCIAL.instagramHandle}).`}
        path="/contact"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: `Contact ${SITE_CONFIG.SITE_NAME}`,
          url: buildAbsoluteUrl('/contact'),
        }}
      />

      {/* 1. Main Project Enquiry & Direct Contact Section */}
      <Contact />

      {/* 2. Questions & Reassurance */}
      <FAQ />
    </div>
  );
};
