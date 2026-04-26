import { type NextFunction, type Request, type Response } from "express";

export const notFound = (req: Request, res: Response, next: NextFunction) => {
	res.status(404).json({ message: `Not Found - ${req.originalUrl}` });
};

export const errorHandler = (
	err: any,
	req: Request,
	res: Response,
	next: NextFunction,
) => {
	const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
	console.error("Error caught in middleware", err.message);

	res.status(statusCode).json({
		message: err.message || "Internal Server Error",
		stack: process.env.NODE_ENV === "production" ? null : err.stack,
	});
};
