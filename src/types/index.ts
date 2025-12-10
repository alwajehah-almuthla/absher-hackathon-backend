import type { OpenAPIHono, RouteConfig, RouteHandler } from "@hono/zod-openapi";
import type { Context, Hono } from "hono";

export type AppEnv = {};
export type AppType = Hono<AppEnv>;
export type AppContext = Context<AppEnv>;
export type AppRouter = OpenAPIHono<AppEnv>;
export type AppRouteHandler<R extends RouteConfig> = RouteHandler<R, AppEnv>;
export type AppOpenAPI = OpenAPIHono<AppEnv>;
