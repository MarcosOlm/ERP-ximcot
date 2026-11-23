import type {
	SelectBranchRequestInputDto,
	SelectBranchRequestOutputDto,
	SelectBranchResponseInputDto,
	SelectBranchResponseOutputDto,
	SignInRequestInputDto,
	SignInRequestOutputDto,
	UserSession,
} from "./auth-type";

export const signInRequestMapper = (
	input: SignInRequestInputDto,
): SignInRequestOutputDto => {
	return {
		username: input.username,
		password: input.password,
	};
};

export const selectBranchRequestMapper = (
	input: SelectBranchRequestInputDto,
): SelectBranchRequestOutputDto => {
	return {
		id: input.branchId,
	};
};

export const selectBranchResponseMapper = (
	input: SelectBranchResponseInputDto,
): SelectBranchResponseOutputDto => {
	return {
		token: input.token,
	};
};

export const employmentBranches = (session: UserSession) =>
	session.employments
		.filter((employment) => employment.isEnable)
		.map((employment) => employment.branch);
