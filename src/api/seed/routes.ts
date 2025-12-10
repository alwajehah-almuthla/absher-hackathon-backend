import { createRoute } from "@hono/zod-openapi";
import { z } from "zod";
import * as HttpStatusCodes from "stoker/http-status-codes";
import { SeedValidation } from "./validations";

const tags = ["Seed (Development)"];

export const seedUsers = createRoute({
	path: "/users",
	method: "post",
	tags,
	summary: "Seed fake users",
	description: "Generate fake parent users for development",
	responses: {
		[HttpStatusCodes.CREATED]: {
			description: "Users seeded successfully",
			content: {
				"application/json": {
					schema: SeedValidation.seedResponse,
				},
			},
		},
	},
});

export const seedChildren = createRoute({
	path: "/children",
	method: "post",
	tags,
	summary: "Seed fake children",
	description: "Generate fake children for existing users",
	responses: {
		[HttpStatusCodes.CREATED]: {
			description: "Children seeded successfully",
			content: {
				"application/json": {
					schema: SeedValidation.seedResponse,
				},
			},
		},
	},
});

export const seedEvents = createRoute({
	path: "/events",
	method: "post",
	tags,
	summary: "Seed fake events",
	description: "Generate fake events for development",
	responses: {
		[HttpStatusCodes.CREATED]: {
			description: "Events seeded successfully",
			content: {
				"application/json": {
					schema: SeedValidation.seedResponse,
				},
			},
		},
	},
});

export const seedTourism = createRoute({
	path: "/tourism",
	method: "post",
	tags,
	summary: "Seed fake tourism places",
	description: "Generate fake tourism places for development",
	responses: {
		[HttpStatusCodes.CREATED]: {
			description: "Tourism places seeded successfully",
			content: {
				"application/json": {
					schema: SeedValidation.seedResponse,
				},
			},
		},
	},
});

export const seedAll = createRoute({
	path: "/all",
	method: "post",
	tags,
	summary: "Seed all data",
	description: "Generate all fake data (users → children → events → tourism)",
	responses: {
		[HttpStatusCodes.CREATED]: {
			description: "All data seeded successfully",
			content: {
				"application/json": {
					schema: z.object({
						success: z.boolean(),
						message: z.string(),
						data: z.object({
							users: z.number(),
							children: z.number(),
							events: z.number(),
							tourism: z.number(),
						}),
					}),
				},
			},
		},
	},
});

export const clearSeed = createRoute({
	path: "/clear",
	method: "delete",
	tags,
	summary: "Clear all seeded data",
	description: "Delete all data from the database",
	responses: {
		[HttpStatusCodes.OK]: {
			description: "All data cleared successfully",
			content: {
				"application/json": {
					schema: z.object({
						success: z.boolean(),
						message: z.string(),
					}),
				},
			},
		},
	},
});

export type SeedUsersRoute = typeof seedUsers;
export type SeedChildrenRoute = typeof seedChildren;
export type SeedEventsRoute = typeof seedEvents;
export type SeedTourismRoute = typeof seedTourism;
export type SeedAllRoute = typeof seedAll;
export type ClearSeedRoute = typeof clearSeed;
