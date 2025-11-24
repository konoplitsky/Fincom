import { pgTable, varchar, boolean, timestamp, uuid } from 'drizzle-orm/pg-core';

export const requests = pgTable('requests', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  phone: varchar('phone', { length: 50 }).notNull(),
  city: varchar('city', { length: 100 }).notNull(),
  completed: boolean('completed').notNull().default(false),
  createdAt: timestamp('created_at').notNull().defaultNow()
});
