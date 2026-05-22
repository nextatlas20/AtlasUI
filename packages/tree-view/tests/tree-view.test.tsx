import { render, screen } from "@testing-library/react";
import { TreeView } from "../src";

describe("TreeView", () => {
  it("renders its children", () => {
    render(<TreeView>Hello</TreeView>);
    expect(screen.getByText("Hello")).toBeTruthy();
  });
});
