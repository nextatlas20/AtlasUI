import { render, screen } from "@testing-library/react";
import { TimeSlider } from "../src";

describe("TimeSlider", () => {
  it("renders its children", () => {
    render(<TimeSlider>Hello</TimeSlider>);
    expect(screen.getByText("Hello")).toBeTruthy();
  });
});
