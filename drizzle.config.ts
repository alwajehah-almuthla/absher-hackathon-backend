import { defineConfig } from "drizzle-kit";

export default defineConfig({
	dialect: "postgresql",
	out: "migrations",
	schema: "./src/db/schema.ts",
	dbCredentials: {
		url: process.env.POSTGRES_URL!,
	},
	breakpoints: true,
	strict: true,
});
