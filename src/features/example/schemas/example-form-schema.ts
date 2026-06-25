import * as z from "zod";

export const exampleFormSchema = z.object({
  name: z.string().min(1, { message: "Name is required" }),
  email: z.string().email({ message: "Invalid email address" }),
});

export type ExampleFormSchema = z.infer<typeof exampleFormSchema>;
