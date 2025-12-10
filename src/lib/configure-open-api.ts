import { Scalar } from "@scalar/hono-api-reference";

import type { AppOpenAPI } from "@/types";

export default function configureOpenAPI(app: AppOpenAPI) {
	app.doc("/doc", {
		openapi: "3.0.0",
		info: {
			version: "1.0.0",
			title: "Absher Hackathon API",
		},
	});

	app.get(
		"/reference",
		Scalar({
			theme: "deepSpace",
			layout: "modern",
			defaultHttpClient: {
				targetKey: "node",
				clientKey: "fetch",
			},
			url: "/doc",
		}),
	);
}
