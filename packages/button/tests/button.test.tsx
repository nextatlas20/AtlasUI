import { render, screen } from "@testing-library/react";
import { Button } from "../src";

describe("Button", () => {
  it("renders its children", () => {
    render(<Button>Hello</Button>);
    expect(screen.getByText("Hello")).toBeTruthy();
  });
});
