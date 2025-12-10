import { createRouter } from "@/lib/create-app";
import * as handlers from "./handlers";
import * as routes from "./routes";

const router = createRouter();

// Tabaani routes
router.openapi(routes.getChildren, handlers.getChildren);
router.openapi(routes.getChildLocation, handlers.getChildLocation);

export default router;
