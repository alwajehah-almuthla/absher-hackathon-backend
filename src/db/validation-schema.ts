import {
	createInsertSchema,
	createSelectSchema,
	createUpdateSchema,
} from "drizzle-zod";
import { z } from "zod";

import { children, events, tourismPlaces, users } from "./schema";

// ==============================================
// USERS SCHEMAS
// ==============================================

export const selectUsersSchema = createSelectSchema(users);
export const insertUsersSchema = createInsertSchema(users, {
	nationalId: (schema) =>
		schema
			.length(10, "National ID must be exactly 10 characters")
			.regex(/^\d+$/, "National ID must contain only digits"),
	name: (schema) => schema.min(2).max(100),
	phone: (schema) =>
		schema
			.regex(/^\+?[\d\s-()]+$/, "Invalid phone number format")
			.optional(),
	birthDate: z.coerce.date().refine((val) => val < new Date(), {
		message: "Birth date must be in the past",
	}),
});
export const updateUsersSchema = createUpdateSchema(users, {
	nationalId: (schema) =>
		schema
			.length(10, "National ID must be exactly 10 characters")
			.regex(/^\d+$/, "National ID must contain only digits"),
	name: (schema) => schema.min(2).max(100),
	phone: (schema) =>
		schema
			.regex(/^\+?[\d\s-()]+$/, "Invalid phone number format")
			.optional(),
	birthDate: z.coerce.date().refine((val) => val < new Date(), {
		message: "Birth date must be in the past",
	}),
});

// ==============================================
// CHILDREN SCHEMAS
// ==============================================

export const selectChildrenSchema = createSelectSchema(children);
export const insertChildrenSchema = createInsertSchema(children, {
	nationalId: (schema) =>
		schema
			.length(10, "National ID must be exactly 10 characters")
			.regex(/^\d+$/, "National ID must contain only digits"),
	name: (schema) => schema.min(2).max(100),
	birthDate: z.coerce.date().refine((val) => val < new Date(), {
		message: "Birth date must be in the past",
	}),
});
export const updateChildrenSchema = createUpdateSchema(children, {
	nationalId: (schema) =>
		schema
			.length(10, "National ID must be exactly 10 characters")
			.regex(/^\d+$/, "National ID must contain only digits"),
	name: (schema) => schema.min(2).max(100),
	birthDate: z.coerce.date().refine((val) => val < new Date(), {
		message: "Birth date must be in the past",
	}),
});

// ==============================================
// EVENTS SCHEMAS
// ==============================================

export const selectEventsSchema = createSelectSchema(events);
export const insertEventsSchema = createInsertSchema(events, {
	name: (schema) => schema.min(2).max(200),
	description: (schema) => schema.max(5000).optional(),
	city: (schema) => schema.min(2).max(100),
	latitude: (schema) =>
		schema.refine((val) => {
			const num = parseFloat(val);
			return num >= -90 && num <= 90;
		}, "Latitude must be between -90 and 90"),
	longitude: (schema) =>
		schema.refine((val) => {
			const num = parseFloat(val);
			return num >= -180 && num <= 180;
		}, "Longitude must be between -180 and 180"),
	registrationLink: (schema) =>
		schema.url("Must be a valid URL").max(500),
	startDate: z.coerce.date(),
	endDate: z.coerce.date(),
	category: (schema) => schema.max(50).optional(),
	imageUrl: (schema) => schema.url("Must be a valid URL").max(500).optional(),
}).refine((data) => data.endDate > data.startDate, {
	message: "End date must be after start date",
	path: ["endDate"],
});

export const updateEventsSchema = createUpdateSchema(events, {
	name: (schema) => schema.min(2).max(200),
	description: (schema) => schema.max(5000).optional(),
	city: (schema) => schema.min(2).max(100),
	latitude: (schema) =>
		schema.refine((val) => {
			const num = parseFloat(val);
			return num >= -90 && num <= 90;
		}, "Latitude must be between -90 and 90"),
	longitude: (schema) =>
		schema.refine((val) => {
			const num = parseFloat(val);
			return num >= -180 && num <= 180;
		}, "Longitude must be between -180 and 180"),
	registrationLink: (schema) =>
		schema.url("Must be a valid URL").max(500),
	startDate: z.coerce.date(),
	endDate: z.coerce.date(),
	category: (schema) => schema.max(50).optional(),
	imageUrl: (schema) => schema.url("Must be a valid URL").max(500).optional(),
});

// ==============================================
// TOURISM PLACES SCHEMAS
// ==============================================

export const selectTourismPlacesSchema = createSelectSchema(tourismPlaces);
export const insertTourismPlacesSchema = createInsertSchema(tourismPlaces, {
	name: (schema) => schema.min(2).max(200),
	description: (schema) => schema.max(5000).optional(),
	city: (schema) => schema.min(2).max(100),
	latitude: (schema) =>
		schema.refine((val) => {
			const num = parseFloat(val);
			return num >= -90 && num <= 90;
		}, "Latitude must be between -90 and 90"),
	longitude: (schema) =>
		schema.refine((val) => {
			const num = parseFloat(val);
			return num >= -180 && num <= 180;
		}, "Longitude must be between -180 and 180"),
	type: (schema) => schema.max(50).optional(),
	imageUrl: (schema) => schema.url("Must be a valid URL").max(500).optional(),
});

export const updateTourismPlacesSchema = createUpdateSchema(tourismPlaces, {
	name: (schema) => schema.min(2).max(200),
	description: (schema) => schema.max(5000).optional(),
	city: (schema) => schema.min(2).max(100),
	latitude: (schema) =>
		schema.refine((val) => {
			const num = parseFloat(val);
			return num >= -90 && num <= 90;
		}, "Latitude must be between -90 and 90"),
	longitude: (schema) =>
		schema.refine((val) => {
			const num = parseFloat(val);
			return num >= -180 && num <= 180;
		}, "Longitude must be between -180 and 180"),
	type: (schema) => schema.max(50).optional(),
	imageUrl: (schema) => schema.url("Must be a valid URL").max(500).optional(),
});

// ==============================================
// TYPE EXPORTS
// ==============================================

// Users Types
export type InsertUsersSchema = z.infer<typeof insertUsersSchema>;
export type UpdateUsersSchema = z.infer<typeof updateUsersSchema>;
export type SelectUsersSchema = z.infer<typeof selectUsersSchema>;

// Children Types
export type InsertChildrenSchema = z.infer<typeof insertChildrenSchema>;
export type UpdateChildrenSchema = z.infer<typeof updateChildrenSchema>;
export type SelectChildrenSchema = z.infer<typeof selectChildrenSchema>;

// Events Types
export type InsertEventsSchema = z.infer<typeof insertEventsSchema>;
export type UpdateEventsSchema = z.infer<typeof updateEventsSchema>;
export type SelectEventsSchema = z.infer<typeof selectEventsSchema>;

// Tourism Places Types
export type InsertTourismPlacesSchema = z.infer<
	typeof insertTourismPlacesSchema
>;
export type UpdateTourismPlacesSchema = z.infer<
	typeof updateTourismPlacesSchema
>;
export type SelectTourismPlacesSchema = z.infer<
	typeof selectTourismPlacesSchema
>;
