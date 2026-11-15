import { api } from "#/integrations/api/axios";
import {
	employmentCreateMapper,
	employmentResponseMapper,
	employmentUpdateMapper,
} from "./employment-mapper";
import type {
	EmploymentCreateForm,
	EmploymentResponse,
	EmploymentUpdateForm,
	EmploymentUpdateRequest,
} from "./employment-type";
export async function createEmployment(input: EmploymentCreateForm) {
	const { data } = await api.post<EmploymentResponse>(
		"/employments",
		employmentCreateMapper(input),
	);
	return employmentResponseMapper(data);
}
export async function updateEmployment(
	input: EmploymentUpdateForm,
	identity: Pick<EmploymentUpdateRequest, "userForeignId" | "companyForeignId">,
) {
	const mapped = employmentUpdateMapper(input, identity);
	const { userForeignId, companyForeignId, ...body } = mapped;
	const { data } = await api.put<EmploymentResponse>(
		`/employments/${encodeURIComponent(userForeignId)}/${encodeURIComponent(companyForeignId)}`,
		body,
	);
	return employmentResponseMapper(data);
}
