import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createPartnerItem, updatePartnerItem } from "./partner-item-service";
import type {
	PartnerItemUpdateForm,
	PartnerItemUpdateRequest,
} from "./partner-item-type";
export function useCreatePartnerItem() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: createPartnerItem,
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["partner-module"] });
		},
	});
}
export function useUpdatePartnerItem() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: ({
			input,
			identity,
		}: {
			input: PartnerItemUpdateForm;
			identity: Pick<PartnerItemUpdateRequest, "id">;
		}) => updatePartnerItem(input, identity),
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["partner-module"] });
		},
	});
}
