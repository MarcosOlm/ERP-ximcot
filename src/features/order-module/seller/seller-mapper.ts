import type {
	Seller,
	SellerCreateForm,
	SellerCreateRequest,
	SellerResponse,
	SellerUpdateForm,
	SellerUpdateRequest,
} from "./seller-type";
export const sellerCreateMapper = (
	input: SellerCreateForm,
): SellerCreateRequest => ({
	name: input.name,
	document: input.document,
	email: input.email || null,
	telephone: input.telephone || null,
});
export const sellerUpdateMapper = (
	input: SellerUpdateForm,
	identity: Pick<SellerUpdateRequest, "id">,
): SellerUpdateRequest => ({
	id: identity.id,
	name: input.name,
	document: input.document,
	email: input.email || null,
	telephone: input.telephone || null,
	isEnable: input.isEnable,
});
export const sellerResponseMapper = (input: SellerResponse): Seller => ({
	id: input.id,
	name: input.name,
	document: input.document,
	email: input.email,
	telephone: input.telephone,
	isEnable: input.isEnable,
});
