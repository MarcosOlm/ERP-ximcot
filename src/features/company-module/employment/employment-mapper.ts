import type {
	Employment,
	EmploymentCreateForm,
	EmploymentCreateRequest,
	EmploymentResponse,
	EmploymentUpdateForm,
	EmploymentUpdateRequest,
} from "./employment-type";
export const employmentCreateMapper = (
	input: EmploymentCreateForm,
): EmploymentCreateRequest => ({
	userForeignId: input.userForeignId,
	branchForeignId: input.branchForeignId,
});
export const employmentUpdateMapper = (
	input: EmploymentUpdateForm,
	identity: Pick<EmploymentUpdateRequest, "userForeignId" | "branchForeignId">,
): EmploymentUpdateRequest => ({
	userForeignId: identity.userForeignId,
	branchForeignId: identity.branchForeignId,
	isEnable: input.isEnable,
});
export const employmentResponseMapper = (
	input: EmploymentResponse,
): Employment => ({
	branch: input.branch,
	isEnable: input.isEnable,
	id: input.branch.id,
});
