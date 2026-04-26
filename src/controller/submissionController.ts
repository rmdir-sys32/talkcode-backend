import { eq } from "drizzle-orm";
import { type NextFunction, type Request, type Response } from "express";
import { db } from "../db";
import { problems } from "../model/problemModel";
import { judgeExecute } from "../services/judgeService";
export const runSubmission = async (
	req: Request,
	res: Response,
	next: NextFunction,
) => {
	const { code, languageId, problemId } = req.body;
	try {
		// Fetching test cases from db
		const [problem] = await db
			.select()
			.from(problems)
			.where(eq(problems.id, problemId));

		if (!problem || !problem.testCases || problem.testCases.length === 0) {
			return res.json({
				status: 404,
				message: "problem not found",
			});
		}
		const result = await judgeExecute(
			code,
			languageId,
			problem.testCases[0].input,
			problem.testCases[0].output,
		);
	} catch (error) {}
};
