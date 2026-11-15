import {
	queryOptions,
	useMutation,
	useQueryClient,
} from "@tanstack/react-query";
import { companyTokenStore } from "#/stores/company-token.store";
import {
	createPartnerType,
	getPartnerType,
	listPartnerTypes,
	updatePartnerType,
} from "./partner-type-service";
import type {
	PartnerTypeUpdateForm,
	PartnerTypeUpdateRequest,
} from "./partner-type-type";
export const partnerTypesOptions = () =>
	queryOptions({
		queryKey: [
			"partner-module",
			"partner-type",
			companyTokenStore.getState().token,
		],
		queryFn: listPartnerTypes,
	});
export const partnerTypeOptions = (id: string) =>
	queryOptions({
		queryKey: [
			"partner-module",
			"partner-type",
			companyTokenStore.getState().token,
			id,
		],
		queryFn: () => getPartnerType(id),
		enabled: !!id,
	});
export function useCreatePartnerType() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: createPartnerType,
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["partner-module"] });
		},
	});
}
export function useUpdatePartnerType() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: ({
			input,
			identity,
		}: {
			input: PartnerTypeUpdateForm;
			identity: Pick<PartnerTypeUpdateRequest, "id">;
		}) => updatePartnerType(input, identity),
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["partner-module"] });
		},
	});
}
