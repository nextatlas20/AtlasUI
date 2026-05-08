import { render, screen } from "@testing-library/react";
import { Modal } from "../src";

describe("Modal", () => {
  it("renders its children", () => {
    render(<Modal>Hello</Modal>);
    expect(screen.getByText("Hello")).toBeTruthy();
  });
});
