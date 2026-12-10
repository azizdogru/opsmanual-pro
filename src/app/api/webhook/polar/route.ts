import { verifyPolarWebhookSignature, adaptPolarEventToOrderPayload } from '@/lib/polar';
function normalizeEmail(email?: string): string {
  if (!email || typeof email !== 'string') return '';
  let clean = email.trim().toLowerCase();
  clean = clean.replace(/@(yah00|yaho|yahooo)\.com$/, '@yahoo.com');
  clean = clean.replace(/@(gmai|gamil|gmial|gmaill)\.com$/, '@gmail.com');
  clean = clean.replace(/@(hotmial|hotmaill|hotmai)\.com$/, '@hotmail.com');
  clean = clean.replace(/@(outlok|outloo|outlock)\.com$/, '@outlook.com');
  clean = clean.replace(/@(iclod|icoud|icloud)\.com$/, '@icloud.com');
  return clean;
}

import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { createDownloadToken } from '@/lib/downloadAuth';

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const webhookId = req.headers.get('webhook-id') || '';
    const webhookTimestamp = req.headers.get('webhook-timestamp') || '';
    const webhookSignature = req.headers.get('webhook-signature') || '';
    const secret = process.env.POLAR_WEBHOOK_SECRET || '';

    if (!secret) {
      console.error('Polar Webhook: POLAR_WEBHOOK_SECRET is not configured');
      return NextResponse.json({ error: 'Webhook secret is not configured' }, { status: 500 });
    }

    if (!webhookId || !webhookTimestamp || !webhookSignature) {
      return NextResponse.json({ error: 'Missing webhook signature headers' }, { status: 401 });
    }

    if (!verifyPolarWebhookSignature(rawBody, webhookId, webhookTimestamp, webhookSignature, secret)) {
      console.error('Polar Webhook: Invalid signature');
      return NextResponse.json({ error: 'Invalid signature' }, { status: 403 });
    }

    interface WebhookPayload {
      meta?: {
        event_name?: string;
      };
      data?: {
        attributes?: {
          user_email?: string;
          customer_email?: string;
          user_name?: string;
          order_number?: string | number;
          identifier?: string;
          total_formatted?: string;
          urls?: {
            receipt?: string;
          };
          first_order_item?: {
            variant_name?: string;
            product_name?: string;
          };
        };
      };
    }

    let payload: WebhookPayload;
    try {
      const adapted = adaptPolarEventToOrderPayload(rawBody);
      if (!adapted) {
        return NextResponse.json({ received: true, skipped: 'non_paid_event' });
      }
      payload = adapted as unknown as WebhookPayload;
    } catch {
      return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 });
    }

    const eventName = payload?.meta?.event_name || 'unknown';
    console.log(`[Polar Webhook] Received event: ${eventName}`);

    // Process order creation / completed payment
    if (eventName === 'order_created') {
      const attributes = payload?.data?.attributes || {};
      const customData = (payload?.meta as any)?.custom_data || {};
      const siteId = customData.site || '';
      const rawCustomerEmail = attributes.user_email || attributes.customer_email;
      const customerEmail = normalizeEmail(rawCustomerEmail);
      const productName = attributes.first_order_item?.variant_name || attributes.first_order_item?.product_name || 'Standard Operating Procedures (SOP) & Policy Manual';
      const productNameLower = productName.toLowerCase();

      // Multi-Site Collision Guard
      const isMatch = siteId === 'opsmanual-pro' ||
        Boolean(customData.industry) ||
        productNameLower.includes('operating procedure') ||
        productNameLower.includes('sop') ||
        productNameLower.includes('employee handbook');

      if (!isMatch) {
        console.log(`[Polar Webhook] Skipping order - not an opsmanual product (${productName})`);
        return NextResponse.json({ ok: true, skipped: true, reason: 'Foreign store order' });
      }
      const customerName = attributes.user_name || 'Valued Customer';
      const orderNumber = attributes.order_number || attributes.identifier || '';
      const totalFormatted = attributes.total_formatted || '$9.90';
      const receiptUrl = attributes.urls?.receipt || '';

      // Generate a secure 30-day HMAC download token for instant customer fulfillment
      const downloadToken = createDownloadToken('opsmanual_download', 720);

      const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://opsmanual-pro.vercel.app';
      const planParam = typeof customData.plan === 'string' ? customData.plan : typeof customData.tier === 'string' ? customData.tier : 'single';
      const industryParam = typeof customData.industry === 'string' ? customData.industry : '';
      const accessUrl = `${baseUrl}/success?order=${orderNumber}&plan=${encodeURIComponent(planParam)}${industryParam ? `&industry=${encodeURIComponent(industryParam)}` : ''}&token=${encodeURIComponent(downloadToken)}`;

      // Automated email delivery via Resend API
      const resendApiKey = process.env.RESEND_API_KEY;
      if (resendApiKey && customerEmail) {
        try {
          const emailHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Your Standard Operating Procedures (SOP) & Policy Manual Is Ready</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }
    .card { max-width: 580px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); }
    .header { background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%); padding: 32px 24px; text-align: center; color: #ffffff; }
    .content { padding: 32px 24px; }
    .btn { display: inline-block; background-color: #2563eb; color: #ffffff !important; font-weight: 700; font-size: 15px; padding: 14px 28px; border-radius: 10px; text-decoration: none; margin: 20px 0; }
    .info-box { background: #f1f5f9; border-radius: 8px; padding: 16px; margin: 20px 0; font-size: 13px; line-height: 1.5; }
    .footer { text-align: center; padding: 20px; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <h1 style="margin: 0; font-size: 24px; font-weight: 800;">Order Confirmed</h1>
      <p style="margin: 8px 0 0; color: #94a3b8; font-size: 14px;">Order #${orderNumber} • ${totalFormatted}</p>
    </div>
    <div class="content">
      <p>Hello <strong>${customerName}</strong>,</p>
      <p>Thank you for purchasing <strong>${productName}</strong>. Your complete industry-specific Standard Operating Procedures and Employee Handbook are ready for instant download in editable Word (.docx) format.</p>
      
      <div style="text-align: center;">
        <a href="${accessUrl}" class="btn">Download Editable Manual (.DOCX)</a>
      </div>

      <div class="info-box">
        <strong>Getting Started Instructions:</strong>
        <ul style="margin: 8px 0 0; padding-left: 20px;">
          <li>Open the .docx file in Microsoft Word, Google Docs, or Apple Pages.</li>
          <li>Customize the placeholder brackets with your company name, logo, and policies.</li>
          <li>Distribute copies to onboarding team members or save as an official company PDF.</li>
          <li>Bookmark your download link for lifetime access to future manual updates.</li>
        </ul>
      </div>

      ${receiptUrl ? `<p style="font-size: 13px; color: #64748b;">Official Payment Receipt: <a href="${receiptUrl}" style="color: #2563eb;">View Receipt</a></p>` : ''}
    </div>
    <div class="footer">
      <p>OpsManual Pro • Enterprise SOP & Employee Handbook Suite • 256-Bit SSL Encrypted</p>
    </div>
  </div>
</body>
</html>
          `.trim();

          const resendResponse = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${resendApiKey}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              from: process.env.EMAIL_FROM || 'OpsManualPro Orders <orders@legaldeliveryportal.com>',
              to: [customerEmail],
            reply_to: process.env.EMAIL_REPLY_TO || 'dogruaziz@gmail.com',
              subject: `Your Official Standard Operating Procedures (SOP) & Policy Manual is Ready (Order #${orderNumber})`,
              html: emailHtml,
            }),
          });

          if (!resendResponse.ok) {
            const errBody = await resendResponse.text();
            console.error('[Polar Webhook] Resend delivery failed:', errBody);
          } else {
            console.log(`[Polar Webhook] Document delivery email dispatched to ${customerEmail}`);
          }
        } catch (emailErr) {
          console.error('[Polar Webhook] Error sending delivery email:', emailErr);
        }
      } else {
        console.log(`[Polar Webhook] Order recorded for ${customerEmail}. RESEND_API_KEY not configured, skipping email.`);
      }
    }

    return NextResponse.json({
      received: true,
      event: eventName,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    const errMessage = error instanceof Error ? error.message : 'Internal webhook error';
    console.error('[Polar Webhook] Handler error:', error);
    return NextResponse.json(
      { error: errMessage },
      { status: 500 }
    );
  }
}
