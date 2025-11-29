import { pgTable, varchar, boolean, timestamp, uuid, integer } from 'drizzle-orm/pg-core';

export const requests = pgTable('requests', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  phone: varchar('phone', { length: 50 }).notNull(),
  city: varchar('city', { length: 100 }).notNull(),
  telegram: varchar('telegram', { length: 255 }).default(''),
  leadNumber: integer('lead_number').notNull().default(0),
  completed: boolean('completed').notNull().default(false),
  createdAt: timestamp('created_at').notNull().defaultNow()
});
