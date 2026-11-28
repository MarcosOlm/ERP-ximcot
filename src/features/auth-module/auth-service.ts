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
	UserSession,
} from "./auth-type";

export async function getSession(): Promise<UserSession> {
	return (await api.get<UserSession>("/me")).data;
}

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

export async function logout() {
	await api.post("/logout");
}
