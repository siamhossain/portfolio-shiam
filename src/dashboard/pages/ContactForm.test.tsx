import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test } from "vitest";
import { ContactForm } from "./ContactForm";

describe("Contact form", () => {
  test("falls back to the email app when no Formspree ID is set", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    await user.type(screen.getByLabelText(/your name/i), "Recruiter");
    await user.type(screen.getByLabelText(/your email/i), "recruiter@example.com");
    await user.type(screen.getByLabelText(/message/i), "We would like to talk.");
    await user.click(screen.getByRole("button", { name: /send message/i }));
    expect(screen.getByText(/email app should open/i)).toBeInTheDocument();
  });
});
