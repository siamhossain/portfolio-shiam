import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, test, vi } from "vitest";
import { staticData } from "@/data/staticData";
import { ContactForm } from "./ContactForm";

const fillAndSend = async () => {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText(/your name/i), "Recruiter");
  await user.type(screen.getByLabelText(/your email/i), "recruiter@example.com");
  await user.type(screen.getByLabelText(/message/i), "We would like to talk.");
  await user.click(screen.getByRole("button", { name: /send message/i }));
};

describe("Contact form", () => {
  const savedId = staticData.contact_section.formspree_id;
  afterEach(() => {
    staticData.contact_section.formspree_id = savedId;
    vi.unstubAllGlobals();
  });

  test("sends the message to Formspree and clears the form", async () => {
    const fetchMock = vi.fn().mockResolvedValue(Response.json({ ok: true }));
    vi.stubGlobal("fetch", fetchMock);
    render(<ContactForm />);
    await fillAndSend();
    expect(fetchMock).toHaveBeenCalledWith(`https://formspree.io/f/${savedId}`, expect.objectContaining({ method: "POST" }));
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual({
      name: "Recruiter",
      email: "recruiter@example.com",
      message: "We would like to talk.",
    });
    expect(await screen.findByText(/your message was sent/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/your name/i)).toHaveValue("");
  });

  test("shows the email address when sending fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("error", { status: 500 })));
    render(<ContactForm />);
    await fillAndSend();
    expect(await screen.findByText(/sending failed/i)).toBeInTheDocument();
  });

  test("falls back to the email app when no Formspree ID is set", async () => {
    staticData.contact_section.formspree_id = "";
    render(<ContactForm />);
    await fillAndSend();
    expect(screen.getByText(/email app should open/i)).toBeInTheDocument();
  });
});
