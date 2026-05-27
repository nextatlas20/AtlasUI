import type { Meta, StoryObj } from "@storybook/react";
import { InlineAlert } from "../src";

const meta: Meta<typeof InlineAlert> = {
  title: "Components/InlineAlert",
  component: InlineAlert,
};

export default meta;

type Story = StoryObj<typeof InlineAlert>;

export const Default: Story = {
  args: { children: "InlineAlert" },
};
