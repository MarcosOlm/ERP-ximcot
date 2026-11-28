import {
	queryOptions,
	useMutation,
	useQueryClient,
} from "@tanstack/react-query";
import { companyTokenStore } from "#/stores/company-token.store";
import { getSession, logout, selectBranch, signIn } from "./auth-service";
import type {
	SelectBranchRequestInputDto,
	SignInRequestInputDto,
} from "./auth-type";

export const sessionOptions = () =>
	queryOptions({
		queryKey: ["auth", "me"],
		queryFn: getSession,
		retry: false,
	});

export function useSignIn() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: (data: SignInRequestInputDto) => signIn(data),
		onSuccess: () => {
			client.clear();
			companyTokenStore.setState({ token: undefined });
		},
	});
}

export function useSelectBranch() {
	return useMutation({
		mutationFn: (data: SelectBranchRequestInputDto) => selectBranch(data),
	});
}

export function useLogout() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: logout,
		onSuccess: async () => {
			await client.cancelQueries();
			companyTokenStore.setState({ token: undefined });
			client.clear();
			window.location.replace("/login");
		},
	});
}
