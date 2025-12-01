import { db } from '@/database';
import { requests } from '@/database/schema';
import { NextResponse } from 'next/server';
import { desc, sql } from 'drizzle-orm';

export async function POST(req: Request) {
  try {
    const data = await req.json();

    const [created] = await db.transaction(async (tx) => {
      const [result] = await tx
        .select({ maxLead: sql<number>`MAX(${requests.leadNumber})` })
        .from(requests);

      const nextLeadNumber = (result?.maxLead ?? 0) + 1;

      const [newLead] = await tx
        .insert(requests)
        .values({
          name: data.name,
          phone: data.phone,
          city: data.city,
          telegram: data.telegram,
          leadNumber: nextLeadNumber
        })
        .returning();

      return [newLead];
    });

    const albatoWebhook = process.env.ALBATO_WEBHOOK!;
    await fetch(albatoWebhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        leadNumber: created.leadNumber,
        name: created.name,
        phone: created.phone,
        city: created.city,
        telegram: created.telegram
      })
    });

    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    console.error('SERVER ERROR:', error);
    return NextResponse.json({ error: 'Server Error' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const list = await db.select().from(requests).orderBy(desc(requests.createdAt));

    return NextResponse.json(list);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Error fetching' }, { status: 500 });
  }
}
