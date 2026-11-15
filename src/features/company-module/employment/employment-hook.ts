import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createEmployment, updateEmployment } from "./employment-service";
import type {
	EmploymentUpdateForm,
	EmploymentUpdateRequest,
} from "./employment-type";
export function useCreateEmployment() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: createEmployment,
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["company-module"] });
		},
	});
}
export function useUpdateEmployment() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: ({
			input,
			identity,
		}: {
			input: EmploymentUpdateForm;
			identity: Pick<
				EmploymentUpdateRequest,
				"userForeignId" | "companyForeignId"
			>;
		}) => updateEmployment(input, identity),
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["company-module"] });
		},
	});
}
