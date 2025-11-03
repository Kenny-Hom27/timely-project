import { describe, it, expect, vi, beforeEach, type Mock } from "vitest";
import {
  render,
  screen,
  fireEvent,
  within,
  waitFor,
} from "@testing-library/react";
import * as utils from "../../utils/utils";
import { Students } from "./Students";
import { mockSummary } from "../../constants/mockData";
import { NO_STUDENTS } from "../../constants/constants";
import * as api from "../../api/getSchoolData";

vi.mock("../../api/getSchoolData", () => ({
  getSchoolData: vi.fn(),
}));

vi.mock("../../utils/utils", async () => {
  const actual = await vi.importActual<typeof import("../../utils/utils")>(
    "../../utils/utils"
  );
  return {
    ...actual,
    summarizeUnderRequested: vi.fn(),
  };
});

const renderStudents = async () => {
  render(<Students />);
  await waitFor(() => expect(screen.queryByText("Student Name")).toBeVisible());
};

beforeEach(() => {
  vi.clearAllMocks();
  (api.getSchoolData as Mock).mockResolvedValue([{ id: 1 }]);
  (utils.summarizeUnderRequested as Mock).mockReturnValue(mockSummary);
});

describe("Students", () => {
  it("renders headers and all computed rows", async () => {
    await renderStudents();

    expect(screen.getByText("Student Name")).toBeVisible();
    expect(screen.getByText("Requested periods")).toBeVisible();
    expect(screen.getByText("Courses")).toBeVisible();
    expect(screen.getByText("Status")).toBeVisible();
    expect(screen.getByText("Flags")).toBeVisible();

    const body = screen.getAllByRole("rowgroup")[1];
    const renderedRows = within(body).getAllByRole("row");
    expect(renderedRows.length).toBe(3);

    expect(screen.getByText("FirstName1 LastName1")).toBeVisible();
    expect(screen.getByText("2")).toBeVisible();
    expect(screen.getByText("Course 1, Course 2")).toBeVisible();
  });

  it("filter shows UNDER requested", async () => {
    await renderStudents();

    const select = screen.getByLabelText("Show request level:");
    fireEvent.change(select, { target: { value: "underRequested" } });

    const body = screen.getAllByRole("rowgroup")[1];
    const rows = within(body).getAllByRole("row");
    expect(rows.length).toBe(1);
    expect(screen.getByText("FirstName1 LastName1")).toBeVisible();
    expect(
      screen.getByText("33% of students are under requested")
    ).toBeVisible();
  });

  it("filter shows OVER requested", async () => {
    await renderStudents();

    const select = screen.getByLabelText("Show request level:");
    fireEvent.change(select, { target: { value: "overRequested" } });

    const body = screen.getAllByRole("rowgroup")[1];
    const rows = within(body).getAllByRole("row");
    expect(rows.length).toBe(1);

    expect(screen.getByText("FirstName2 LastName2")).toBeVisible();
    expect(screen.getByText("Over requested")).toBeVisible();
    expect(
      screen.getByText("33% of students are over requested")
    ).toBeVisible();
  });

  it("filter shows CORRECTLY requested", async () => {
    await renderStudents();

    const select = screen.getByLabelText("Show request level:");
    fireEvent.change(select, { target: { value: "correctlyRequested" } });

    const body = screen.getAllByRole("rowgroup")[1];
    const rows = within(body).getAllByRole("row");
    expect(rows.length).toBe(1);

    expect(screen.getByText("FirstName3 LastName3")).toBeVisible();
    expect(screen.getByText("Filled")).toBeVisible();
  });

  it("renders empty state when given no students", async () => {
    (utils.summarizeUnderRequested as Mock).mockReturnValueOnce({
      ...mockSummary,
      computed: [],
      underRequested: [],
      overRequested: [],
      correctlyRequested: [],
    });

    await renderStudents();
    expect(screen.getByText(NO_STUDENTS)).toBeVisible();
  });
});
