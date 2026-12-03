import { z } from "zod";

export const gradeOptions = [
  "LKG",
  "UKG",
  ...Array.from({ length: 12 }, (_, i) => `Class ${i + 1}`),
];
export const enquiryTypes = [
  "Admission enquiry",
  "Campus visit",
  "General question",
  "Scholarship enquiry",
] as const;
export const admissionSchema = z.object({
  parentName: z.string().trim().min(2, "Please enter your full name.").max(100),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(254),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{8,22}$/, "Please enter a valid phone number.")
    .refine((value) => {
      const digits = value.replace(/\D/g, "");
      return digits.length >= 8 && digits.length <= 15;
    }, "Please enter a valid phone number."),
  grade: z
    .string()
    .refine((value) => gradeOptions.includes(value), "Please select a class."),
  enquiryType: z.enum(enquiryTypes),
  message: z
    .string()
    .trim()
    .max(2000, "Please keep your message under 2,000 characters."),
  consent: z.literal(true, {
    error: "Please agree to be contacted about this enquiry.",
  }),
  website: z.string().max(200).optional().default(""),
});
export type AdmissionInput = z.infer<typeof admissionSchema>;
