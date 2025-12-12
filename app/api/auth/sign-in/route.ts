import { NextResponse, NextRequest } from 'next/server';
import { signInUser } from '@/lib/server/auth/auth.sign-in.service';
import { HttpError } from '@/lib/errors';

export async function POST(req: NextRequest) {
  const url = req.url;
  const path = new URL(url).pathname;
  try {
    const payload = await req.json();

    const response = await signInUser(payload);

    return response;
  } catch (error) {
    console.error(`${req.method} ${path} error:`, error);

    if (error instanceof HttpError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status }
      );
    }

    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
