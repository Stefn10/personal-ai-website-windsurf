import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, service, message } = body || {};
    const timestamp = new Date().toISOString();

    // Log the lead data (in production, this would go to your CRM/webhook)
    console.log('New Lead:', { name, email, service, message, timestamp });

    // In a real implementation, you would forward this to your webhook:
    /*
    if (process.env.LEAD_WEBHOOK_URL) {
      await fetch(process.env.LEAD_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'stefan-site',
          name, email, service, message,
          timestamp,
        }),
      });
    }
    */

    return NextResponse.json({ 
      success: true,
      message: 'Thank you for your message! I will get back to you soon.'
    });
  } catch (err) {
    console.error('Error processing lead:', err);
    return NextResponse.json(
      { success: false, error: 'Failed to process your request' },
      { status: 500 }
    );
  }
}
