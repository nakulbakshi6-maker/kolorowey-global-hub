import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Contact from "@/pages/Contact";

const renderContact = () =>
  render(
    <MemoryRouter>
      <Contact />
    </MemoryRouter>,
  );

describe("Contact page Monthly Ad Impressions field", () => {
  it("shows the field for Publisher", () => {
    renderContact();
    fireEvent.click(screen.getByText("Publisher"));
    expect(screen.getByText("Monthly Ad Impressions")).toBeInTheDocument();
  });

  it("hides the field for Agency", () => {
    renderContact();
    fireEvent.click(screen.getByText("Agency"));
    expect(screen.queryByText("Monthly Ad Impressions")).not.toBeInTheDocument();
  });

  it("hides the field for Advertiser", () => {
    renderContact();
    fireEvent.click(screen.getByText("Advertiser"));
    expect(screen.queryByText("Monthly Ad Impressions")).not.toBeInTheDocument();
  });

  it("hides the field for Other", () => {
    renderContact();
    fireEvent.click(screen.getByText("Other"));
    expect(screen.queryByText("Monthly Ad Impressions")).not.toBeInTheDocument();
  });
});
