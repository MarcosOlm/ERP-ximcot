import { api } from "#/integrations/api/axios";
import {
	taxCreateMapper,
	taxResponseMapper,
	taxUpdateMapper,
} from "./tax-mapper";
import type {
	TaxCreateForm,
	TaxListResponse,
	TaxResponse,
	TaxUpdateForm,
	TaxUpdateRequest,
} from "./tax-type";
export async function createTax(input: TaxCreateForm) {
	const { data } = await api.post<TaxResponse>("/taxs", taxCreateMapper(input));
	return taxResponseMapper(data);
}
export async function updateTax(
	input: TaxUpdateForm,
	identity: Pick<TaxUpdateRequest, "id">,
) {
	const mapped = taxUpdateMapper(input, identity);
	const { id, ...body } = mapped;
	const { data } = await api.put<TaxResponse>(
		`/taxs/${encodeURIComponent(id)}`,
		body,
	);
	return taxResponseMapper(data);
}
export async function listTaxs() {
	const { data } = await api.get<TaxListResponse>("/taxs");
	return data.taxs.map(taxResponseMapper);
}
export async function getTax(id: string) {
	const { data } = await api.get<TaxResponse>(
		`/taxs/${encodeURIComponent(id)}`,
	);
	return taxResponseMapper(data);
}
