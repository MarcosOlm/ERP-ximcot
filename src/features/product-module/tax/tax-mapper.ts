import type {
	Tax,
	TaxCreateForm,
	TaxCreateRequest,
	TaxResponse,
	TaxUpdateForm,
	TaxUpdateRequest,
} from "./tax-type";
export const taxCreateMapper = (input: TaxCreateForm): TaxCreateRequest => ({
	productForeignId: input.productForeignId,
	aliquotaIcms: input.aliquotaIcms,
	aliquotaIpi: input.aliquotaIpi,
	productOrigin: input.productOrigin,
	taxConfiguration: input.taxConfiguration,
});
export const taxUpdateMapper = (
	input: TaxUpdateForm,
	identity: Pick<TaxUpdateRequest, "id">,
): TaxUpdateRequest => ({
	id: identity.id,
	aliquotaIcms: input.aliquotaIcms,
	aliquotaIpi: input.aliquotaIpi,
	productOrigin: input.productOrigin,
	taxConfiguration: input.taxConfiguration,
});
export const taxResponseMapper = (input: TaxResponse): Tax => ({
	productForeignId: input.productForeignId,
	id: input.id,
	aliquotaIcms: input.aliquotaIcms,
	aliquotaIpi: input.aliquotaIpi,
	productOrigin: input.productOrigin,
	taxConfiguration: input.taxConfiguration,
});
