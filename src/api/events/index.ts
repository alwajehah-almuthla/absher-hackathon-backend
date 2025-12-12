import { createRouter } from "@/lib/create-app";
import * as handlers from "./handlers";
import * as routes from "./routes";

const router = createRouter();

// Events routes
router.openapi(routes.listEvents, handlers.listEvents);
router.openapi(routes.getEvent, handlers.getEvent);
router.openapi(routes.createEvent, handlers.createEvent);
router.openapi(routes.updateEvent, handlers.updateEvent);
router.openapi(routes.deleteEvent, handlers.deleteEvent);

export default router;
