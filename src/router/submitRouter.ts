import { Router } from "express";
import { runSubmission } from "../controller/submissionController";
const submitRouter = Router();

submitRouter.post("/", runSubmission);

export { submitRouter };
