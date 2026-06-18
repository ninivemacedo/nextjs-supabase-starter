import type { Meta, StoryObj } from "@storybook/nextjs"

import { Textarea } from "@/components/ui/textarea"

const meta = {
  title: "UI/Textarea",
  component: Textarea,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <div className="w-72">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    disabled: {
      control: "boolean",
    },
  },
} satisfies Meta<typeof Textarea>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithPlaceholder: Story = {
  args: {
    placeholder: "Write your message here...",
  },
}

export const WithValue: Story = {
  args: {
    defaultValue:
      "This is some pre-filled content inside the textarea. It auto-resizes based on content.",
  },
}

export const Disabled: Story = {
  args: {
    placeholder: "Disabled textarea",
    disabled: true,
  },
}

export const Invalid: Story = {
  args: {
    defaultValue: "This content is invalid",
    "aria-invalid": true,
  },
}
