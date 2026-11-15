import { api } from "#/integrations/api/axios";
import {
	depositCreateMapper,
	depositResponseMapper,
	depositUpdateMapper,
} from "./deposit-mapper";
import type {
	DepositCreateForm,
	DepositListResponse,
	DepositResponse,
	DepositUpdateForm,
	DepositUpdateRequest,
} from "./deposit-type";
export async function createDeposit(input: DepositCreateForm) {
	const { data } = await api.post<DepositResponse>(
		"/deposits",
		depositCreateMapper(input),
	);
	return depositResponseMapper(data);
}
export async function updateDeposit(
	input: DepositUpdateForm,
	identity: Pick<DepositUpdateRequest, "id">,
) {
	const mapped = depositUpdateMapper(input, identity);
	const { id, ...body } = mapped;
	const { data } = await api.put<DepositResponse>(
		`/deposits/${encodeURIComponent(id)}`,
		body,
	);
	return depositResponseMapper(data);
}
export async function listDeposits() {
	const { data } = await api.get<DepositListResponse>("/deposits");
	return data.deposits.map(depositResponseMapper);
}
export async function getDeposit(id: string) {
	const { data } = await api.get<DepositResponse>(
		`/deposits/${encodeURIComponent(id)}`,
	);
	return depositResponseMapper(data);
}
