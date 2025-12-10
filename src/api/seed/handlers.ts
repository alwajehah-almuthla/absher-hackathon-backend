import { sql } from "drizzle-orm";
import * as HttpStatusCodes from "stoker/http-status-codes";
import { db } from "@/db";
import { children, events, tourismPlaces, users } from "@/db/schema";
import { errorResponse, successResponse } from "@/lib/response-helper";
import type { AppRouteHandler } from "@/types";
import type {
	ClearSeedRoute,
	SeedAllRoute,
	SeedChildrenRoute,
	SeedEventsRoute,
	SeedTourismRoute,
	SeedUsersRoute,
} from "./routes";

// Predefined user seed data
const seedUsersData = [
	{
		nationalId: "1001001001",
		name: "محمد عبدالله العتيبي",
		phone: "+966501234567",
		birthDate: "1985-05-15",
	},
	{
		nationalId: "1002002002",
		name: "أحمد سعد المطيري",
		phone: "+966502345678",
		birthDate: "1982-11-20",
	},
	{
		nationalId: "1003003003",
		name: "خالد فهد الدوسري",
		phone: "+966503456789",
		birthDate: "1988-03-08",
	},
	{
		nationalId: "1004004004",
		name: "عبدالرحمن ماجد الغامدي",
		phone: "+966504567890",
		birthDate: "1990-07-25",
	},
	{
		nationalId: "1005005005",
		name: "فيصل عمر الزهراني",
		phone: "+966505678901",
		birthDate: "1987-09-12",
	},
];

// Predefined children seed data (without parent_id, will be resolved dynamically)
const seedChildrenData = [
	{
		parentNationalId: "1001001001",
		nationalId: "1111111111",
		name: "أحمد محمد العتيبي",
		birthDate: "2010-03-15",
	},
	{
		parentNationalId: "1001001001",
		nationalId: "2222222222",
		name: "فاطمة محمد العتيبي",
		birthDate: "2012-07-20",
	},
	{
		parentNationalId: "1002002002",
		nationalId: "3333333333",
		name: "عبدالله أحمد المطيري",
		birthDate: "2011-01-10",
	},
	{
		parentNationalId: "1002002002",
		nationalId: "4444444444",
		name: "نورة أحمد المطيري",
		birthDate: "2013-09-05",
	},
	{
		parentNationalId: "1003003003",
		nationalId: "5555555555",
		name: "محمد خالد الدوسري",
		birthDate: "2009-11-28",
	},
	{
		parentNationalId: "1003003003",
		nationalId: "6666666666",
		name: "سارة خالد الدوسري",
		birthDate: "2014-02-14",
	},
	{
		parentNationalId: "1004004004",
		nationalId: "7777777777",
		name: "يوسف عبدالرحمن الغامدي",
		birthDate: "2010-06-30",
	},
	{
		parentNationalId: "1004004004",
		nationalId: "8888888888",
		name: "ريم عبدالرحمن الغامدي",
		birthDate: "2015-04-18",
	},
	{
		parentNationalId: "1005005005",
		nationalId: "9999999999",
		name: "خالد فيصل الزهراني",
		birthDate: "2011-12-03",
	},
	{
		parentNationalId: "1005005005",
		nationalId: "0000000000",
		name: "هند فيصل الزهراني",
		birthDate: "2013-08-25",
	},
];

// Riyadh tourism places
const riyadhTourismPlaces = [
	{
		name: "برج المملكة",
		description:
			"برج شهير في الرياض يحتوي على مراكز تسوق ومطاعم وجسر سماوي للمشاهدة",
		type: "معلم سياحي",
		lat: 24.7114,
		lng: 46.6753,
	},
	{
		name: "الدرعية التاريخية",
		description: "موقع تراثي عالمي ومهد الدولة السعودية الأولى",
		type: "موقع تاريخي",
		lat: 24.7322,
		lng: 46.5767,
	},
	{
		name: "وادي حنيفة",
		description: "وادي طبيعي جميل مثالي للنزهات والمشي",
		type: "طبيعة",
		lat: 24.6208,
		lng: 46.6186,
	},
	{
		name: "المتحف الوطني السعودي",
		description: "متحف شامل يعرض تاريخ المملكة والحضارة العربية",
		type: "متحف",
		lat: 24.6478,
		lng: 46.7119,
	},
	{
		name: "قصر المصمك",
		description: "حصن تاريخي شهير في وسط الرياض",
		type: "موقع تاريخي",
		lat: 24.6314,
		lng: 46.7138,
	},
	{
		name: "حديقة الملك عبدالله",
		description: "حديقة كبيرة وجميلة مع نوافير راقصة",
		type: "حديقة",
		lat: 24.6951,
		lng: 46.6193,
	},
	{
		name: "برج الفيصلية",
		description: "برج مميز بتصميمه الهرمي يضم فندق ومطاعم فاخرة",
		type: "معلم سياحي",
		lat: 24.6896,
		lng: 46.6853,
	},
	{
		name: "منتزه سلام",
		description: "منتزه عائلي كبير مع مساحات خضراء وألعاب أطفال",
		type: "منتزه",
		lat: 24.7854,
		lng: 46.6514,
	},
	{
		name: "سوق الزل",
		description: "سوق تقليدي شهير للتحف والمقتنيات القديمة",
		type: "سوق تقليدي",
		lat: 24.6404,
		lng: 46.7173,
	},
	{
		name: "حديقة الحيوان بالرياض",
		description: "حديقة حيوانات تضم مجموعة متنوعة من الحيوانات",
		type: "حديقة حيوان",
		lat: 24.7521,
		lng: 46.7294,
	},
];

