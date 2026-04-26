import {
	jsonb,
	integer,
	pgTable,
	text,
	timestamp,
	uuid,
	varchar,
} from "drizzle-orm/pg-core";

export const users = pgTable("users", {
	id: uuid("id").unique().defaultRandom().primaryKey().notNull(),
	username: varchar("username", { length: 50 }).unique().notNull(),
	createdAt: timestamp("created_at").defaultNow(),
});
