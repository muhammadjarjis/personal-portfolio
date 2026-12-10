import { describe, expect, it } from "vitest";
import { getContactEmail, getSiteUrl } from "@/lib/site";

describe("getSiteUrl", () => {
  it("uses NEXT_PUBLIC_SITE_URL first", () => {
    expect(getSiteUrl({ NEXT_PUBLIC_SITE_URL: "https://example.dev" }).href).toBe("https://example.dev/");
  });

  it("falls back to the Vercel production URL", () => {
    expect(getSiteUrl({ VERCEL_PROJECT_PRODUCTION_URL: "pf.vercel.app" }).href).toBe("https://pf.vercel.app/");
  });

  it("falls back to localhost", () => {
    expect(getSiteUrl({}).href).toBe("http://localhost:3000/");
  });
});

describe("getContactEmail", () => {
  it("is undefined when unset", () => {
    expect(getContactEmail({})).toBeUndefined();
  });

  it("is undefined when blank", () => {
    expect(getContactEmail({ NEXT_PUBLIC_CONTACT_EMAIL: "  " })).toBeUndefined();
  });

  it("trims the value", () => {
    expect(getContactEmail({ NEXT_PUBLIC_CONTACT_EMAIL: " a@b.co " })).toBe("a@b.co");
  });
});
