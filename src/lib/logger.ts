import pino from "pino";

const logger = pino({
	// eslint-disable-next-line node/no-process-env
	level: process.env.LOG_LEVEL || "info",
	// Remove pino-pretty for clean JSON logs
	formatters: {
		level: (label) => {
			return { level: label };
		},
	},
	timestamp: pino.stdTimeFunctions.isoTime,
	// eslint-disable-next-line node/no-process-env
	transport:
		process.env.NODE_ENV === "production"
			? undefined
			: {
					target: "pino/file",
					options: {
						destination: "./logs/app.log",
					},
				},
});

export default logger;
