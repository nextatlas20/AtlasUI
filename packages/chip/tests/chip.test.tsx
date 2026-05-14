import { render, screen } from "@testing-library/react";
import { Chip } from "../src";

describe("Chip", () => {
  it("renders its children", () => {
    render(<Chip>Hello</Chip>);
    expect(screen.getByText("Hello")).toBeTruthy();
  });
});
