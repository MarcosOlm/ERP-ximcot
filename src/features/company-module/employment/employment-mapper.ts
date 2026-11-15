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
	companyForeignId: input.companyForeignId,
});
export const employmentUpdateMapper = (
	input: EmploymentUpdateForm,
	identity: Pick<EmploymentUpdateRequest, "userForeignId" | "companyForeignId">,
): EmploymentUpdateRequest => ({
	userForeignId: identity.userForeignId,
	companyForeignId: identity.companyForeignId,
	isEnable: input.isEnable,
});
export const employmentResponseMapper = (
	input: EmploymentResponse,
): Employment => ({
	companyForeignId: input.companyForeignId,
	isEnable: input.isEnable,
	id: input.companyForeignId,
});
