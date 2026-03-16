import { z } from "zod";

export const loginZodSchema = z.object({
  email: z
    .string()
    .min(1, "email is required"),

  password: z
    .string("must be string").min(1, "password is required"),
    
});



export type ILoginPayload= z.infer<typeof loginZodSchema>