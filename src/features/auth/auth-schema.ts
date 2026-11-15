import { z } from "zod";

export const signInRequestSchema = z.object({
  username: z.string(),
  password: z.string(),
});
