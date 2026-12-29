import { z } from "zod";

export const createUserSchema = z.object({
  name: z
    .string({ error: "Name must be text, 1-255 charecter" })
    .trim()
    .min(1, { error: "Name must be at least 1 charecter" })
    .max(255, { error: "Name charecter must not exceed 255 charecters" }),
  age: z
    .int({ error: "Age must be a whole number" })
    .min(0, { error: "Number must be 0 or more" }),
  email: z
    .email({ error: "Email is not valid" })
    .max(255, { error: "email must not exceed 255 Charecters" })
    .toLowerCase(),
});

export const updateUserSchema = createUserSchema
  .exactPartial()
  .refine((data) => Object.keys(data).length > 0, {
    error: "Send at least one field to update",
  });

export type createUserInputType = z.infer<typeof createUserSchema>;
export type updateUserInputType = z.infer<typeof updateUserSchema>;
