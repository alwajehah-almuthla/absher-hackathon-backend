import { eq, sql } from "drizzle-orm";
import * as HttpStatusCodes from "stoker/http-status-codes";
import { db } from "@/db";
import { tourismPlaces } from "@/db/schema";
import { errorResponse, successResponse } from "@/lib/response-helper";
import type { AppRouteHandler } from "@/types";
import type {
	ExploreTourismRoute,
	GetNearbyTourismRoute,
	GetTourismPlaceRoute,
} from "./routes";

// Haversine formula to calculate distance between two coordinates
function calculateDistance(
	lat1: number,
	lon1: number,
	lat2: number,
	lon2: number,
): number {
	const R = 6371; // Radius of Earth in kilometers
	const dLat = ((lat2 - lat1) * Math.PI) / 180;
	const dLon = ((lon2 - lon1) * Math.PI) / 180;
	const a =
		Math.sin(dLat / 2) * Math.sin(dLat / 2) +
		Math.cos((lat1 * Math.PI) / 180) *
			Math.cos((lat2 * Math.PI) / 180) *
			Math.sin(dLon / 2) *
			Math.sin(dLon / 2);
	const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
	return R * c;
}

export const exploreTourism: AppRouteHandler<ExploreTourismRoute> = async (
	c,
) => {
	try {
		const places = await db.select().from(tourismPlaces);

		return successResponse(
			c,
			places,
			"Tourism places retrieved successfully",
			HttpStatusCodes.OK,
		);
	} catch (error) {
		console.error("Error fetching tourism places:", error);
		return errorResponse(
			c,
			"Error fetching tourism places",
			HttpStatusCodes.INTERNAL_SERVER_ERROR,
		);
	}
};

export const getNearbyTourism: AppRouteHandler<GetNearbyTourismRoute> = async (
	c,
) => {
	try {
		const { lat, lng, radius } = c.req.valid("query");

		// Get all tourism places
		const allPlaces = await db.select().from(tourismPlaces);

		// Filter places within the specified radius
		const nearbyPlaces = allPlaces.filter((place) => {
			const placeLat = parseFloat(place.latitude);
			const placeLng = parseFloat(place.longitude);
			const distance = calculateDistance(lat, lng, placeLat, placeLng);
			return distance <= radius;
		});

		return successResponse(
			c,
			nearbyPlaces,
			`Found ${nearbyPlaces.length} tourism places within ${radius}km`,
			HttpStatusCodes.OK,
		);
	} catch (error) {
		console.error("Error fetching nearby tourism places:", error);
		return errorResponse(
			c,
			"Error fetching nearby tourism places",
			HttpStatusCodes.INTERNAL_SERVER_ERROR,
		);
	}
};

export const getTourismPlace: AppRouteHandler<GetTourismPlaceRoute> = async (
	c,
) => {
	try {
		const { placeId } = c.req.valid("param");

		const [place] = await db
			.select()
			.from(tourismPlaces)
			.where(eq(tourismPlaces.id, placeId));

		if (!place) {
			return errorResponse(
				c,
				"Tourism place not found",
				HttpStatusCodes.NOT_FOUND,
			);
		}

		return successResponse(
			c,
			place,
			"Tourism place retrieved successfully",
			HttpStatusCodes.OK,
		);
	} catch (error) {
		console.error("Error fetching tourism place:", error);
		return errorResponse(
			c,
			"Error fetching tourism place",
			HttpStatusCodes.INTERNAL_SERVER_ERROR,
		);
	}
};
