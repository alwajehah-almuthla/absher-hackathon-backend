import { createRouter } from "@/lib/create-app";
import * as handlers from "./handlers";
import * as routes from "./routes";

const router = createRouter();

// Events routes
router.openapi(routes.listEvents, handlers.listEvents);
router.openapi(routes.getEvent, handlers.getEvent);

export default router;
