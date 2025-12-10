import { createRouter } from "@/lib/create-app";
import * as handlers from "./handlers";
import * as routes from "./routes";

const router = createRouter();

// Tourism routes
router.openapi(routes.exploreTourism, handlers.exploreTourism);
router.openapi(routes.getNearbyTourism, handlers.getNearbyTourism);
router.openapi(routes.getTourismPlace, handlers.getTourismPlace);

export default router;
