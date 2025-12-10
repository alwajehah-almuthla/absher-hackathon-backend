import { createRouter } from "@/lib/create-app";
import * as handlers from "./handlers";
import * as routes from "./routes";

const router = createRouter();

// Seed routes
router.openapi(routes.seedUsers, handlers.seedUsers);
router.openapi(routes.seedChildren, handlers.seedChildren);
router.openapi(routes.seedEvents, handlers.seedEvents);
router.openapi(routes.seedTourism, handlers.seedTourism);
router.openapi(routes.seedAll, handlers.seedAll);
router.openapi(routes.clearSeed, handlers.clearSeed);

export default router;
