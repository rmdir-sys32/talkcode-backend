import { eq } from "drizzle-orm";
import { type NextFunction, type Request, type Response } from "express";
import { db } from "../db";
import { problems } from "../model/problemModel";
import { judgeService } from "../services/judgeService";

export const runSubmission = async (
	req: Request,
	res: Response,
	next: NextFunction,
) => {
	const { code, languageId, problemId } = req.body;
	try {
		// Fetching test cases from db
		const [problem] = await db
			.select({ testCases: problems.testCases })
			.from(problems)
			.where(eq(problems.id, problemId));

		if (!problem || !problem.testCases || problem.testCases.length === 0) {
			return res.json({
				status: 404,
				message: "problem not found",
			});
		}

		const testCases = problem.testCases!;

		const result: string[] = [];
		console.log("received ", code);
		for (const tc of testCases) {
			const res = await judgeService(code, languageId, tc.input);
			result.push(res);
		}

		// get predefined outputs and compare them with stdout from judge0

		return res.json({ result });
	} catch (error) {
		console.log(error);
	}
};
