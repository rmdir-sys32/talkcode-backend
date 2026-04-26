import { integer, pgTable, serial, text, uuid } from "drizzle-orm/pg-core";
import { problems } from "./problemModel";

export const templateCode = pgTable("templateCode", {
	id: uuid("id").notNull().primaryKey(),
	problemId: uuid("problem_id")
		.references(() => problems.id)
		.notNull(),
	languageId: integer("language_id").notNull(),
	default_solution: text("default_solution").notNull(),
}).enableRLS();

 