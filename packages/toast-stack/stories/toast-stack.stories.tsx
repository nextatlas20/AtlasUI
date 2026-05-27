import type { Meta, StoryObj } from "@storybook/react";
import { ToastStack } from "../src";

const meta: Meta<typeof ToastStack> = {
  title: "Components/ToastStack",
  component: ToastStack,
};

export default meta;

type Story = StoryObj<typeof ToastStack>;

export const Default: Story = {
  args: { children: "ToastStack" },
};
