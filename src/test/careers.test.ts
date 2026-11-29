import { describe, expect, it } from "vitest";
import { CAREERS_EMAIL, careerRoles, getApplicationHref, getCareerRole } from "@/lib/careers";

describe("Careers listings", () => {
  it("contains the original three openings and the new Account Executive opening", () => {
    expect(careerRoles).toHaveLength(4);
  });

  it("lists Account Executive first, Ad Operations second, Bookkeeper third, and Legal Counsel fourth", () => {
    expect(careerRoles.map((role) => role.slug)).toEqual([
      "account-executive-publisher-development-supply-partnerships",
      "ad-operations-specialist-supply-side",
      "bookkeeper",
      "legal-counsel-adtech-commercial-data-privacy",
    ]);
  });

  it("sends every application to the approved Careers email address", () => {
    expect(CAREERS_EMAIL).toBe("people@kolorowey.com");
    expect(careerRoles.every((role) => getApplicationHref(role).startsWith("mailto:people@kolorowey.com?"))).toBe(true);
  });

  it("keeps the requested role-specific email subjects", () => {
    expect(careerRoles.map((role) => role.applySubject)).toEqual([
      "Application – Account Executive – Publisher Development & Supply Partnerships",
      "Application – Ad Operations Specialist – Supply Side",
      "Application – Bookkeeper",
      "Application – Legal Counsel",
    ]);
    expect(careerRoles.map((role) => new URL(getApplicationHref(role)).searchParams.get("subject"))).toEqual([
      "Application – Account Executive – Publisher Development & Supply Partnerships",
      "Application – Ad Operations Specialist – Supply Side",
      "Application – Bookkeeper",
      "Application – Legal Counsel",
    ]);
  });

  it("requires 1–4 years of experience for the new Account Executive opening", () => {
    expect(getCareerRole("account-executive-publisher-development-supply-partnerships")?.experience).toBe("1–4 years");
  });

  it("does not invent location, working model, or engagement for the new opening", () => {
    const role = getCareerRole("account-executive-publisher-development-supply-partnerships");
    expect(role).toBeDefined();
    expect(role?.location).toBeUndefined();
    expect(role?.workingModel).toBeUndefined();
    expect(role?.engagement).toBeUndefined();
  });
});