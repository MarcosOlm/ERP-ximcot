import type { SignInRequestInputDto, SignInRequestOutputDto } from "./auth-type";

export const signInRequestMapper = (
  input: SignInRequestInputDto,
): SignInRequestOutputDto => {
  return {
    username: input.username,
    password: input.password,
  };
};
