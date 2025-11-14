'use client';

import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Log the webhook data for debugging
    console.log('Webhook received:', body);
    
    // Here you can process the webhook data
    // For example, grant access to the user, send emails, etc.
    
    // For now, just return success
    return NextResponse.json({ 
      status: 'success', 
      message: 'Webhook received successfully' 
    });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json({ 
      status: 'error', 
      message: 'Failed to process webhook' 
    }, { status: 500 });
  }
}