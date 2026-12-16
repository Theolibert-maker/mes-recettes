import {
  boolean,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

export const recipesTable = pgTable("recipes", {
  id: serial().primaryKey(),
  title: varchar({ length: 255 }).notNull(),
  category: varchar({ length: 50 }).notNull(),
  prepTime: integer().notNull(),
  servings: integer().notNull().default(4),
  vegetarian: boolean().notNull().default(false),
  ingredients: text().notNull(),
  createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
});