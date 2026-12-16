import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import HomePage from "@/app/page";
import PropertyManagerPortal from "@/app/manager/page";

describe("TripSphere Travel Frontend (Assessment 01)", () => {
  test("renders properties and filters by destination query", () => {
    render(<HomePage />);
    expect(screen.getByText("Azure Bay Beachfront Resort")).toBeInTheDocument();
    expect(screen.getByText("Rajwada Heritage Haveli")).toBeInTheDocument();

    const searchInput = screen.getByLabelText(/Destination or Property/i);
    fireEvent.change(searchInput, { target: { value: "Jaipur" } });

    expect(screen.getByText("Rajwada Heritage Haveli")).toBeInTheDocument();
    expect(screen.queryByText("Azure Bay Beachfront Resort")).not.toBeInTheDocument();
  });

  test("validates invalid date ranges when check-out is before check-in", () => {
    render(<HomePage />);
    const checkInInput = screen.getByLabelText(/Check-in/i);
    const checkOutInput = screen.getByLabelText(/Check-out/i);

    fireEvent.change(checkInInput, { target: { value: "2026-12-25" } });
    fireEvent.change(checkOutInput, { target: { value: "2026-12-22" } });

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Check-out date must be after check-in date."
    );
  });

  test("allows property manager to update room inventory allotment", () => {
    render(<PropertyManagerPortal />);
    expect(screen.getByText("6 rooms")).toBeInTheDocument();

    const incrementButtons = screen.getAllByText("+1");
    fireEvent.click(incrementButtons[0]);

    expect(screen.getByText("7 rooms")).toBeInTheDocument();
  });
});