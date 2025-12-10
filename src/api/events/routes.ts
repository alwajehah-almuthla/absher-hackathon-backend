import { createRoute } from "@hono/zod-openapi";
import { z } from "zod";
import * as HttpStatusCodes from "stoker/http-status-codes";
import { createErrorSchema } from "@/lib/validators";
import { EventsValidation } from "./validations";

const tags = ["Events"];

export const listEvents = createRoute({
	path: "/",
	method: "get",
	tags,
	summary: "List all events",
	description: "Retrieve all events in the system",
	responses: {
		[HttpStatusCodes.OK]: {
			description: "Events retrieved successfully",
			content: {
				"application/json": {
					schema: z.object({
						success: z.boolean(),
						message: z.string(),
						data: z.array(EventsValidation.eventResponse),
					}),
				},
			},
		},
	},
});

export const getEvent = createRoute({
	path: "/{eventId}",
	method: "get",
	tags,
	summary: "Get event details",
	description: "Retrieve details of a specific event",
	request: {
		params: EventsValidation.eventIdParam,
	},
	responses: {
		[HttpStatusCodes.OK]: {
			description: "Event retrieved successfully",
			content: {
				"application/json": {
					schema: z.object({
						success: z.boolean(),
						message: z.string(),
						data: EventsValidation.eventResponse,
					}),
				},
			},
		},
		[HttpStatusCodes.NOT_FOUND]: createErrorSchema("Event not found"),
	},
});

export type ListEventsRoute = typeof listEvents;
export type GetEventRoute = typeof getEvent;
