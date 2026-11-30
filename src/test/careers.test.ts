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

  it("lists the supplied working model and engagement for the Account Executive opening", () => {
    const role = getCareerRole("account-executive-publisher-development-supply-partnerships");
    expect(role).toBeDefined();
    expect(role?.workingModel).toBe("Remote");
    expect(role?.engagement).toBe("Full time");
  });

  it("uses the supplied Ad Operations Specialist job details", () => {
    const role = getCareerRole("ad-operations-specialist-supply-side");
    expect(role).toBeDefined();
    expect(role?.responsibilities).toHaveLength(6);
    expect(role?.requirements).toHaveLength(7);
    expect(role?.responsibilities).toContain(
      "Manage publisher inventory from onboarding and trafficking through performance monitoring.",
    );
    expect(role?.requirements).toContain(
      "Strong knowledge of OpenRTB, header bidding, SSPs, DSPs, PMP deals, auction mechanics, and supply path optimization.",
    );
    expect(role?.requirementNote).toBe(
      "Include relevant AdOps experience and the platforms or integrations you’ve worked with.",
    );
  });

  it("uses the supplied Bookkeeper job details", () => {
    const role = getCareerRole("bookkeeper");
    expect(role).toBeDefined();
    expect(role?.responsibilities).toHaveLength(6);
    expect(role?.requirements).toHaveLength(6);
    expect(role?.summary).toContain(
      "Kolorowey is looking for a detail-oriented Bookkeeper to manage day-to-day accounting for its India operations and international client transactions.",
    );
    expect(role?.responsibilities).toContain(
      "Support GST, TDS, RBI, FEMA, withholding, and statutory reporting requirements.",
    );
    expect(role?.requirements).toContain("Strong Excel skills, including pivot tables and lookups.");
    expect(role?.additionalSections?.[0]?.title).toBe("Compensation");
    expect(role?.additionalSections?.[0]?.paragraphs?.[0]).toBe(
      "Competitive salary and benefits aligned with experience; details will be discussed during interviews.",
    );
  });

  it("uses the supplied Legal Counsel job details", () => {
    const role = getCareerRole("legal-counsel-adtech-commercial-data-privacy");
    expect(role).toBeDefined();
    expect(role?.responsibilities).toHaveLength(7);
    expect(role?.requirements).toHaveLength(5);
    expect(role?.summary).toContain(
      "Kolorowey is seeking a commercially minded Legal Counsel to advise its leadership, product, sales, and AdOps teams.",
    );
    expect(role?.responsibilities).toContain(
      "Guide privacy and data practices under applicable frameworks, including India’s DPDP Act, GDPR, and CCPA.",
    );
    expect(role?.requirements).toContain(
      "Experience supporting a startup or high-growth company is strongly preferred.",
    );
    expect(role?.experience).toBeUndefined();
  });

  it("lists India, New Delhi as the location for every opening", () => {
    expect(careerRoles.map((role) => role.location)).toEqual([
      "India, New Delhi",
      "India, New Delhi",
      "India, New Delhi",
      "India, New Delhi",
    ]);
  });
});