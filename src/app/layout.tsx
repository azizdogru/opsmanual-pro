import { OrganizationSchema } from '@/components/OrganizationSchema';
import Script from 'next/script';
import { ClientToastHandler } from '@/components/ClientToastHandler';
import { ClarityAnalytics } from '@/components/ClarityAnalytics';
import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/react';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  metadataBase: new URL('https://opsmanual-pro.vercel.app'),
  alternates: {
    canonical: 'https://opsmanual-pro.vercel.app',
  },
  title: 'OpsManual Pro | Enterprise SOP Templates & Employee Handbooks',
  description:
    'Turnkey Standard Operating Procedures (SOPs), Employee Handbooks, and Safety Compliance Kits for SMBs. Download editable Word (.docx), Google Docs & printable PDF packages.',
  verification: {
    google: 'google4a281205e868ab2c',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-zinc-950 text-zinc-100 antialiased overflow-x-hidden selection:bg-emerald-500 selection:text-zinc-950">
        <ClientToastHandler />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Analytics />
        <ClarityAnalytics />
              <Script src="https://cdn.jsdelivr.net/npm/@polar-sh/checkout@latest/dist/embed.global.js" strategy="afterInteractive" />
              <OrganizationSchema />
      </body>
    </html>
  );
}
