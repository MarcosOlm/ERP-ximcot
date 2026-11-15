import { api } from "#/integrations/api/axios";
import {
	companyCreateMapper,
	companyResponseMapper,
	companyUpdateMapper,
} from "./company-mapper";
import type {
	CompanyCreateForm,
	CompanyListResponse,
	CompanyResponse,
	CompanyUpdateForm,
	CompanyUpdateRequest,
} from "./company-type";
export async function createCompany(input: CompanyCreateForm) {
	const { data } = await api.post<CompanyResponse>(
		"/companies",
		companyCreateMapper(input),
	);
	return companyResponseMapper(data);
}
export async function updateCompany(
	input: CompanyUpdateForm,
	identity: Pick<CompanyUpdateRequest, "id">,
) {
	const mapped = companyUpdateMapper(input, identity);
	const { id, ...body } = mapped;
	const { data } = await api.put<CompanyResponse>(
		`/companies/${encodeURIComponent(id)}`,
		body,
	);
	return companyResponseMapper(data);
}
export async function listCompanys() {
	const { data } = await api.get<CompanyListResponse>("/companies");
	return data.companies.map(companyResponseMapper);
}
export async function getCompany(id: string) {
	const { data } = await api.get<CompanyResponse>(
		`/companies/${encodeURIComponent(id)}`,
	);
	return companyResponseMapper(data);
}
