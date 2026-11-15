import type {
	PartnerType,
	PartnerTypeCreateForm,
	PartnerTypeCreateRequest,
	PartnerTypeResponse,
	PartnerTypeUpdateForm,
	PartnerTypeUpdateRequest,
} from "./partner-type-type";
export const partnerTypeCreateMapper = (
	input: PartnerTypeCreateForm,
): PartnerTypeCreateRequest => ({
	name: input.name,
});
export const partnerTypeUpdateMapper = (
	input: PartnerTypeUpdateForm,
	identity: Pick<PartnerTypeUpdateRequest, "id">,
): PartnerTypeUpdateRequest => ({
	id: identity.id,
	name: input.name,
});
export const partnerTypeResponseMapper = (
	input: PartnerTypeResponse,
): PartnerType => ({
	id: input.id,
	name: input.name,
});
