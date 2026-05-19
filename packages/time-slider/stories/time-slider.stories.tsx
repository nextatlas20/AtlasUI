import type { Meta, StoryObj } from "@storybook/react";
import { TimeSlider } from "../src";

const meta: Meta<typeof TimeSlider> = {
  title: "Components/TimeSlider",
  component: TimeSlider,
};

export default meta;

type Story = StoryObj<typeof TimeSlider>;

export const Default: Story = {
  args: { children: "TimeSlider" },
};
