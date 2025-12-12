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
	summary: "List events with pagination",
	description:
		"Retrieve events with pagination, filtering by category, city, and search term",
	request: {
		query: EventsValidation.paginationQuery,
	},
	responses: {
		[HttpStatusCodes.OK]: {
			description: "Events retrieved successfully",
			content: {
				"application/json": {
					schema: z.object({
						success: z.boolean(),
						message: z.string(),
						data: z.array(EventsValidation.eventResponse),
						meta: z.object({
								page: z.number(),
								limit: z.number(),
								total_count: z.number(),
								total_pages: z.number(),
						}),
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

export const createEvent = createRoute({
	path: "/",
	method: "post",
	tags,
	summary: "Create a new event",
	description: "Create a new event with the provided details",
	request: {
		body: {
			content: {
				"application/json": {
					schema: EventsValidation.createEventBody,
				},
			},
		},
	},
	responses: {
		[HttpStatusCodes.CREATED]: {
			description: "Event created successfully",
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
		[HttpStatusCodes.BAD_REQUEST]: createErrorSchema("Invalid event data"),
	},
});

export const updateEvent = createRoute({
	path: "/{eventId}",
	method: "put",
	tags,
	summary: "Update an event",
	description: "Update an existing event with the provided details",
	request: {
		params: EventsValidation.eventIdParam,
		body: {
			content: {
				"application/json": {
					schema: EventsValidation.updateEventBody,
				},
			},
		},
	},
	responses: {
		[HttpStatusCodes.OK]: {
			description: "Event updated successfully",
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
		[HttpStatusCodes.BAD_REQUEST]: createErrorSchema("Invalid event data"),
	},
});

export const deleteEvent = createRoute({
	path: "/{eventId}",
	method: "delete",
	tags,
	summary: "Delete an event",
	description: "Delete an existing event from the system",
	request: {
		params: EventsValidation.eventIdParam,
	},
	responses: {
		[HttpStatusCodes.OK]: {
			description: "Event deleted successfully",
			content: {
				"application/json": {
					schema: z.object({
						success: z.boolean(),
						message: z.string(),
					}),
				},
			},
		},
		[HttpStatusCodes.NOT_FOUND]: createErrorSchema("Event not found"),
	},
});

export type ListEventsRoute = typeof listEvents;
export type GetEventRoute = typeof getEvent;
export type CreateEventRoute = typeof createEvent;
export type UpdateEventRoute = typeof updateEvent;
export type DeleteEventRoute = typeof deleteEvent;
