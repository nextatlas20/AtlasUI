import { render, screen } from "@testing-library/react";
import { ToastStack } from "../src";

describe("ToastStack", () => {
  it("renders its children", () => {
    render(<ToastStack>Hello</ToastStack>);
    expect(screen.getByText("Hello")).toBeTruthy();
  });
});
