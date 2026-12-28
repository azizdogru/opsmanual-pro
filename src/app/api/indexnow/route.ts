import { NextResponse } from 'next/server';

export async function GET() {
  const host = 'opsmanual-pro.vercel.app';
  const key = 'fdda058a17a3f690e7b94e3379f845bf';
  const keyLocation = `https://${host}/${key}.txt`;

  const urls = [
    `https://${host}/`,
    `https://${host}/sitemap.xml`,
  ];

  try {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host, key, keyLocation, urlList: urls }),
    });

    return NextResponse.json({
      success: true,
      status: res.status,
      message: 'IndexNow ping sent successfully',
      urlsPinged: urls.length,
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 });
  }
}
