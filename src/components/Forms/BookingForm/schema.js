import { z } from "zod";

export const initialBookingFormData = {
  gpName: "",
  email: "",
  telephone: "",
  format: "",
};

const telephoneSchema = z
  .string()
  .min(10, "Phone number must be at least 10 digits")
  .refine(
    (phone) => /^[+]?[(]?[\d\s\-.()]{10,15}$/.test(phone),
    "Invalid phone number"
  );

export const bookingFormSchema = z.object({
  gpName: z.string().min(1, { message: "Invalid GP Name" }),
  email: z.email(),
  telephone: telephoneSchema,
  format: z.literal(["video", "audio"], { message: "Please select a format" }),
});
