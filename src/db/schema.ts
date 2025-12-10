import { relations } from "drizzle-orm";
import {
	date,
	decimal,
	pgTable,
	text,
	timestamp,
	uuid,
	varchar,
} from "drizzle-orm/pg-core";

// Users table
export const users = pgTable("users", {
	id: uuid("id").primaryKey().defaultRandom(),
	nationalId: varchar("national_id", { length: 10 }).notNull().unique(),
	name: varchar("name", { length: 100 }).notNull(),
	phone: varchar("phone", { length: 15 }),
	birthDate: date("birth_date").notNull(),
	createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Children table
export const children = pgTable("children", {
	id: uuid("id").primaryKey().defaultRandom(),
	parentId: uuid("parent_id")
		.notNull()
		.references(() => users.id, { onDelete: "cascade" }),
	nationalId: varchar("national_id", { length: 10 }).notNull().unique(),
	name: varchar("name", { length: 100 }).notNull(),
	birthDate: date("birth_date").notNull(),
	createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Events table
export const events = pgTable("events", {
	id: uuid("id").primaryKey().defaultRandom(),
	name: varchar("name", { length: 200 }).notNull(),
	description: text("description"),
	city: varchar("city", { length: 100 }).notNull(),
	latitude: decimal("latitude", { precision: 10, scale: 8 }).notNull(),
	longitude: decimal("longitude", { precision: 11, scale: 8 }).notNull(),
	registrationLink: varchar("registration_link", { length: 500 }).notNull(),
	startDate: timestamp("start_date").notNull(),
	endDate: timestamp("end_date").notNull(),
	category: varchar("category", { length: 50 }),
	imageUrl: varchar("image_url", { length: 500 }),
	createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Tourism places table
export const tourismPlaces = pgTable("tourism_places", {
	id: uuid("id").primaryKey().defaultRandom(),
	name: varchar("name", { length: 200 }).notNull(),
	description: text("description"),
	city: varchar("city", { length: 100 }).notNull(),
	latitude: decimal("latitude", { precision: 10, scale: 8 }).notNull(),
	longitude: decimal("longitude", { precision: 11, scale: 8 }).notNull(),
	type: varchar("type", { length: 50 }),
	imageUrl: varchar("image_url", { length: 500 }),
	createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
	children: many(children),
}));

export const childrenRelations = relations(children, ({ one }) => ({
	parent: one(users, {
		fields: [children.parentId],
		references: [users.id],
	}),
}));
