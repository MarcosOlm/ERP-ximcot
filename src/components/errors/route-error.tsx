import { useQueryClient } from "@tanstack/react-query";
import {
	type ErrorComponentProps,
	useLocation,
	useRouter,
} from "@tanstack/react-router";
import { sessionOptions } from "#/features/auth-module/auth-hook";
import {
	hasPermission,
	routeModule,
} from "#/features/auth-module/auth-permissions";
import { AccessDeniedError } from "./access-denied-error";
import { Forbidden } from "./forbidden";
import { httpStatus, isDependencyError } from "./http-error";
import { NotFound } from "./not-found";
import { ServerError } from "./server-error";

export function RouteError({ error }: ErrorComponentProps) {
	const router = useRouter();
	const client = useQueryClient();
	const pathname = useLocation({ select: (location) => location.pathname });
	const module = routeModule(pathname);
	const session = client.getQueryData(sessionOptions().queryKey);
	if (error instanceof AccessDeniedError)
		return <Forbidden reason={error.reason} />;
	if (httpStatus(error) === 404) return <NotFound />;
	if (httpStatus(error) === 403) {
		const dependencies =
			module &&
			hasPermission(session, module, "GET") &&
			isDependencyError(error, module);
		return <Forbidden reason={dependencies ? "dependencies" : "view"} />;
	}
	return <ServerError onRetry={() => router.invalidate()} />;
}
