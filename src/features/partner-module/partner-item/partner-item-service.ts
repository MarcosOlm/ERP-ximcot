import { api } from "#/integrations/api/axios";
import {
	partnerItemCreateMapper,
	partnerItemResponseMapper,
	partnerItemUpdateMapper,
} from "./partner-item-mapper";
import type {
	PartnerItemCreateForm,
	PartnerItemResponse,
	PartnerItemUpdateForm,
	PartnerItemUpdateRequest,
} from "./partner-item-type";
export async function createPartnerItem(input: PartnerItemCreateForm) {
	const { data } = await api.post<PartnerItemResponse>(
		"/partner-items",
		partnerItemCreateMapper(input),
	);
	return partnerItemResponseMapper(data);
}
export async function updatePartnerItem(
	input: PartnerItemUpdateForm,
	identity: Pick<PartnerItemUpdateRequest, "id">,
) {
	const mapped = partnerItemUpdateMapper(input, identity);
	const { id, ...body } = mapped;
	const { data } = await api.put<PartnerItemResponse>(
		`/partner-items/${encodeURIComponent(id)}`,
		body,
	);
	return partnerItemResponseMapper(data);
}
