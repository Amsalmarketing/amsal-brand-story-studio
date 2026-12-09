import { z } from "zod";

import { serviceOptions } from "./site-data-options";

/** Rules for a contact inquiry: name, email, service and project details are required. */
export const inquirySchema = z.object({
  fullName: z.string().trim().min(1, "Please enter your full name").max(120),
  businessName: z.string().trim().max(160),
  email: z.string().trim().email("Please enter a valid email address").max(255),
  phone: z.string().trim().max(40),
  websiteUrl: z.string().trim().max(255),
  service: z.enum(serviceOptions, { message: "Please choose a service" }),
  budget: z.string().trim().max(80),
  timeline: z.string().trim().max(80),
  message: z.string().trim().min(1, "Please tell us about your project").max(4000),
  contactMethod: z.string().trim().max(40),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

export const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address").max(255),
});
