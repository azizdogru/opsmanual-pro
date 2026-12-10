import { createPolarCheckoutSession, POLAR_PRODUCTS } from '@/lib/polar';
import { NextResponse } from 'next/server';
import { INDUSTRY_MAP } from '@/data/industries';
import { createDownloadToken } from '@/lib/downloadAuth';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const { industrySlug, plan = 'single', email } = body;

    const kit = industrySlug ? INDUSTRY_MAP[industrySlug] : null;
    const isBundle = plan === 'bundle';

    const priceCents = isBundle ? 7900 : 3900;
    const productName = isBundle
      ? 'All-Access Enterprise SOP & Employee Handbook Master Bundle (All Industries)'
      : kit
      ? `${kit.name} Standard Operating Procedures & Employee Handbook (Word .docx & PDF)`
      : 'Standard Operating Procedures & Employee Handbook Template Kit';

    const productDescription = isBundle
      ? 'Instant unlocked access to all industry operations manuals, editable Word .docx files, Google Docs ready, and daily shift audit PDF checklists.'
      : kit
      ? `Turnkey editable Word (.docx) & PDF operations manual for ${kit.name}. Includes ${kit.verifiedPageCount} pages, ${kit.sopProcedureCount} written SOPs, and employee acknowledgment forms.`
      : 'Comprehensive B2B operations manual and employee handbook.';

    const baseUrl =
      process.env.NEXT_PUBLIC_BASE_URL ||
      (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'https://opsmanual-pro.vercel.app');

    const downloadToken = createDownloadToken('opsmanual_download');
    const redirectUrl = `${baseUrl}/success?plan=${plan}${industrySlug ? `&industry=${industrySlug}` : ''}&token=${encodeURIComponent(downloadToken)}`;

    const tierCfg = POLAR_PRODUCTS.BY_CENTS[priceCents] || POLAR_PRODUCTS.BY_CENTS[2900];
    const sep = redirectUrl.includes('?') ? '&' : '?';
    const polarRes = await createPolarCheckoutSession({
      productId: tierCfg.id,
      fallbackCheckoutUrl: tierCfg.url,
      successUrl: `${redirectUrl}${sep}checkout_id={CHECKOUT_ID}`,
      returnUrl: baseUrl,
      site: 'opsmanual-pro',
      tier: plan,
      docTitle: productName,
      customerEmail: typeof email === 'string' ? email : null,
      extraMetadata: {
        plan: String(plan),
        ...(industrySlug ? { industry: String(industrySlug) } : {}),
      },
    });
    return NextResponse.json({ url: polarRes.url, checkoutUrl: polarRes.url });
  } catch (error) {
    console.error('Checkout API error:', error);
    return NextResponse.json({ error: 'Failed to process checkout' }, { status: 500 });
  }
}
