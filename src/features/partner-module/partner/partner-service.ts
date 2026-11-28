import { api } from "#/integrations/api/axios";
import type { PartnerFilters } from "#/lib/list-query";
import { fetchList } from "#/lib/list-service";
import {
	partnerCreateMapper,
	partnerResponseMapper,
	partnerUpdateMapper,
} from "./partner-mapper";
import type {
	PartnerCreateForm,
	PartnerListResponse,
	PartnerResponse,
	PartnerUpdateForm,
	PartnerUpdateRequest,
} from "./partner-type";
export async function createPartner(input: PartnerCreateForm) {
	const { data } = await api.post<PartnerResponse>(
		"/partners",
		partnerCreateMapper(input),
	);
	return partnerResponseMapper(data);
}
export async function updatePartner(
	input: PartnerUpdateForm,
	identity: Pick<PartnerUpdateRequest, "id">,
) {
	const mapped = partnerUpdateMapper(input, identity);
	const { id, ...body } = mapped;
	const { data } = await api.put<PartnerResponse>(
		`/partners/${encodeURIComponent(id)}`,
		body,
	);
	return partnerResponseMapper(data);
}
export async function listPartners(filters: PartnerFilters = {}) {
	const items = await fetchList<PartnerListResponse["partners"][number]>(
		"/partners",
		"partners",
		filters,
	);
	return items.map(partnerResponseMapper);
}
export async function getPartner(id: string) {
	const { data } = await api.get<PartnerResponse>(
		`/partners/${encodeURIComponent(id)}`,
	);
	return partnerResponseMapper(data);
}
