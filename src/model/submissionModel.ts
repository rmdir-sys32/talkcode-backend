import { integer, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { problems } from "./problemModel";



export const submissions = pgTable("submissions", {
	id: uuid("id").primaryKey().defaultRandom(),
	problemId: uuid("problem_id").references(() => problems.id),
	solution: text("solution").notNull(),
	languageId: integer("language_id").notNull(), // Judge0 language ID
	status: text("status"), // "Accepted", "Wrong Answer", etc.
	createdAt: timestamp("created_at").defaultNow(),
}).enableRLS();
