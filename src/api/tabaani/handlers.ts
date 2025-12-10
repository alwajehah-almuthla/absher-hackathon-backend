import { eq } from "drizzle-orm";
import * as HttpStatusCodes from "stoker/http-status-codes";
import { db } from "@/db";
import { children, users } from "@/db/schema";
import { errorResponse, successResponse } from "@/lib/response-helper";
import type { AppRouteHandler } from "@/types";
import type { GetChildLocationRoute, GetChildrenRoute } from "./routes";

// Helper function to calculate age from birth date
function calculateAge(birthDate: Date): number {
	const today = new Date();
	let age = today.getFullYear() - birthDate.getFullYear();
	const monthDiff = today.getMonth() - birthDate.getMonth();
	if (
		monthDiff < 0 ||
		(monthDiff === 0 && today.getDate() < birthDate.getDate())
	) {
		age--;
	}
	return age;
}

// Helper function to generate random location in Riyadh
// Riyadh approximate boundaries: 24.4° to 24.9°N, 46.4° to 47.0°E
function generateRandomRiyadhLocation() {
	const minLat = 24.4;
	const maxLat = 24.9;
	const minLon = 46.4;
	const maxLon = 47.0;

	const latitude = minLat + Math.random() * (maxLat - minLat);
	const longitude = minLon + Math.random() * (maxLon - minLon);

	// Random Riyadh area names for demonstration
	const areas = [
		"Al Olaya",
		"Al Malaz",
		"Al Wurud",
		"King Fahd District",
		"Diplomatic Quarter",
		"Al Sahafa",
		"Al Yasmin",
		"Granada",
		"Al Nakheel",
		"Al Sulimaniyah",
		"Al Rabie",
		"Al Narjis",
		"Al Izdihar",
		"Al Andalus",
		"Hittin",
	];

	const randomArea = areas[Math.floor(Math.random() * areas.length)];
	const address = `${randomArea}, Riyadh, Saudi Arabia`;

	return { latitude, longitude, address };
}

export const getChildren: AppRouteHandler<GetChildrenRoute> = async (c) => {
	try {
		const { parentNationalId } = c.req.valid("param");

		// Find the parent by national ID
		const [parent] = await db
			.select()
			.from(users)
			.where(eq(users.nationalId, parentNationalId));

		if (!parent) {
			return errorResponse(c, "Parent not found", HttpStatusCodes.NOT_FOUND);
		}

		// Get all children of this parent
		const parentChildren = await db
			.select()
			.from(children)
			.where(eq(children.parentId, parent.id));

		// Filter children under 18
		const childrenUnder18 = parentChildren.filter((child) => {
			const birthDate = new Date(child.birthDate);
			const age = calculateAge(birthDate);
			return age < 18;
		});

		return successResponse(
			c,
			childrenUnder18,
			"Children retrieved successfully",
			HttpStatusCodes.OK,
		);
	} catch (error) {
		console.error("Error fetching children:", error);
		return errorResponse(
			c,
			"Error fetching children",
			HttpStatusCodes.INTERNAL_SERVER_ERROR,
		);
	}
};

export const getChildLocation: AppRouteHandler<GetChildLocationRoute> = async (
	c,
) => {
	try {
		const { childId } = c.req.valid("param");

		// Get the child
		const [child] = await db
			.select()
			.from(children)
			.where(eq(children.id, childId));

		if (!child) {
			return errorResponse(
				c,
				"Child not found",
				HttpStatusCodes.NOT_FOUND,
			);
		}

		// Check if child is under 18
		const birthDate = new Date(child.birthDate);
		const age = calculateAge(birthDate);

		if (age >= 18) {
			return errorResponse(
				c,
				"Child is 18 or older",
				HttpStatusCodes.FORBIDDEN,
			);
		}

		// Generate random location in Riyadh
		const location = generateRandomRiyadhLocation();

		const locationData = {
			childId: child.id,
			childName: child.name,
			latitude: location.latitude,
			longitude: location.longitude,
			address: location.address,
			timestamp: new Date().toISOString(),
		};

		return successResponse(
			c,
			locationData,
			"Child location retrieved successfully",
			HttpStatusCodes.OK,
		);
	} catch (error) {
		console.error("Error fetching child location:", error);
		return errorResponse(
			c,
			"Error fetching child location",
			HttpStatusCodes.INTERNAL_SERVER_ERROR,
		);
	}
};
