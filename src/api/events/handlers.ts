import { and, count, eq, ilike, or, sql } from "drizzle-orm";
import * as HttpStatusCodes from "stoker/http-status-codes";
import { db } from "@/db";
import { events } from "@/db/schema";
import { errorResponse, successResponse } from "@/lib/response-helper";
import type { AppRouteHandler } from "@/types";
import type {
	CreateEventRoute,
	DeleteEventRoute,
	GetEventRoute,
	ListEventsRoute,
	UpdateEventRoute,
} from "./routes";

export const listEvents: AppRouteHandler<ListEventsRoute> = async (c) => {
	try {
		const { page, limit, category, city, search } = c.req.valid("query");

		const conditions = [];

		if (category) {
			conditions.push(eq(events.category, category));
		}

		if (city) {
			conditions.push(ilike(events.city, `%${city}%`));
		}

		if (search) {
			conditions.push(
				or(
					ilike(events.name, `%${search}%`),
					ilike(events.description, `%${search}%`),
				),
			);
		}

		const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

		const [totalResult] = await db
			.select({ count: count() })
			.from(events)
			.where(whereClause);

		const total_count = totalResult?.count || 0;
		const total_pages = Math.ceil(total_count / limit);

		const offset = (page - 1) * limit;

		const allEvents = await db
			.select()
			.from(events)
			.where(whereClause)
			.limit(limit)
			.offset(offset)
			.orderBy(sql`${events.startDate} DESC`);

		return successResponse(
			c,
			allEvents,
			"Events retrieved successfully",
			HttpStatusCodes.OK,
			{

					page,
					limit,
					total_pages,
					total_count,
			},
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

export const createEvent: AppRouteHandler<CreateEventRoute> = async (c) => {
	try {
		const eventData = c.req.valid("json");

		const [newEvent] = await db.insert(events).values(eventData).returning();

		return successResponse(
			c,
			newEvent,
			"Event created successfully",
			HttpStatusCodes.CREATED,
		);
	} catch (error) {
		console.error("Error creating event:", error);
		return errorResponse(
			c,
			"Error creating event",
			HttpStatusCodes.INTERNAL_SERVER_ERROR,
		);
	}
};

export const updateEvent: AppRouteHandler<UpdateEventRoute> = async (c) => {
	try {
		const { eventId } = c.req.valid("param");
		const eventData = c.req.valid("json");

		const [existingEvent] = await db
			.select()
			.from(events)
			.where(eq(events.id, eventId));

		if (!existingEvent) {
			return errorResponse(c, "Event not found", HttpStatusCodes.NOT_FOUND);
		}

		if (eventData.startDate && eventData.endDate) {
			if (new Date(eventData.endDate) <= new Date(eventData.startDate)) {
				return errorResponse(
					c,
					"End date must be after start date",
					HttpStatusCodes.BAD_REQUEST,
				);
			}
		}

		const [updatedEvent] = await db
			.update(events)
			.set(eventData)
			.where(eq(events.id, eventId))
			.returning();

		return successResponse(
			c,
			updatedEvent,
			"Event updated successfully",
			HttpStatusCodes.OK,
		);
	} catch (error) {
		console.error("Error updating event:", error);
		return errorResponse(
			c,
			"Error updating event",
			HttpStatusCodes.INTERNAL_SERVER_ERROR,
		);
	}
};

export const deleteEvent: AppRouteHandler<DeleteEventRoute> = async (c) => {
	try {
		const { eventId } = c.req.valid("param");

		const [existingEvent] = await db
			.select()
			.from(events)
			.where(eq(events.id, eventId));

		if (!existingEvent) {
			return errorResponse(c, "Event not found", HttpStatusCodes.NOT_FOUND);
		}

		await db.delete(events).where(eq(events.id, eventId));

		return successResponse(
			c,
			null,
			"Event deleted successfully",
			HttpStatusCodes.OK,
		);
	} catch (error) {
		console.error("Error deleting event:", error);
		return errorResponse(
			c,
			"Error deleting event",
			HttpStatusCodes.INTERNAL_SERVER_ERROR,
		);
	}
};
