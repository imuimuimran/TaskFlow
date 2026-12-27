import { integer, pgTable, varchar } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  age: integer().notNull(),
  email: varchar({ length: 255 }).notNull().unique(),
  phone: varchar({ length: 20 }).unique(),
});

// To select or read from database
export type User = typeof usersTable.$inferSelect;

// To insert or create, delete and update from database
export type NewUser = typeof usersTable.$inferInsert;
