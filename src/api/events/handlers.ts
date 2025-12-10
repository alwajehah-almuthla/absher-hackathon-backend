import { eq } from "drizzle-orm";
import * as HttpStatusCodes from "stoker/http-status-codes";
import { db } from "@/db";
import { events } from "@/db/schema";
import { errorResponse, successResponse } from "@/lib/response-helper";
import type { AppRouteHandler } from "@/types";
import type { GetEventRoute, ListEventsRoute } from "./routes";

export const listEvents: AppRouteHandler<ListEventsRoute> = async (c) => {
	try {
		const allEvents = await db.select().from(events);

		return successResponse(
			c,
			allEvents,
			"Events retrieved successfully",
			HttpStatusCodes.OK,
		);
	} catch (error) {
		console.error("Error fetching events:", error);
		return errorResponse(
			c,
			"Error fetching events",
			HttpStatusCodes.INTERNAL_SERVER_ERROR,
		);
	}
};

export const getEvent: AppRouteHandler<GetEventRoute> = async (c) => {
	try {
		const { eventId } = c.req.valid("param");

		const [event] = await db
			.select()
			.from(events)
			.where(eq(events.id, eventId));

		if (!event) {
			return errorResponse(c, "Event not found", HttpStatusCodes.NOT_FOUND);
		}

		return successResponse(
			c,
			event,
			"Event retrieved successfully",
			HttpStatusCodes.OK,
		);
	} catch (error) {
		console.error("Error fetching event:", error);
		return errorResponse(
			c,
			"Error fetching event",
			HttpStatusCodes.INTERNAL_SERVER_ERROR,
		);
	}
};
