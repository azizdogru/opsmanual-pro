import React from 'react';

export function SeoSchema() {
  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'OpsManual Pro',
    description:
      'Turnkey industry SOPs, employee handbooks, onboarding roadmaps, and daily shift punchlists in editable Microsoft Word (.docx), Google Docs, and printable PDF formats.',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'All',
    url: 'https://opsmanual-pro.vercel.app',
    offers: {
      '@type': 'Offer',
      price: '39.00',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url: 'https://opsmanual-pro.vercel.app/#pricing',
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Can I edit these manuals with my company branding?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. All packages are delivered in unlocked, fully editable Microsoft Word (.docx) and Google Docs compatible formats so you can insert your logo and policies immediately.',
        },
      },
      {
        '@type': 'Question',
        name: 'Do these SOPs align with OSHA and federal workplace standards?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. Each industry manual maps operational workflows and HR policies directly to relevant OSHA 29 CFR 1910, FLSA, EEOC, or food/clinical safety references.',
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
