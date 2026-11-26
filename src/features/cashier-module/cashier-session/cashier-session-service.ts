import { isAxiosError } from "axios";
import { api } from "#/integrations/api/axios";
import {
	cashierSessionCreateMapper,
	cashierSessionResponseMapper,
	cashierSessionUpdateMapper,
} from "./cashier-session-mapper";
import type {
	CashierSessionCreateForm,
	CashierSessionDetail,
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
	return data.cashierSessions.map((session) => ({
		...cashierSessionResponseMapper(session),
		user: session.user,
	}));
}
export async function getCashierSession(id: string) {
	const { data } = await api.get<CashierSessionDetail>(
		`/cashier-sessions/${encodeURIComponent(id)}`,
	);
	return data;
}

export async function getCurrentCashierSession() {
	let session: CashierSessionResponse;
	try {
		const { data } = await api.get<CashierSessionResponse>(
			"/cashier-sessions/by-user-fk",
		);
		session = data;
	} catch (error) {
		if (isAxiosError(error) && error.response?.status === 404) return null;
		throw error;
	}
	return session.closeInstant ? null : getCashierSession(session.id);
}
