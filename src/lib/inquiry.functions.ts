import { createServerFn } from "@tanstack/react-start";

import { inquirySchema, newsletterSchema } from "./inquiry.schema";
import { createPublicClient } from "./supabase-public.server";

export const submitInquiry = createServerFn({ method: "POST" })
  .inputValidator((d) => inquirySchema.parse(d))
  .handler(async ({ data }) => {
    const { error } = await createPublicClient().from("contact_submissions").insert({
      full_name: data.fullName,
      business_name: data.businessName,
      email: data.email,
      phone: data.phone,
      website_url: data.websiteUrl,
      service: data.service,
      budget: data.budget,
      timeline: data.timeline,
      message: data.message,
      contact_method: data.contactMethod,
    });
    if (error) {
      console.error("contact_submissions insert failed", error);
      return { ok: false as const };
    }
    return { ok: true as const };
  });

export const subscribeNewsletter = createServerFn({ method: "POST" })
  .inputValidator((d) => newsletterSchema.parse(d))
  .handler(async ({ data }) => {
    const { error } = await createPublicClient()
      .from("newsletter_subscribers")
      .insert({ email: data.email.toLowerCase() });
    // 23505 = already subscribed, which is fine.
    if (error && error.code !== "23505") {
      console.error("newsletter_subscribers insert failed", error);
      return { ok: false as const };
    }
    return { ok: true as const };
  });
