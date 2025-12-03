import { db } from '@/database';
import { requests } from '@/database/schema';
import { NextResponse } from 'next/server';
import { desc } from 'drizzle-orm';

export async function POST(req: Request) {
  try {
    const data = await req.json();
    console.log('Input data:', data);

    const createdResult = await db
      .insert(requests)
      .values({
        name: data.name,
        phone: data.phone,
        city: data.city,
        telegram: data.telegram
      })
      .returning();

    console.log('DB insert result:', createdResult);

    const created = createdResult[0];
    console.log('Created record:', created);

    const bitrixWebhook = process.env.BITRIX_WEBHOOK!;
    const bitrixPayload = {
      fields: {
        TITLE: `Лид с сайта`,
        NAME: created.name,
        PHONE: [{ VALUE: created.phone, VALUE_TYPE: 'WORK' }],
        ADDRESS_CITY: created.city,
        IM: [
          {
            VALUE: created.telegram,
            VALUE_TYPE: 'Telegram'
          }
        ]
      }
    };

    console.log('Sending to Bitrix:', bitrixPayload);

    const bitrixResponse = await fetch(bitrixWebhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bitrixPayload)
    });

    console.log('Bitrix status:', bitrixResponse.status);

    const bitrixResponseText = await bitrixResponse.text();
    console.log('Bitrix response body:', bitrixResponseText);

    return NextResponse.json(created, { status: 201 });
  } catch (error: unknown) {
    const er = error as Error;
    console.error('SERVER ERROR:', error);

    return NextResponse.json({ error: 'Server Error', details: er?.message }, { status: 500 });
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
