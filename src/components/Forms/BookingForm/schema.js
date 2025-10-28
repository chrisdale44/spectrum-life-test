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
    "Please enter a valid phone number"
  );

export const bookingFormSchema = z.object({
  gpName: z.string(),
  email: z.email(),
  telephone: telephoneSchema,
  format: z.literal(["video", "audio"]),
});
