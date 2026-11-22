import type {
	PartnerItem,
	PartnerItemCreateForm,
	PartnerItemCreateRequest,
	PartnerItemResponse,
	PartnerItemUpdateForm,
	PartnerItemUpdateRequest,
} from "./partner-item-type";
export const partnerItemCreateMapper = (
	input: PartnerItemCreateForm,
): PartnerItemCreateRequest => ({
	partnerForeignId: input.partnerForeignId,
	partnerTypeForeignId: input.partnerTypeForeignId,
});
export const partnerItemUpdateMapper = (
	input: PartnerItemUpdateForm,
	identity: Pick<PartnerItemUpdateRequest, "id">,
): PartnerItemUpdateRequest => ({
	id: identity.id,
	partnerForeignId: input.partnerForeignId,
	partnerTypeForeignId: input.partnerTypeForeignId,
	isEnable: input.isEnable,
});
export const partnerItemResponseMapper = (
	input: PartnerItemResponse,
): PartnerItem => ({
	id: input.id,
	partnerForeignId: input.partnerForeignId,
	partnerType: input.partnerType,
	isEnable: input.isEnable,

	partnerTypeForeignId: input.partnerType?.id,
});
