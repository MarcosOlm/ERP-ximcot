import { useMutation } from "@tanstack/react-query";
import { signIn } from "./auth-service";
import type { SignInRequestInputDto } from "./auth-type";

export function useSignIn() {
  return useMutation({
    mutationFn: (data: SignInRequestInputDto) => signIn(data),
  });
}