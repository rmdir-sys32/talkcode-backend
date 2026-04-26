// test-connection.ts
import "dotenv/config";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

const connectionString = process.env.DATABASE_URL!;
const client = postgres(connectionString, {
	ssl: { rejectUnauthorized: false },
	max: 1,
	connect_timeout: 10,
});

const db = drizzle(client);

async function test() {
	try {
		const result = await client`SELECT NOW()`;
		console.log("✓ Connected:", result);
		process.exit(0);
	} catch (err) {
		console.error("✗ Failed:", err);
		process.exit(1);
	}
}

test();
