import { z } from "zod";

export const bookingFormSchema = z.object({
  gpName: z.string(),
  email: z.email(),
  telephone: z.telephone(),
  format: z.literal(["video", "audio"]),
});
