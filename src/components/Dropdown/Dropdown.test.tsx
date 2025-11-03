import { vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import Dropdown from "./Dropdown";

describe("Dropdown tests", () => {
  it("renders the label and select element", () => {
    render(<Dropdown handleChange={() => {}} label="Test label" />);
    expect(screen.getByLabelText("Test label")).toBeVisible();
    expect(screen.getByRole("combobox")).toBeVisible();
  });

  it("renders all expected options", () => {
    render(<Dropdown handleChange={() => {}} label="Test label" />);
    const options = screen.getAllByRole("option").map((o) => o.textContent);
    expect(options).toEqual([
      "Default",
      "Under Requested",
      "Over Requested",
      "Correctly Requested",
    ]);
  });

  it("calls handleChange with the selected value", () => {
    const mockHandleChange = vi.fn();
    render(<Dropdown handleChange={mockHandleChange} label="Test label" />);
    const select = screen.getByRole("combobox");

    fireEvent.change(select, { target: { value: "underRequested" } });

    expect(mockHandleChange).toHaveBeenCalledTimes(1);
    expect(mockHandleChange).toHaveBeenCalledWith("underRequested");
    expect(select).toHaveValue("underRequested");
  });
});
