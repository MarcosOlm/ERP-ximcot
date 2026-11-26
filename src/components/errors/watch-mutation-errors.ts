import type { QueryClient } from "@tanstack/react-query";
import { httpStatus } from "./http-error.ts";

export function watchMutationErrors(
	client: QueryClient,
	onError: (status: number) => void,
) {
	const startedHere = new Set<number>();
	return client.getMutationCache().subscribe((event) => {
		if (event.type === "added") startedHere.add(event.mutation.mutationId);
		if (event.type === "removed") startedHere.delete(event.mutation.mutationId);
		if (
			event.type !== "updated" ||
			!startedHere.has(event.mutation.mutationId) ||
			event.action.type !== "error"
		)
			return;
		const status = httpStatus(event.mutation.state.error);
		if (status !== undefined) onError(status);
	});
}
