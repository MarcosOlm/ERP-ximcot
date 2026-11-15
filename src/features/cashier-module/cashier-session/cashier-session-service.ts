import { api } from "#/integrations/api/axios";
import {
	cashierSessionCreateMapper,
	cashierSessionResponseMapper,
	cashierSessionUpdateMapper,
} from "./cashier-session-mapper";
import type {
	CashierSessionCreateForm,
	CashierSessionListResponse,
	CashierSessionResponse,
	CashierSessionUpdateForm,
	CashierSessionUpdateRequest,
} from "./cashier-session-type";
export async function createCashierSession(input: CashierSessionCreateForm) {
	const { data } = await api.post<CashierSessionResponse>(
		"/cashier-sessions",
		cashierSessionCreateMapper(input),
	);
	return cashierSessionResponseMapper(data);
}
export async function updateCashierSession(
	input: CashierSessionUpdateForm,
	identity: Pick<CashierSessionUpdateRequest, "id">,
) {
	const mapped = cashierSessionUpdateMapper(input, identity);
	const { id, ...body } = mapped;
	const { data } = await api.put<CashierSessionResponse>(
		`/cashier-sessions/${encodeURIComponent(id)}`,
		body,
	);
	return cashierSessionResponseMapper(data);
}
export async function listCashierSessions() {
	const { data } =
		await api.get<CashierSessionListResponse>("/cashier-sessions");
	return data.cashierSessions.map(cashierSessionResponseMapper);
}
export async function getCashierSession(id: string) {
	const { data } = await api.get<CashierSessionResponse>(
		`/cashier-sessions/${encodeURIComponent(id)}`,
	);
	return cashierSessionResponseMapper(data);
}
