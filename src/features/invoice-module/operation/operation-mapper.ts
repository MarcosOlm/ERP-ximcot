import type {
	Operation,
	OperationCreateForm,
	OperationCreateRequest,
	OperationResponse,
	OperationUpdateForm,
	OperationUpdateRequest,
} from "./operation-type";
export const operationCreateMapper = (
	input: OperationCreateForm,
): OperationCreateRequest => ({
	name: input.name,
	isInput: input.isInput,
});
export const operationUpdateMapper = (
	input: OperationUpdateForm,
	identity: Pick<OperationUpdateRequest, "id">,
): OperationUpdateRequest => ({
	id: identity.id,
	name: input.name,
	isInput: input.isInput,
});
export const operationResponseMapper = (
	input: OperationResponse,
): Operation => ({
	id: input.id,
	name: input.name,
	isInput: input.isInput,
});
