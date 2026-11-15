import { api } from "#/integrations/api/axios";
import {
	partnerTypeCreateMapper,
	partnerTypeResponseMapper,
	partnerTypeUpdateMapper,
} from "./partner-type-mapper";
import type {
	PartnerTypeCreateForm,
	PartnerTypeListResponse,
	PartnerTypeResponse,
	PartnerTypeUpdateForm,
	PartnerTypeUpdateRequest,
} from "./partner-type-type";
export async function createPartnerType(input: PartnerTypeCreateForm) {
	const { data } = await api.post<PartnerTypeResponse>(
		"/partner-types",
		partnerTypeCreateMapper(input),
	);
	return partnerTypeResponseMapper(data);
}
export async function updatePartnerType(
	input: PartnerTypeUpdateForm,
	identity: Pick<PartnerTypeUpdateRequest, "id">,
) {
	const mapped = partnerTypeUpdateMapper(input, identity);
	const { id, ...body } = mapped;
	const { data } = await api.put<PartnerTypeResponse>(
		`/partner-types/${encodeURIComponent(id)}`,
		body,
	);
	return partnerTypeResponseMapper(data);
}
export async function listPartnerTypes() {
	const { data } = await api.get<PartnerTypeListResponse>("/partner-types");
	return data.partnerTypes.map(partnerTypeResponseMapper);
}
export async function getPartnerType(id: string) {
	const { data } = await api.get<PartnerTypeResponse>(
		`/partner-types/${encodeURIComponent(id)}`,
	);
	return partnerTypeResponseMapper(data);
}
