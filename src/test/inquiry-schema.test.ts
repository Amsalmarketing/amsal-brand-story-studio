import { describe, expect, it } from "vitest";

import { inquirySchema } from "@/lib/inquiry.schema";

const valid = {
  fullName: "Sam Rivera",
  businessName: "",
  email: "sam@example.com",
  phone: "",
  websiteUrl: "",
  service: "SEO",
  budget: "",
  timeline: "",
  message: "We need help with our store.",
  contactMethod: "Email",
};

describe("inquiry rules", () => {
  it("accepts an inquiry with name, email, service and project details", () => {
    expect(inquirySchema.safeParse(valid).success).toBe(true);
  });

  it("rejects an inquiry without a valid email", () => {
    expect(inquirySchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });

  it("rejects a service that is not in the dropdown", () => {
    expect(inquirySchema.safeParse({ ...valid, service: "Skywriting" }).success).toBe(false);
  });

  it("rejects an inquiry with no project details", () => {
    expect(inquirySchema.safeParse({ ...valid, message: "   " }).success).toBe(false);
  });
});
