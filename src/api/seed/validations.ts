import { z } from "zod";

export const SeedValidation = {
	seedResponse: z.object({
		success: z.boolean(),
		message: z.string(),
		count: z.number(),
	}),
};
