import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const { login, password } = await req.json();

  if (login === process.env.ADMIN_LOGIN && password === process.env.ADMIN_PASSWORD) {
    const res = NextResponse.json({ ok: true });

    res.cookies.set('auth', 'true', {
      httpOnly: true,
      path: '/'
    });

    return res;
  }

  return NextResponse.json({ error: 'invalid creds' }, { status: 401 });
}
