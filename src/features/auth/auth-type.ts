import type z from "zod";
import type { signInRequestSchema } from "./auth-schema";

export type SignInRequestInputDto = z.infer<typeof signInRequestSchema>;

export type SignInRequestOutputDto = {
  username: string;
  password: string;
}