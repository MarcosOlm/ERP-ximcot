import { useMutation } from "@tanstack/react-query";
import { selectBranch, signIn } from "./auth-service";
import type {
	SelectBranchRequestInputDto,
	SignInRequestInputDto,
} from "./auth-type";

export function useSignIn() {
	return useMutation({
		mutationFn: (data: SignInRequestInputDto) => signIn(data),
	});
}

export function useSelectBranch() {
	return useMutation({
		mutationFn: (data: SelectBranchRequestInputDto) => selectBranch(data),
	});
}
