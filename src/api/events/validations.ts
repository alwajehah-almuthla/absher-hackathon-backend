import { z } from "zod";
import {
	insertEventsSchema,
	selectEventsSchema,
	updateEventsSchema,
} from "@/db/validation-schema";

export const EventsValidation = {
	eventResponse: selectEventsSchema,

	eventIdParam: z.object({
		eventId: z.uuid(),
	}),

	createEventBody: insertEventsSchema.omit({
		id: true,
		createdAt: true,
	}),

	updateEventBody: updateEventsSchema.omit({
		id: true,
		createdAt: true,
	}),

	paginationQuery: z.object({
		page: z.coerce.number().int().positive().default(1),
		limit: z.coerce.number().int().positive().max(100).default(10),
		category: z.string().optional(),
		city: z.string().optional(),
		search: z.string().optional(),
	}),
};
