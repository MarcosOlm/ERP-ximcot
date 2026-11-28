import { api } from "#/integrations/api/axios";
import type { ListQuery } from "./list-query";

// Forms and related-record selectors need all records; list screens request a specific page.
export async function fetchList<T>(
	path: string,
	key: string,
	filters: ListQuery = {},
): Promise<T[]> {
	if (filters.page !== undefined) {
		const { data } = await api.get<Record<string, T[]>>(path, {
			params: filters,
		});
		return data[key];
	}
	const result: T[] = [];
	const size = filters.size ?? 100;
	for (let page = 1; ; page++) {
		const { data } = await api.get<Record<string, T[]>>(path, {
			params: { ...filters, page, size },
		});
		const items = data[key];
		result.push(...items);
		if (items.length < size) return result;
	}
}