// Riyadh events
const riyadhEvents = [
	{
		name: "موسم الرياض 2025",
		description:
			"مهرجان ترفيهي ضخم يتضمن حفلات وعروض ومطاعم عالمية ومناطق ألعاب",
		category: "مهرجان",
	},
	{
		name: "معرض الكتاب الدولي",
		description: "معرض سنوي للكتب يضم دور نشر عربية وعالمية",
		category: "ثقافي",
	},
	{
		name: "سباق فورمولا إي",
		description: "سباق سيارات كهربائية عالمي في شوارع الرياض",
		category: "رياضي",
	},
	{
		name: "مهرجان الجنادرية",
		description: "مهرجان تراثي وطني يحتفي بالثقافة السعودية",
		category: "تراثي",
	},
	{
		name: "معرض الرياض للسيارات",
		description: "معرض سنوي يستعرض أحدث موديلات السيارات",
		category: "معرض",
	},
	{
		name: "مؤتمر ليب التقني",
		description: "مؤتمر عالمي للتقنية والابتكار",
		category: "تقني",
	},
	{
		name: "كرنفال الرياض",
		description: "كرنفال عائلي بألعاب ترفيهية وعروض حية",
		category: "ترفيهي",
	},
	{
		name: "مهرجان الطعام السعودي",
		description: "احتفالية بالمطبخ السعودي التقليدي والحديث",
		category: "طعام",
	},
];

export const seedUsers: AppRouteHandler<SeedUsersRoute> = async (c) => {
	try {
		await db.insert(users).values(seedUsersData);

		return successResponse(
			c,
			{ success: true, message: "Users seeded successfully", count: seedUsersData.length },
			"Users seeded successfully",
			HttpStatusCodes.CREATED,
		);
	} catch (error) {
		console.error("Error seeding users:", error);
		return errorResponse(
			c,
			"Error seeding users",
			HttpStatusCodes.INTERNAL_SERVER_ERROR,
		);
	}
};

export const seedChildren: AppRouteHandler<SeedChildrenRoute> = async (c) => {
	try {
		// Get all users to map national IDs to user IDs
		const allUsers = await db.select().from(users);

		if (allUsers.length === 0) {
			return errorResponse(
				c,
				"No users found. Please seed users first.",
				HttpStatusCodes.BAD_REQUEST,
			);
		}

		// Create a map of national ID to user ID
		const userMap = new Map(allUsers.map(user => [user.nationalId, user.id]));

		// Map children data with correct parent IDs
		const childrenData = seedChildrenData
			.map(child => {
				const parentId = userMap.get(child.parentNationalId);
				if (!parentId) return null;
				return {
					parentId,
					nationalId: child.nationalId,
					name: child.name,
					birthDate: child.birthDate,
				};
			})
			.filter((child): child is NonNullable<typeof child> => child !== null);

		await db.insert(children).values(childrenData);

		return successResponse(
			c,
			{
				success: true,
				message: "Children seeded successfully",
				count: childrenData.length,
			},
			"Children seeded successfully",
			HttpStatusCodes.CREATED,
		);
	} catch (error) {
		console.error("Error seeding children:", error);
		return errorResponse(
			c,
			"Error seeding children",
			HttpStatusCodes.INTERNAL_SERVER_ERROR,
		);
	}
};

