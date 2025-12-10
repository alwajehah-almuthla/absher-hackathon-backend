import { z } from "zod";
import { selectEventsSchema } from "@/db/validation-schema";

export const EventsValidation = {
	eventResponse: selectEventsSchema,

	eventIdParam: z.object({
		eventId: z.uuid(),
	}),
};
