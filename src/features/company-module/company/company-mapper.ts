import type {
	Company,
	CompanyCreateForm,
	CompanyCreateRequest,
	CompanyResponse,
	CompanyUpdateForm,
	CompanyUpdateRequest,
} from "./company-type";
export const companyCreateMapper = (
	input: CompanyCreateForm,
): CompanyCreateRequest => ({
	name: input.name,
	root: input.root,
});
export const companyUpdateMapper = (
	input: CompanyUpdateForm,
	identity: Pick<CompanyUpdateRequest, "id">,
): CompanyUpdateRequest => ({
	id: identity.id,
	name: input.name,
	root: input.root,
});
export const companyResponseMapper = (input: CompanyResponse): Company => ({
	id: input.id,
	name: input.name,
	root: input.root,
});
