import { render, screen } from "@testing-library/react";
import { DatePicker } from "../src";

describe("DatePicker", () => {
  it("renders its children", () => {
    render(<DatePicker>Hello</DatePicker>);
    expect(screen.getByText("Hello")).toBeTruthy();
  });
});
