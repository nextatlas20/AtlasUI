import { render, screen } from "@testing-library/react";
import { DataGrid } from "../src";

describe("DataGrid", () => {
  it("renders its children", () => {
    render(<DataGrid>Hello</DataGrid>);
    expect(screen.getByText("Hello")).toBeTruthy();
  });
});
