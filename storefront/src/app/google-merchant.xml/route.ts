import { NextResponse } from 'next/server';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api/v1';

export async function GET() {
  try {
    const res = await fetch(`${API_BASE_URL}/feeds/google-merchant`, {
      cache: 'no-store',
      headers: {
        'Accept': 'application/xml, text/xml, */*',
      },
    });

    if (!res.ok) {
      return new NextResponse('Failed to generate Google Merchant feed', { status: 500 });
    }

    const xmlText = await res.text();

    return new NextResponse(xmlText, {
      status: 200,
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=7200',
      },
    });
  } catch {
    return new NextResponse('Internal server error fetching Google Merchant feed', { status: 500 });
  }
}
