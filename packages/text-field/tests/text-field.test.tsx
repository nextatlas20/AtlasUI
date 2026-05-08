import { render, screen } from "@testing-library/react";
import { TextField } from "../src";

describe("TextField", () => {
  it("renders its children", () => {
    render(<TextField>Hello</TextField>);
    expect(screen.getByText("Hello")).toBeTruthy();
  });
});
