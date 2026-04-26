import { integer, jsonb, pgTable, text, uuid } from "drizzle-orm/pg-core";

export const problems = pgTable("problems", {
	id: uuid("id").notNull().defaultRandom().primaryKey(),
	template: jsonb("template").$type<{
		python: string;
		javascript: string;
		cpp: string;
		java: string;
	}>(),
	title: text("title").notNull(),
	description: text("description").notNull(),
	difficulty: text("difficulty"),
	testCases: jsonb("test_cases").$type<{ input: string; output: string }[]>(),
	timeLimit: integer("time_limit").notNull().default(1000),
	memoryLimit: integer("memory_limit").notNull().default(256),
	constraints: jsonb("constraints")

}).enableRLS();
