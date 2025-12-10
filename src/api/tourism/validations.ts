import { z } from "zod";
import { selectTourismPlacesSchema } from "@/db/validation-schema";

export const TourismValidation = {
	tourismPlaceResponse: selectTourismPlacesSchema,

	placeIdParam: z.object({
		placeId: z.uuid(),
	}),

	nearbyRequest: z.object({
		lat: z.coerce.number().min(-90).max(90),
		lng: z.coerce.number().min(-180).max(180),
		radius: z.coerce.number().positive().optional().default(10), // radius in km
	}),
};
