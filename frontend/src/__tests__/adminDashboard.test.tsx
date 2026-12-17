import "@testing-library/jest-dom";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import AdminDashboardPage from "@/app/admin/page";

global.fetch = jest.fn(() =>
  Promise.resolve({
    ok: false,
    status: 503,
    json: async () => ({}),
  } as Response)
) as jest.Mock;

describe("AdminDashboardPage (Assessment 10)", () => {
  test("renders KPI form and calculates ADR, RevPAR, and demand signal", async () => {
    render(<AdminDashboardPage />);

    expect(
      screen.getByText("Admin Operations & Revenue Analytics")
    ).toBeInTheDocument();

    const submitBtn = screen.getByRole("button", {
      name: /Calculate ADR & RevPAR/i,
    });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(screen.getByText("70%")).toBeInTheDocument();
      expect(screen.getByText("MODERATE")).toBeInTheDocument();
    });
  });
});