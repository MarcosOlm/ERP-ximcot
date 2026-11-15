import type {
	Deposit,
	DepositCreateForm,
	DepositCreateRequest,
	DepositResponse,
	DepositUpdateForm,
	DepositUpdateRequest,
} from "./deposit-type";
export const depositCreateMapper = (
	input: DepositCreateForm,
): DepositCreateRequest => ({
	name: input.name,
});
export const depositUpdateMapper = (
	input: DepositUpdateForm,
	identity: Pick<DepositUpdateRequest, "id">,
): DepositUpdateRequest => ({
	id: identity.id,
	name: input.name,
});
export const depositResponseMapper = (input: DepositResponse): Deposit => ({
	id: input.id,
	name: input.name,
});
