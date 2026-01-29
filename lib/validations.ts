import { z } from "zod";

export const demoFormSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  companyName: z.string().min(2, "Company name is required"),
  caregiverCount: z.enum(["1-10", "11-50", "50+"]),
  challenges: z.string().optional(),
});

export type DemoFormData = z.infer<typeof demoFormSchema>;
