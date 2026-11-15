import { api } from "#/integrations/api/axios";
import { signInRequestMapper } from "./auth-mapper";
import type { SignInRequestInputDto } from "./auth-type";

export const signIn = async (data: SignInRequestInputDto): Promise<void> => {
  const output = signInRequestMapper(data);

  await api.post("/sign-in", output);
}