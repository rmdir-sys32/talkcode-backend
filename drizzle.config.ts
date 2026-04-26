import "dotenv/config";
import { defineConfig } from "drizzle-kit";

// Force bypass for self-signed certificates
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

export default defineConfig({
	dialect: "postgresql",
	schema: "./src/model/*Model.ts",
	out: "./drizzle",
	dbCredentials: {
		url: process.env.DATABASE_URL!,
	},
	verbose: true,
	strict: true,
});
