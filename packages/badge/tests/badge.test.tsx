import { render, screen } from "@testing-library/react";
import { Badge } from "../src";

describe("Badge", () => {
  it("renders its children", () => {
    render(<Badge>Hello</Badge>);
    expect(screen.getByText("Hello")).toBeTruthy();
  });
});
