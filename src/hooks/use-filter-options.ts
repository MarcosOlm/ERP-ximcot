import { useQuery } from "@tanstack/react-query";
import { api } from "#/integrations/api/axios";
import { companyTokenStore } from "#/stores/company-token.store";

// Related records are loaded separately so their labels remain available when the list is filtered.
export function useFilterOptions(
	resource: string,
	key: string,
	paginated = false,
) {
	const token = companyTokenStore((state) => state.token);
	const query = useQuery({
		queryKey: ["filter-options", resource, token],
		queryFn: async () => {
			const result: { value: string; label: string }[] = [];
			let page = 1;
			while (true) {
				const { data } = await api.get<
					Record<string, { id: string; name?: string; type?: string }[]>
				>(resource, { params: paginated ? { page, size: 100 } : undefined });
				const items = data[key];
				result.push(
					...items.map((item) => ({
						value: item.id,
						label: item.name ?? item.type ?? item.id,
					})),
				);
				if (!paginated || items.length < 100) break;
				page++;
			}
			return result;
		},
		staleTime: 60_000,
	});
	return query.data ?? [];
}
