import { api } from "#/integrations/api/axios";
import {
	selectBranchRequestMapper,
	selectBranchResponseMapper,
	signInRequestMapper,
} from "./auth-mapper";
import type {
	SelectBranchRequestInputDto,
	SelectBranchResponseInputDto,
	SelectBranchResponseOutputDto,
	SignInRequestInputDto,
} from "./auth-type";

export const signIn = async (data: SignInRequestInputDto): Promise<void> => {
	const output = signInRequestMapper(data);

	await api.post("/sign-in", output);
};

export const selectBranch = async (
	data: SelectBranchRequestInputDto,
): Promise<SelectBranchResponseOutputDto> => {
	const output = selectBranchRequestMapper(data);
	const response: SelectBranchResponseInputDto = (
		await api.post("/branch-token", output)
	).data;

	return selectBranchResponseMapper(response);
};
