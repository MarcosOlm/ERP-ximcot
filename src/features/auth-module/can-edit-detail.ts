import type { QueryClient } from "@tanstack/react-query";
import { sessionOptions } from "./auth-hook";
import { hasPermission, type PermissionModule } from "./auth-permissions";
import type { UserSession } from "./auth-type";

export function canEditDetail(client: QueryClient, module: PermissionModule) {
	const session = client.getQueryData<UserSession>(sessionOptions().queryKey);
	return hasPermission(session, module, "PUT");
}
