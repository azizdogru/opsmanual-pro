import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, Clock, CheckCircle2, ShieldCheck } from 'lucide-react';
import { OPS_GUIDES, getOpsGuideBySlug } from '@/data/guides';

interface Props {
  params: { slug: string };
}

const baseUrl = 'https://opsmanual-pro.vercel.app';

export function generateStaticParams() {
  return OPS_GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = getOpsGuideBySlug(params.slug);
  if (!guide) return { title: 'Guide Not Found' };

  const url = `${baseUrl}/guides/${guide.slug}`;
  return {
    title: `${guide.title} | OpsManual Pro`,
    description: guide.description,
    alternates: { canonical: url },
    openGraph: {
      title: guide.title,
      description: guide.description,
      url,
      type: 'article',
      publishedTime: `${guide.updatedAt}T00:00:00.000Z`,
      modifiedTime: `${guide.updatedAt}T00:00:00.000Z`,
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: guide.h1 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: guide.title,
      description: guide.description,
      images: ['/og-image.png'],
    },
  };
}

export default function OpsGuideDetailPage({ params }: Props) {
  const guide = getOpsGuideBySlug(params.slug);
  if (!guide) notFound();

  const url = `${baseUrl}/guides/${guide.slug}`;
  const siblingGuides = OPS_GUIDES.filter((g) => g.slug !== guide.slug);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.h1,
    description: guide.description,
    url,
    image: `${baseUrl}/og-image.png`,
    datePublished: guide.updatedAt,
    dateModified: guide.updatedAt,
    author: {
      '@type': 'Person',
      name: 'Aziz Dogru',
      jobTitle: 'Founder & Operational Systems Designer',
    },
    publisher: {
      '@type': 'Organization',
      name: 'OpsManual Pro',
      url: baseUrl,
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: guide.faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
      { '@type': 'ListItem', position: 2, name: 'Guides', item: `${baseUrl}/guides` },
      { '@type': 'ListItem', position: 3, name: guide.h1, item: url },
    ],
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <div className="space-y-4">
        <Link
          href="/guides"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-400 hover:text-emerald-400 transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All Operations &amp; SOP Guides</span>
        </Link>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="rounded bg-emerald-500/15 px-2.5 py-0.5 font-semibold text-emerald-300 border border-emerald-500/20">
            {guide.category}
          </span>
          <span className="inline-flex items-center gap-1 text-zinc-400">
            <Clock className="h-3.5 w-3.5" />
            {guide.readTime}
          </span>
          <span className="text-zinc-500">Updated {guide.updatedAt}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
          {guide.h1}
        </h1>

        <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">{guide.intro}</p>
      </div>

      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Editable Word (.docx) SOP &amp; Handbook Templates</span>
          </div>
          <p className="text-xs text-zinc-300">
            Download turnkey shift checklists, OSHA compliance logs, and employee handbooks built for your industry.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          {guide.targetLinks.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 px-3.5 py-2 text-xs font-bold text-zinc-950 transition"
            >
              <span>{t.label}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          ))}
        </div>
      </div>

      <article className="space-y-10">
        {guide.sections.map((sec, idx) => (
          <section key={idx} className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-white">{sec.heading}</h2>
            <div className="space-y-3 text-sm text-zinc-300 leading-relaxed">
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx}>{p}</p>
              ))}
            </div>

            {sec.bullets && (
              <ul className="space-y-2.5 pt-1">
                {sec.bullets.map((b, bIdx) => (
                  <li
                    key={bIdx}
                    className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-3.5 text-xs text-zinc-300 leading-relaxed flex items-start gap-2.5"
                  >
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}

            {sec.table && (
              <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-900/40">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-zinc-800 bg-zinc-900 text-zinc-200">
                    <tr>
                      {sec.table.headers.map((h, hIdx) => (
                        <th key={hIdx} className="px-4 py-3 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/80 text-zinc-300">
                    {sec.table.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-4 py-3 align-top leading-relaxed">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}
      </article>

      <section className="space-y-4 border-t border-zinc-800 pt-8">
        <h2 className="text-xl font-bold text-white">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {guide.faqs.map((faq, idx) => (
            <div key={idx} className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 space-y-2">
              <h3 className="text-sm font-bold text-white">{faq.question}</h3>
              <p className="text-xs text-zinc-300 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4 border-t border-zinc-800 pt-8">
        <h2 className="text-base font-bold text-white">More Small Business Operations Guides</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {siblingGuides.map((rel) => (
            <Link
              key={rel.slug}
              href={`/guides/${rel.slug}`}
              className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 hover:border-emerald-500/40 transition space-y-2"
            >
              <div className="text-[11px] font-semibold text-emerald-400">{rel.category}</div>
              <div className="text-xs font-bold text-white leading-snug">{rel.h1}</div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
