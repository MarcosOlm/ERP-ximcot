import type {
	Branch,
	BranchCreateForm,
	BranchCreateRequest,
	BranchResponse,
	BranchUpdateForm,
	BranchUpdateRequest,
} from "./branch-type";
export const branchCreateMapper = (
	input: BranchCreateForm,
): BranchCreateRequest => ({
	name: input.name,
	branchOrder: input.branchOrder,
	document: input.document,
	companyForeignId: input.companyForeignId,
});
export const branchUpdateMapper = (
	input: BranchUpdateForm,
	identity: Pick<BranchUpdateRequest, "id">,
): BranchUpdateRequest => ({
	id: identity.id,
	name: input.name,
	branchOrder: input.branchOrder,
	document: input.document,
	companyForeignId: input.companyForeignId,
});
export const branchResponseMapper = (input: BranchResponse): Branch => ({
	id: input.id,
	name: input.name,
	branchOrder: input.branchOrder,
	document: input.document,
	companyForeignId: input.companyForeignId,
});
