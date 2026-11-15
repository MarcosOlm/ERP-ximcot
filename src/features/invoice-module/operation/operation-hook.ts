import {
	queryOptions,
	useMutation,
	useQueryClient,
} from "@tanstack/react-query";
import { companyTokenStore } from "#/stores/company-token.store";
import {
	createOperation,
	getOperation,
	listOperations,
	updateOperation,
} from "./operation-service";
import type {
	OperationUpdateForm,
	OperationUpdateRequest,
} from "./operation-type";
export const operationsOptions = () =>
	queryOptions({
		queryKey: [
			"invoice-module",
			"operation",
			companyTokenStore.getState().token,
		],
		queryFn: listOperations,
	});
export const operationOptions = (id: string) =>
	queryOptions({
		queryKey: [
			"invoice-module",
			"operation",
			companyTokenStore.getState().token,
			id,
		],
		queryFn: () => getOperation(id),
		enabled: !!id,
	});
export function useCreateOperation() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: createOperation,
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["invoice-module"] });
		},
	});
}
export function useUpdateOperation() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: ({
			input,
			identity,
		}: {
			input: OperationUpdateForm;
			identity: Pick<OperationUpdateRequest, "id">;
		}) => updateOperation(input, identity),
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["invoice-module"] });
		},
	});
}
