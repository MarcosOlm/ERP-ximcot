import { api } from "#/integrations/api/axios";
import {
	sellerCreateMapper,
	sellerResponseMapper,
	sellerUpdateMapper,
} from "./seller-mapper";
import type {
	SellerCreateForm,
	SellerListResponse,
	SellerResponse,
	SellerUpdateForm,
	SellerUpdateRequest,
} from "./seller-type";
export async function createSeller(input: SellerCreateForm) {
	const { data } = await api.post<SellerResponse>(
		"/sellers",
		sellerCreateMapper(input),
	);
	return sellerResponseMapper(data);
}
export async function updateSeller(
	input: SellerUpdateForm,
	identity: Pick<SellerUpdateRequest, "id">,
) {
	const mapped = sellerUpdateMapper(input, identity);
	const { id, ...body } = mapped;
	const { data } = await api.put<SellerResponse>(
		`/sellers/${encodeURIComponent(id)}`,
		body,
	);
	return sellerResponseMapper(data);
}
export async function listSellers() {
	const { data } = await api.get<SellerListResponse>("/sellers");
	return data.sellers.map(sellerResponseMapper);
}
export async function getSeller(id: string) {
	const { data } = await api.get<SellerResponse>(
		`/sellers/${encodeURIComponent(id)}`,
	);
	return sellerResponseMapper(data);
}
