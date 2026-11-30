import { z } from "zod";
export { referralServices } from "../../supabase/functions/_shared/referralServices";
import { referralServices } from "../../supabase/functions/_shared/referralServices";

export const customerReferralSchema = z.object({
  referrer_name: z.string().trim().min(1, "Enter your name.").max(100),
  referrer_email: z.string().trim().email("Enter a valid email address.").max(255),
  referrer_phone: z.string().trim().max(30).regex(/^[+\d\s().-]+$/, "Enter a valid contact number.").refine(value => {
    const digits = value.replace(/\D/g, "").length;
    return digits >= 10 && digits <= 15;
  }, "Enter a valid contact number."),
  project_service: z.enum(referralServices, { errorMap: () => ({ message: "Choose a service." }) }),
  project_details: z.string().trim().min(1, "Enter the project details.").max(5000),
  website: z.string().max(0).optional(),
}).strict();

export type CustomerReferralInput = z.infer<typeof customerReferralSchema>;