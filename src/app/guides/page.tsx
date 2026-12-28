import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { BookOpen, ArrowRight, Clock, ShieldCheck } from 'lucide-react';
import { OPS_GUIDES } from '@/data/guides';

const baseUrl = 'https://opsmanual-pro.vercel.app';

export const metadata: Metadata = {
  title: 'Small Business SOP, HR Handbook & OSHA 1910 Guides (2026) | OpsManual Pro',
  description:
    'Actionable operational playbooks for SMB owners: employee handbook risk checklists, restaurant opening/closing SOPs, OSHA 1910 safety compliance, and 1-page shift systems.',
  alternates: { canonical: `${baseUrl}/guides` },
  openGraph: {
    title: 'Small Business SOP, HR Handbook & OSHA 1910 Guides | OpsManual Pro',
    description:
      'Step-by-step operations, HR handbook, and workplace safety guides built for restaurants, clinics, gyms, and service SMBs.',
    url: `${baseUrl}/guides`,
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'OpsManual Pro Guides' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
  },
};

export default function OpsGuidesIndexPage() {
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'OpsManual Pro SMB Operations & Compliance Guides',
    url: `${baseUrl}/guides`,
    dateModified: '2026-12-28',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: OPS_GUIDES.map((g, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${baseUrl}/guides/${g.slug}`,
        name: g.h1,
      })),
    },
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />

      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
          <BookOpen className="h-3.5 w-3.5" />
          <span>SMB Operations &amp; Compliance Library</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
          Small Business SOP, HR &amp; OSHA Safety Guides
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed">
          Field-tested operations playbooks for small business owners and managers: building employee handbooks that hold up, locking in restaurant food-safety and cash logs, passing OSHA 1910 checks, and structuring shift checklists teams actually follow.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {OPS_GUIDES.map((guide) => (
          <Link
            key={guide.slug}
            href={`/guides/${guide.slug}`}
            className="group rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 hover:border-emerald-500/50 transition flex flex-col justify-between space-y-5"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="rounded bg-emerald-500/15 px-2.5 py-0.5 font-semibold text-emerald-300 border border-emerald-500/20">
                  {guide.category}
                </span>
                <span className="inline-flex items-center gap-1 text-zinc-500">
                  <Clock className="h-3.5 w-3.5" />
                  {guide.readTime}
                </span>
              </div>
              <h2 className="text-lg font-bold text-white group-hover:text-emerald-300 transition leading-snug">
                {guide.h1}
              </h2>
              <p className="text-xs text-zinc-400 leading-relaxed">{guide.description}</p>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 group-hover:text-emerald-300">
              <span>Read Operations Guide</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </div>
          </Link>
        ))}
      </div>

      <section className="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
            <ShieldCheck className="h-4 w-4" />
            <span>49 Editable Word (.docx) &amp; Printable PDF Kits</span>
          </div>
          <h2 className="text-xl font-bold text-white">Deploy Your Industry SOP &amp; Handbook Kit Today</h2>
          <p className="text-xs text-zinc-400 max-w-xl leading-relaxed">
            Customize ready-made opening/closing checklists, OSHA safety logs, and employee handbook policies tailored to your exact business vertical.
          </p>
        </div>
        <Link
          href="/#industries"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 px-5 py-3 text-xs font-bold text-zinc-950 transition shrink-0"
        >
          <span>Browse 49 Industry Kits</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
