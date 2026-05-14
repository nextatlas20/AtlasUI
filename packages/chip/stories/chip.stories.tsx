import type { Meta, StoryObj } from "@storybook/react";
import { Chip } from "../src";

const meta: Meta<typeof Chip> = {
  title: "Components/Chip",
  component: Chip,
};

export default meta;

type Story = StoryObj<typeof Chip>;

export const Default: Story = {
  args: { children: "Chip" },
};
