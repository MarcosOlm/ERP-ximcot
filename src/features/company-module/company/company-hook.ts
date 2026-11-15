import {
	queryOptions,
	useMutation,
	useQueryClient,
} from "@tanstack/react-query";
import { companyTokenStore } from "#/stores/company-token.store";
import {
	createCompany,
	getCompany,
	listCompanys,
	updateCompany,
} from "./company-service";
import type { CompanyUpdateForm, CompanyUpdateRequest } from "./company-type";
export const companysOptions = () =>
	queryOptions({
		queryKey: ["company-module", "company", companyTokenStore.getState().token],
		queryFn: listCompanys,
	});
export const companyOptions = (id: string) =>
	queryOptions({
		queryKey: [
			"company-module",
			"company",
			companyTokenStore.getState().token,
			id,
		],
		queryFn: () => getCompany(id),
		enabled: !!id,
	});
export function useCreateCompany() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: createCompany,
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["company-module"] });
		},
	});
}
export function useUpdateCompany() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: ({
			input,
			identity,
		}: {
			input: CompanyUpdateForm;
			identity: Pick<CompanyUpdateRequest, "id">;
		}) => updateCompany(input, identity),
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["company-module"] });
		},
	});
}
