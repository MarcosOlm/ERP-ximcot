import {
	queryOptions,
	useMutation,
	useQueryClient,
} from "@tanstack/react-query";
import { companyTokenStore } from "#/stores/company-token.store";
import {
	createPartner,
	getPartner,
	listPartners,
	updatePartner,
} from "./partner-service";
import type { PartnerUpdateForm, PartnerUpdateRequest } from "./partner-type";
export const partnersOptions = () =>
	queryOptions({
		queryKey: ["partner-module", "partner", companyTokenStore.getState().token],
		queryFn: listPartners,
	});
export const partnerOptions = (id: string) =>
	queryOptions({
		queryKey: [
			"partner-module",
			"partner",
			companyTokenStore.getState().token,
			id,
		],
		queryFn: () => getPartner(id),
		enabled: !!id,
	});
export function useCreatePartner() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: createPartner,
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["partner-module"] });
		},
	});
}
export function useUpdatePartner() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: ({
			input,
			identity,
		}: {
			input: PartnerUpdateForm;
			identity: Pick<PartnerUpdateRequest, "id">;
		}) => updatePartner(input, identity),
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["partner-module"] });
		},
	});
}
