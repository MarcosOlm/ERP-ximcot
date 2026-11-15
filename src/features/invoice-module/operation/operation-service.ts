import { api } from "#/integrations/api/axios";
import {
	operationCreateMapper,
	operationResponseMapper,
	operationUpdateMapper,
} from "./operation-mapper";
import type {
	OperationCreateForm,
	OperationListResponse,
	OperationResponse,
	OperationUpdateForm,
	OperationUpdateRequest,
} from "./operation-type";
export async function createOperation(input: OperationCreateForm) {
	const { data } = await api.post<OperationResponse>(
		"/operations",
		operationCreateMapper(input),
	);
	return operationResponseMapper(data);
}
export async function updateOperation(
	input: OperationUpdateForm,
	identity: Pick<OperationUpdateRequest, "id">,
) {
	const mapped = operationUpdateMapper(input, identity);
	const { id, ...body } = mapped;
	const { data } = await api.put<OperationResponse>(
		`/operations/${encodeURIComponent(id)}`,
		body,
	);
	return operationResponseMapper(data);
}
export async function listOperations() {
	const { data } = await api.get<OperationListResponse>("/operations");
	return data.operations.map(operationResponseMapper);
}
export async function getOperation(id: string) {
	const { data } = await api.get<OperationResponse>(
		`/operations/${encodeURIComponent(id)}`,
	);
	return operationResponseMapper(data);
}
