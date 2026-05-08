import type { Meta, StoryObj } from "@storybook/react";
import { Modal } from "../src";

const meta: Meta<typeof Modal> = {
  title: "Components/Modal",
  component: Modal,
};

export default meta;

type Story = StoryObj<typeof Modal>;

export const Default: Story = {
  args: { children: "Modal" },
};
