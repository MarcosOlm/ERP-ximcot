import type {
	CashierSession,
	CashierSessionCreateForm,
	CashierSessionCreateRequest,
	CashierSessionResponse,
	CashierSessionUpdateForm,
	CashierSessionUpdateRequest,
} from "./cashier-session-type";
export const cashierSessionCreateMapper = (
	input: CashierSessionCreateForm,
): CashierSessionCreateRequest => ({
	money: input.money,
});
export const cashierSessionUpdateMapper = (
	input: CashierSessionUpdateForm,
	identity: Pick<CashierSessionUpdateRequest, "id">,
): CashierSessionUpdateRequest => ({
	id: identity.id,
	openInstant: input.openInstant,
	closeInstant: input.closeInstant || null,
	money: input.money,
});
export const cashierSessionResponseMapper = (
	input: CashierSessionResponse,
): CashierSession => ({
	id: input.id,
	openInstant: input.openInstant,
	closeInstant: input.closeInstant,
	money: input.money,
});
