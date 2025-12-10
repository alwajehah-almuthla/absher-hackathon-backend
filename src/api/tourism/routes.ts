import { createRoute } from "@hono/zod-openapi";
import { z } from "zod";
import * as HttpStatusCodes from "stoker/http-status-codes";
import { createErrorSchema, jsonContentRequired } from "@/lib/validators";
import { TourismValidation } from "./validations";

const tags = ["Tourism"];

export const exploreTourism = createRoute({
	path: "/explore",
	method: "get",
	tags,
	summary: "Get all tourism places",
	description: "Retrieve all tourism places in the system",
	responses: {
		[HttpStatusCodes.OK]: {
			description: "Tourism places retrieved successfully",
			content: {
				"application/json": {
					schema: z.object({
						success: z.boolean(),
						message: z.string(),
						data: z.array(TourismValidation.tourismPlaceResponse),
					}),
				},
			},
		},
	},
});

export const getNearbyTourism = createRoute({
	path: "/nearby",
	method: "get",
	tags,
	summary: "Get nearby tourism places",
	description: "Retrieve tourism places within a specified radius from coordinates",
	request: {
		query: TourismValidation.nearbyRequest,
	},
	responses: {
		[HttpStatusCodes.OK]: {
			description: "Nearby tourism places retrieved successfully",
			content: {
				"application/json": {
					schema: z.object({
						success: z.boolean(),
						message: z.string(),
						data: z.array(TourismValidation.tourismPlaceResponse),
					}),
				},
			},
		},
	},
});

export const getTourismPlace = createRoute({
	path: "/{placeId}",
	method: "get",
	tags,
	summary: "Get tourism place details",
	description: "Retrieve details of a specific tourism place",
	request: {
		params: TourismValidation.placeIdParam,
	},
	responses: {
		[HttpStatusCodes.OK]: {
			description: "Tourism place retrieved successfully",
			content: {
				"application/json": {
					schema: z.object({
						success: z.boolean(),
						message: z.string(),
						data: TourismValidation.tourismPlaceResponse,
					}),
				},
			},
		},
		[HttpStatusCodes.NOT_FOUND]: createErrorSchema("Tourism place not found"),
	},
});

export type ExploreTourismRoute = typeof exploreTourism;
export type GetNearbyTourismRoute = typeof getNearbyTourism;
export type GetTourismPlaceRoute = typeof getTourismPlace;
