import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Mail, ExternalLink } from 'lucide-react';

export function FounderTrustCard() {
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Aziz Dogru',
    jobTitle: 'Founder & Operational Systems Designer',
    sameAs: ['https://www.linkedin.com/in/azizdogru/'],
    worksFor: {
      '@type': 'Organization',
      name: 'OpsManual Pro',
      url: 'https://opsmanual-pro.vercel.app',
    },
  };

  return (
    <section
      aria-label="Founder and Methodology"
      className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6 sm:p-8 shadow-xl"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      <div className="flex flex-col sm:flex-row items-start gap-5">
        <div
          aria-hidden="true"
          className="shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600/20 via-indigo-600/20 to-slate-800 border border-blue-500/30 shadow-md flex items-center justify-center relative"
        >
          <span className="text-xl font-black tracking-tight text-white">AD</span>
          <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-slate-900 flex items-center justify-center">
            <ShieldCheck className="w-2.5 h-2.5 text-white" />
          </span>
        </div>

        <div className="flex-1 space-y-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-300 bg-blue-500/10 border border-blue-500/25 px-2.5 py-0.5 rounded-full mb-2">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Founder & Operational Systems Designer</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Aziz Dogru
            </h2>
            <p className="text-sm font-semibold text-slate-400">
              Independent Digital Product Publisher &bull; OpsManual Pro
            </p>
          </div>

          <p className="text-sm text-slate-300 leading-relaxed">
            OpsManual Pro is built and operated by <strong>Aziz Dogru</strong>, creating structured standard operating procedures, opening/closing shift checklists, OSHA/safety matrices, and employee onboarding handbooks for small business operators.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="https://www.linkedin.com/in/azizdogru/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3 py-1.5 rounded-lg transition"
            >
              <span>LinkedIn Profile</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-300 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/25 px-3 py-1.5 rounded-lg transition"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Contact Support Desk</span>
            </Link>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed pt-2 border-t border-slate-800">
            <strong className="text-slate-300">Scope Notice:</strong> OpsManual Pro provides independent software templates, structured datasets, and productivity tools for informational and operational use.
          </p>
        </div>
      </div>
    </section>
  );
}
