import cors from "cors";
import "dotenv/config.js";
import express, { type Request, type Response } from "express";
import { errorHandler } from "./middleware/errorMiddleware";
import { submitRouter } from "./router/submitRouter";
const app = express();
const PORT = process.env.PORT;
app.use(cors());
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
	res.json({ message: ` Server running on ${PORT} ` });
});

app.use("/submit", submitRouter);

app.use(errorHandler);
app.listen(PORT, () => {
	console.log(`Server running on ${PORT}`);
});
