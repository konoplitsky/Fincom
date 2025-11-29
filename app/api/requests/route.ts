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

    const bitrixWebhook: string = process.env.BITRIX_WEBHOOK!;
    const bitrixPayload = {
      fields: {
        TITLE: `Лид с сайта #${created.leadNumber}`,
        NAME: created.name,
        PHONE: [{ VALUE: created.phone, VALUE_TYPE: 'WORK' }],
        COMMENTS: `Город: ${created.city}\nTelegram: ${created.telegram}`
      }
    };

    const bitrixResponse = await fetch(bitrixWebhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bitrixPayload)
    });

    const bitrixResult = await bitrixResponse.json();
    console.log('Bitrix response:', bitrixResult);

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
