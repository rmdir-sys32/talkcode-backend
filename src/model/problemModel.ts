import {
	jsonb,
	integer,
	pgTable,
	text,
	timestamp,
	uuid,
	varchar,
} from "drizzle-orm/pg-core";


 
export const problems = pgTable("problems", {
	id: uuid("id").notNull().defaultRandom().primaryKey(),
	title: text("title").notNull(),
	description: text("description").notNull(),
	difficulty: text("difficulty"),
	testCases: jsonb("test_cases").$type<{ input: string; output: string }[]>(),
});
