import type { Meta, StoryObj } from "@storybook/nextjs"

import { Spinner } from "@/components/ui/spinner"

const meta = {
  title: "UI/Spinner",
  component: Spinner,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Spinner>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Small: Story = {
  args: {
    className: "size-3",
  },
}

export const Medium: Story = {
  args: {
    className: "size-5",
  },
}

export const Large: Story = {
  args: {
    className: "size-8",
  },
}

export const ExtraLarge: Story = {
  args: {
    className: "size-12",
  },
}

export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Spinner className="size-3" aria-label="Loading small" />
      <Spinner className="size-4" aria-label="Loading default" />
      <Spinner className="size-5" aria-label="Loading medium" />
      <Spinner className="size-8" aria-label="Loading large" />
      <Spinner className="size-12" aria-label="Loading extra large" />
    </div>
  ),
}

export const WithColor: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Spinner className="text-primary" aria-label="Loading primary" />
      <Spinner className="text-destructive" aria-label="Loading destructive" />
      <Spinner className="text-muted-foreground" aria-label="Loading muted" />
    </div>
  ),
}

export const InlineWithText: Story = {
  render: () => (
    <div className="flex items-center gap-2 text-sm text-muted-foreground">
      <Spinner />
      <span>Loading data...</span>
    </div>
  ),
}