export const seedEvents: AppRouteHandler<SeedEventsRoute> = async (c) => {
	try {
		const eventsData = riyadhEvents.map((event) => {
			const startDate = new Date();
			startDate.setDate(startDate.getDate() + Math.floor(Math.random() * 60));
			const endDate = new Date(startDate);
			endDate.setDate(endDate.getDate() + Math.floor(Math.random() * 7) + 1);

			// Random location in Riyadh
			const lat = 24.4 + Math.random() * 0.5;
			const lng = 46.4 + Math.random() * 0.6;

			return {
				name: event.name,
				description: event.description,
				city: "الرياض",
				latitude: lat.toFixed(8),
				longitude: lng.toFixed(8),
				registrationLink: `https://example.com/events/${Math.random().toString(36).substring(7)}`,
				startDate: startDate,
				endDate: endDate,
				category: event.category,
				imageUrl: `https://picsum.photos/seed/${Math.random()}/800/600`,
			};
		});

		await db.insert(events).values(eventsData);

		return successResponse(
			c,
			{
				success: true,
				message: "Events seeded successfully",
				count: eventsData.length,
			},
			"Events seeded successfully",
			HttpStatusCodes.CREATED,
		);
	} catch (error) {
		console.error("Error seeding events:", error);
		return errorResponse(
			c,
			"Error seeding events",
			HttpStatusCodes.INTERNAL_SERVER_ERROR,
		);
	}
};

export const seedTourism: AppRouteHandler<SeedTourismRoute> = async (c) => {
	try {
		const tourismData = riyadhTourismPlaces.map((place) => ({
			name: place.name,
			description: place.description,
			city: "الرياض",
			latitude: place.lat.toFixed(8),
			longitude: place.lng.toFixed(8),
			type: place.type,
			imageUrl: `https://picsum.photos/seed/${Math.random()}/800/600`,
		}));

		await db.insert(tourismPlaces).values(tourismData);

		return successResponse(
			c,
			{
				success: true,
				message: "Tourism places seeded successfully",
				count: tourismData.length,
			},
			"Tourism places seeded successfully",
			HttpStatusCodes.CREATED,
		);
	} catch (error) {
		console.error("Error seeding tourism places:", error);
		return errorResponse(
			c,
			"Error seeding tourism places",
			HttpStatusCodes.INTERNAL_SERVER_ERROR,
		);
	}
};

export const seedAll: AppRouteHandler<SeedAllRoute> = async (c) => {
	try {
		// 1. Seed users
		await db.insert(users).values(seedUsersData);

		// Get all users for children seeding
		const allUsers = await db.select().from(users);

		// Create a map of national ID to user ID
		const userMap = new Map(allUsers.map(user => [user.nationalId, user.id]));

		// 2. Seed children
		const childrenData = seedChildrenData
			.map(child => {
				const parentId = userMap.get(child.parentNationalId);
				if (!parentId) return null;
				return {
					parentId,
					nationalId: child.nationalId,
					name: child.name,
					birthDate: child.birthDate,
				};
			})
			.filter((child): child is NonNullable<typeof child> => child !== null);
		await db.insert(children).values(childrenData);

		// Seed events
		const eventsData = riyadhEvents.map((event) => {
			const startDate = new Date();
			startDate.setDate(startDate.getDate() + Math.floor(Math.random() * 60));
			const endDate = new Date(startDate);
			endDate.setDate(endDate.getDate() + Math.floor(Math.random() * 7) + 1);

			const lat = 24.4 + Math.random() * 0.5;
			const lng = 46.4 + Math.random() * 0.6;

			return {
				name: event.name,
				description: event.description,
				city: "الرياض",
				latitude: lat.toFixed(8),
				longitude: lng.toFixed(8),
				registrationLink: `https://example.com/events/${Math.random().toString(36).substring(7)}`,
				startDate: startDate,
				endDate: endDate,
				category: event.category,
				imageUrl: `https://picsum.photos/seed/${Math.random()}/800/600`,
			};
		});
		await db.insert(events).values(eventsData);

		// Seed tourism places
		const tourismData = riyadhTourismPlaces.map((place) => ({
			name: place.name,
			description: place.description,
			city: "الرياض",
			latitude: place.lat.toFixed(8),
			longitude: place.lng.toFixed(8),
			type: place.type,
			imageUrl: `https://picsum.photos/seed/${Math.random()}/800/600`,
		}));
		await db.insert(tourismPlaces).values(tourismData);

		return successResponse(
			c,
			{
				users: seedUsersData.length,
				children: childrenData.length,
				events: eventsData.length,
				tourism: tourismData.length,
			},
			"All data seeded successfully",
			HttpStatusCodes.CREATED,
		);
	} catch (error) {
		console.error("Error seeding all data:", error);
		return errorResponse(
			c,
			"Error seeding all data",
			HttpStatusCodes.INTERNAL_SERVER_ERROR,
		);
	}
};

export const clearSeed: AppRouteHandler<ClearSeedRoute> = async (c) => {
	try {
		// Delete in correct order (children first due to foreign key)
		await db.delete(children);
		await db.delete(users);
		await db.delete(events);
		await db.delete(tourismPlaces);

		return successResponse(
			c,
			null,
			"All data cleared successfully",
			HttpStatusCodes.OK,
		);
	} catch (error) {
		console.error("Error clearing data:", error);
		return errorResponse(
			c,
			"Error clearing data",
			HttpStatusCodes.INTERNAL_SERVER_ERROR,
		);
	}
};
