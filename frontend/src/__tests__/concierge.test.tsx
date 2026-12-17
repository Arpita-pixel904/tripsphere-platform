import "@testing-library/jest-dom";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import ConciergePage from "@/app/concierge/page";

global.fetch = jest.fn(() =>
  Promise.resolve({
    ok: false,
    status: 503,
    json: async () => ({}),
  } as Response)
) as jest.Mock;

describe("ConciergePage (Assessment 11)", () => {
  test("validates short prompts and displays AI stay suggestions", async () => {
    render(<ConciergePage />);

    const submitBtn = screen.getByRole("button", {
      name: /Get Recommendations/i,
    });
    fireEvent.click(submitBtn);
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Please describe your ideal stay in at least 3 characters."
    );

    const input = screen.getByLabelText(/What kind of stay are you looking for/i);
    fireEvent.change(input, {
      target: { value: "Heritage haveli in Jaipur" },
    });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(screen.getByText("Rajwada Heritage Haveli")).toBeInTheDocument();
    });
  });
});