import {
	queryOptions,
	useMutation,
	useQueryClient,
} from "@tanstack/react-query";
import { companyTokenStore } from "#/stores/company-token.store";
import {
	createCashierSession,
	getCashierSession,
	getCurrentCashierSession,
	listCashierSessions,
	updateCashierSession,
} from "./cashier-session-service";
import type {
	CashierSessionUpdateForm,
	CashierSessionUpdateRequest,
} from "./cashier-session-type";
export const cashierSessionsOptions = () =>
	queryOptions({
		queryKey: [
			"cashier-module",
			"cashier-session",
			companyTokenStore.getState().token,
		],
		queryFn: listCashierSessions,
	});
export const cashierSessionOptions = (id: string) =>
	queryOptions({
		queryKey: [
			"cashier-module",
			"cashier-session",
			companyTokenStore.getState().token,
			id,
		],
		queryFn: () => getCashierSession(id),
		enabled: !!id,
	});
export const currentCashierSessionOptions = (username: string) =>
	queryOptions({
		queryKey: [
			"cashier-module",
			"cashier-session",
			companyTokenStore.getState().token,
			"current",
			username,
		],
		queryFn: getCurrentCashierSession,
	});
export function useCreateCashierSession() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: createCashierSession,
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["cashier-module"] });
		},
	});
}
export function useUpdateCashierSession() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: ({
			input,
			identity,
		}: {
			input: CashierSessionUpdateForm;
			identity: Pick<CashierSessionUpdateRequest, "id">;
		}) => updateCashierSession(input, identity),
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["cashier-module"] });
		},
	});
}
