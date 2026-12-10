import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { INDUSTRY_MAP, INDUSTRIES } from '@/data/industries';
import CheckoutButton from '@/components/CheckoutButton';
import SopInteractiveViewer from '@/components/SopInteractiveViewer';
import {
  ShieldCheck,
  CheckCircle2,
  BookOpen,
  FileText,
  Clock,
  Layers,
  ChevronRight,
  Download,
  Users,
  Sparkles,
  Lock,
} from 'lucide-react';

interface Props {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return INDUSTRIES.map((kit) => ({
    slug: kit.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const kit = INDUSTRY_MAP[params.slug];
  if (!kit) return {};

  const title = kit.metaTitle || `${kit.name} SOP Template & Employee Handbook (Word .docx, Google Docs)`;
  const description =
    kit.metaDescription ||
    `Turnkey ${kit.name} Standard Operating Procedures (SOPs) and employee onboarding handbook. Fully editable in Microsoft Word (.docx), Google Docs, and printable PDF.`;

  const canonicalUrl = `https://opsmanual-pro.vercel.app/${params.slug}`;

  return {
    alternates: {
      canonical: canonicalUrl,
    },
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      url: `https://opsmanual-pro.vercel.app/${kit.slug}`,
    },
  };
}

export default function IndustryKitPage({ params }: Props) {
  const kit = INDUSTRY_MAP[params.slug];

  if (!kit) {
    notFound();
  }

  const pageUrl = `https://opsmanual-pro.vercel.app/${kit.slug}`;
  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: `${kit.name} SOP & Employee Handbook Kit`,
    description:
      kit.metaDescription ||
      `Turnkey ${kit.name} Standard Operating Procedures and onboarding handbook (${kit.verifiedPageCount} pages, ${kit.sopProcedureCount} SOPs).`,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Microsoft Word, Google Docs, PDF',
    url: pageUrl,
    offers: {
      '@type': 'Offer',
      price: '39.00',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url: pageUrl,
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://opsmanual-pro.vercel.app' },
      { '@type': 'ListItem', position: 2, name: 'Operations Manuals', item: 'https://opsmanual-pro.vercel.app/#industries' },
      { '@type': 'ListItem', position: 3, name: kit.name, item: pageUrl },
    ],
  };

  const industryFaqs = [
    {
      q: `What compliance standards are covered in the ${kit.name} SOP manual?`,
      a: `This ${kit.verifiedPageCount}-page ${kit.industry} operations kit follows ${kit.standardBadge} guidelines and includes ${kit.companyPolicies.length} HR/governance policies (${kit.companyPolicies.map((p) => p.code).join(', ')}) alongside ${kit.sopProcedureCount} detailed SOP workflows.`,
    },
    {
      q: `Which daily shift punchlists and onboarding milestones are included for ${kit.name}?`,
      a: `It includes ${kit.checklistCount} printable shift checklists (${kit.dailyChecklists.map((c) => c.name).slice(0, 3).join('; ')}) plus a structured ${kit.onboardingRoadmap.length}-stage onboarding roadmap designed to reduce ramp-up time by ~${kit.averageOnboardingReductionDays} days.`,
    },
    {
      q: `Can we customize these ${kit.name} documents for multiple locations?`,
      a: `Yes. Every kit delivers unlocked Microsoft Word (.docx), Google Docs compatible templates, and printable 2-page Shift Audit PDFs with commercial perpetual usage rights.`,
    },
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: industryFaqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <div className="relative overflow-hidden pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {/* Breadcrumb */}
      <div className="border-b border-zinc-800/80 bg-zinc-900/40">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-2.5 text-xs text-zinc-400 sm:px-6 lg:px-8">
          <Link href="/" className="hover:text-zinc-200">
            Home
          </Link>
          <ChevronRight className="h-3 w-3 text-zinc-600" />
          <Link href="/#industries" className="hover:text-zinc-200">
            Operations Manuals
          </Link>
          <ChevronRight className="h-3 w-3 text-zinc-600" />
          <span className="text-zinc-200 font-medium truncate">{kit.name}</span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-12 pb-16 md:pt-16 md:pb-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-400 mb-6">
          <ShieldCheck className="h-4 w-4" />
          <span>{kit.standardBadge}</span>
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl leading-tight">
          {kit.name}{' '}
          <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
            SOP & Handbook Kit
          </span>
        </h1>

        <p className="mt-5 text-base md:text-lg text-zinc-300 max-w-3xl mx-auto leading-relaxed">
          {kit.heroSubtitle}
        </p>

        {/* Highlight Grid */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto text-center">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-3.5">
            <span className="text-[11px] uppercase tracking-wider text-zinc-400">Manual Length</span>
            <div className="mt-1 text-lg font-black text-white">{kit.verifiedPageCount} Pages</div>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-3.5">
            <span className="text-[11px] uppercase tracking-wider text-zinc-400">Written SOPs</span>
            <div className="mt-1 text-lg font-black text-emerald-400">{kit.sopProcedureCount} Procedures</div>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-3.5">
            <span className="text-[11px] uppercase tracking-wider text-zinc-400">Daily Punchlists</span>
            <div className="mt-1 text-lg font-black text-white">{kit.checklistCount} Checklists</div>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-3.5">
            <span className="text-[11px] uppercase tracking-wider text-zinc-400">Onboarding Ramp</span>
            <div className="mt-1 text-lg font-black text-emerald-400">-{kit.averageOnboardingReductionDays} Days</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <CheckoutButton
            industrySlug={kit.slug}
            plan="single"
            label="Download Complete Operations Kit — $39"
            className="w-full sm:w-auto"
          />
          <CheckoutButton
            industrySlug={kit.slug}
            plan="bundle"
            variant="bundle"
            label="Get All Industry Kits — $79"
            className="w-full sm:w-auto"
          />
                <div className="flex items-center justify-center gap-1.5 py-1.5 px-3 text-[11px] font-semibold text-zinc-400 select-none mt-2">
                  <span className="text-amber-400 font-bold">⚡</span>
                  <span>1-Click Instant Checkout via</span>
                  <span className="font-bold text-zinc-200">Apple Pay</span>
                  <span className="text-zinc-600">•</span>
                  <span className="font-bold text-zinc-200">Google Pay</span>
                  <span className="text-zinc-600">•</span>
                  <span className="text-zinc-400">Card</span>
                </div>
        </div>

        <div className="mt-4 flex items-center justify-center gap-2 text-xs text-zinc-400">
          <ShieldCheck className="h-4 w-4 text-emerald-400" />
          <span>Includes Microsoft Word (.docx), Google Docs Ready & Printable 2-Page Shift Audit PDF</span>
        </div>
      </section>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Interactive SOP & Handbook Viewer Component */}
        <section>
          <SopInteractiveViewer kit={kit} />
        </section>

        {/* Benefits & Included Assets Breakdown */}
        <section className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-8">
          <h2 className="text-2xl font-bold text-white mb-6">
            What's Delivered in the {kit.name} Operations Kit
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 mb-4">
                <FileText className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-white">Microsoft Word (.docx) Master</h3>
              <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                Structured {kit.verifiedPageCount}-page operations handbook with company placeholders, department roles, and step-by-step procedures. Unlocked and ready to brand.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 mb-4">
                <BookOpen className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-white">Google Docs Compatible</h3>
              <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                Seamless drag-and-drop import to Google Drive. Clean heading hierarchy and tables make it ready for instant cloud team collaboration.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 mb-4">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-white">Printable 2-Page Shift Audit PDF</h3>
              <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                Ready-to-print daily opening/closing punchlists and compliance verification log designed for {kit.name} operational auditing.
              </p>
            </div>
          </div>
        </section>

        {/* Statutory Employment Policies & Compliance Matrix (SSR) */}
        <section className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-8 space-y-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              {kit.standardBadge}
            </span>
            <h2 className="text-2xl font-bold text-white mt-1">
              {kit.name} Statutory Policies &amp; Governance ({kit.companyPolicies.length} Clauses)
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              Every policy clause included in the {kit.name} handbook maps directly to applicable federal and industry compliance standards.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {kit.companyPolicies.map((pol) => (
              <div key={pol.code} className="rounded-xl border border-zinc-800 bg-zinc-950 p-5 space-y-2">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-mono font-bold text-emerald-400">{pol.code}</span>
                  <span className="text-zinc-500">{pol.category}</span>
                </div>
                <h3 className="text-sm font-bold text-white">{pol.name}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{pol.purpose}</p>
                <div className="pt-2 border-t border-zinc-900 text-[11px] text-zinc-500">
                  <strong className="text-zinc-300">Legal Reference:</strong> {pol.statutoryLegalReference}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Complete SOP Procedure Directory (SSR) */}
        <section className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-8 space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-white">
              Included {kit.name} Standard Operating Procedures ({kit.comprehensiveSops.length} SOPs)
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              Step-by-step operational protocols engineered for {kit.industry} teams to cut onboarding time by an average of {kit.averageOnboardingReductionDays} days.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {kit.comprehensiveSops.map((sop) => (
              <div key={sop.code} className="rounded-xl border border-zinc-800 bg-zinc-950 p-5 space-y-2">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-mono font-bold text-emerald-400">{sop.code}</span>
                  <span className="text-zinc-500">{sop.department} • {sop.frequency}</span>
                </div>
                <h3 className="text-sm font-bold text-white">{sop.title}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{sop.objective}</p>
                <div className="space-y-1 pt-1 text-[11px] text-zinc-500">
                  <div>
                    <strong className="text-zinc-300">Owner:</strong> {sop.responsibility}
                  </div>
                  <div>
                    <strong className="text-zinc-300">Verification:</strong> {sop.verificationStandard}
                  </div>
                  <div>
                    <strong className="text-zinc-300">Standard:</strong> {sop.regulatoryStandard}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Daily Shift Checklists (SSR) */}
        {kit.dailyChecklists && kit.dailyChecklists.length > 0 && (
          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-8 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white">
                {kit.name} Shift Audit Punchlists ({kit.dailyChecklists.length} Checklists)
              </h2>
              <p className="text-xs text-zinc-400 mt-1">
                Printable opening, shift-change, and closing checklists tailored to {kit.name} teams.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {kit.dailyChecklists.map((chk, cIdx) => (
                <div key={cIdx} className="rounded-xl border border-zinc-800 bg-zinc-950 p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-white">{chk.name}</h3>
                    <span className="text-[11px] font-mono text-emerald-400">{chk.shiftTime}</span>
                  </div>
                  <div className="text-[11px] text-zinc-400">
                    Responsible Role: <strong className="text-zinc-200">{chk.responsibleRole}</strong>
                  </div>
                  <ul className="space-y-1.5 text-xs text-zinc-400 list-disc pl-4">
                    {chk.tasks.map((task, tIdx) => (
                      <li key={tIdx}>{task}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 90-Day New Hire Onboarding Roadmap (SSR) */}
        {kit.onboardingRoadmap && kit.onboardingRoadmap.length > 0 && (
          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-8 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white">
                {kit.name} New-Hire Onboarding Roadmap
              </h2>
              <p className="text-xs text-zinc-400 mt-1">
                Structured milestones to cut new employee training time by {kit.averageOnboardingReductionDays} days.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {kit.onboardingRoadmap.map((ms, mIdx) => (
                <div key={mIdx} className="rounded-xl border border-zinc-800 bg-zinc-950 p-5 space-y-2">
                  <div className="text-xs font-mono font-bold text-emerald-400">{ms.dayWindow}</div>
                  <h3 className="text-sm font-bold text-white">{ms.learningObjective}</h3>
                  <ul className="space-y-1 text-xs text-zinc-400 list-disc pl-4">
                    {ms.deliverables.map((del, dIdx) => (
                      <li key={dIdx}>{del}</li>
                    ))}
                  </ul>
                  <div className="pt-2 border-t border-zinc-900 text-[11px] text-zinc-400">
                    <strong className="text-zinc-200">Sign-Off Criterion:</strong> {ms.evaluationCriterion}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Industry FAQ */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-white">{kit.name} Operations &amp; Compliance FAQ</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {industryFaqs.map((faq, fIdx) => (
              <div key={fIdx} className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 space-y-2">
                <h3 className="text-xs font-bold text-white">{faq.q}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Industry Operations Kits (Internal Linking) */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-white">Related Industry SOP &amp; Handbook Kits</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {INDUSTRIES.filter((item) => item.slug !== kit.slug)
              .sort((a, b) => (a.industry === kit.industry ? -1 : b.industry === kit.industry ? 1 : 0))
              .slice(0, 6)
              .map((related) => (
                <Link
                  key={related.slug}
                  href={`/${related.slug}`}
                  className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 hover:border-emerald-500/40 transition block"
                >
                  <div className="text-[11px] text-emerald-400 font-semibold">{related.industry}</div>
                  <div className="text-sm font-bold text-white mt-1">{related.name}</div>
                  <div className="text-xs text-zinc-400 mt-1">{related.sopProcedureCount} SOPs • {related.verifiedPageCount} Pages</div>
                </Link>
              ))}
          </div>
        </section>

        {/* Final CTA Strip */}
        <section className="rounded-2xl border border-emerald-500/30 bg-gradient-to-r from-emerald-950/40 via-zinc-900 to-zinc-950 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-white">
              Standardize Your {kit.name} Operations Today
            </h3>
            <p className="text-xs text-zinc-400 mt-1">
              Instant digital download. 100% unlocked files with perpetual commercial license.
            </p>
          </div>
          <CheckoutButton
            industrySlug={kit.slug}
            plan="single"
            label="Download Complete Operations Kit — $39"
          />
        </section>
      </div>
    </div>
  );
}
