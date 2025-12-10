import { z } from "zod";
import { selectChildrenSchema } from "@/db/validation-schema";

export const TabaaniValidation = {
	childrenResponse: selectChildrenSchema,

	childIdParam: z.object({
		childId: z.uuid(),
	}),

	locationResponse: z.object({
		childId: z.uuid(),
		childName: z.string(),
		latitude: z.number(),
		longitude: z.number(),
		address: z.string(),
		timestamp: z.string(),
	}),
};
