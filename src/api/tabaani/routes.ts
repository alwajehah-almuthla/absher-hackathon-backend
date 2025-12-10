import { createRoute } from "@hono/zod-openapi";
import { z } from "zod";
import * as HttpStatusCodes from "stoker/http-status-codes";
import { createErrorSchema } from "@/lib/validators";
import { TabaaniValidation } from "./validations";

const tags = ["Tabaani"];

export const getChildren = createRoute({
	path: "/children/{parentNationalId}",
	method: "get",
	tags,
	summary: "Get my children",
	description: "Retrieve all children under 18 belonging to a specific parent by national ID",
	request: {
		params: z.object({
			parentNationalId: z.string().length(10),
		}),
	},
	responses: {
		[HttpStatusCodes.OK]: {
			description: "Children retrieved successfully",
			content: {
				"application/json": {
					schema: z.object({
						success: z.boolean(),
						message: z.string(),
						data: z.array(TabaaniValidation.childrenResponse),
					}),
				},
			},
		},
		[HttpStatusCodes.NOT_FOUND]: createErrorSchema("Parent not found"),
	},
});

export const getChildLocation = createRoute({
	path: "/location/{childId}",
	method: "get",
	tags,
	summary: "Get child's location",
	description: "Get a random location in Riyadh for the specified child",
	request: {
		params: TabaaniValidation.childIdParam,
	},
	responses: {
		[HttpStatusCodes.OK]: {
			description: "Child location retrieved successfully",
			content: {
				"application/json": {
					schema: z.object({
						success: z.boolean(),
						message: z.string(),
						data: TabaaniValidation.locationResponse,
					}),
				},
			},
		},
		[HttpStatusCodes.NOT_FOUND]: createErrorSchema("Child not found"),
		[HttpStatusCodes.FORBIDDEN]: createErrorSchema(
			"Child does not belong to you or is over 18",
		),
	},
});

export type GetChildrenRoute = typeof getChildren;
export type GetChildLocationRoute = typeof getChildLocation;
