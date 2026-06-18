import type { Meta, StoryObj } from "@storybook/nextjs"

import { Separator } from "@/components/ui/separator"

const meta = {
  title: "UI/Separator",
  component: Separator,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    orientation: {
      control: "select",
      options: ["horizontal", "vertical"],
      description: "The orientation of the separator",
    },
  },
} satisfies Meta<typeof Separator>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    orientation: "horizontal",
  },
  decorators: [
    (Story) => (
      <div className="w-64">
        <Story />
      </div>
    ),
  ],
}

export const Horizontal: Story = {
  render: () => (
    <div className="w-64">
      <p className="text-sm">Content above</p>
      <Separator orientation="horizontal" className="my-4" />
      <p className="text-sm">Content below</p>
    </div>
  ),
}

export const Vertical: Story = {
  render: () => (
    <div className="flex h-12 items-center gap-4">
      <span className="text-sm">Left</span>
      <Separator orientation="vertical" />
      <span className="text-sm">Middle</span>
      <Separator orientation="vertical" />
      <span className="text-sm">Right</span>
    </div>
  ),
}

export const InNavigation: Story = {
  render: () => (
    <div className="flex h-10 items-center gap-2">
      <button className="text-sm font-medium">Home</button>
      <Separator orientation="vertical" className="h-4" />
      <button className="text-sm font-medium">About</button>
      <Separator orientation="vertical" className="h-4" />
      <button className="text-sm font-medium">Contact</button>
    </div>
  ),
}

export const BetweenSections: Story = {
  parameters: {
    layout: "padded",
  },
  render: () => (
    <div className="w-96 space-y-4">
      <div>
        <h4 className="text-sm font-semibold">Account settings</h4>
        <p className="text-sm text-muted-foreground">
          Manage your account preferences.
        </p>
      </div>
      <Separator />
      <div>
        <h4 className="text-sm font-semibold">Notifications</h4>
        <p className="text-sm text-muted-foreground">
          Configure how you receive notifications.
        </p>
      </div>
      <Separator />
      <div>
        <h4 className="text-sm font-semibold">Privacy</h4>
        <p className="text-sm text-muted-foreground">
          Control your privacy settings.
        </p>
      </div>
    </div>
  ),
}

export const Decorative: Story = {
  render: () => (
    <div className="w-64">
      <p className="text-sm text-muted-foreground">
        This separator is decorative — it has no semantic meaning.
      </p>
      <Separator aria-hidden="true" className="my-4" />
      <p className="text-sm text-muted-foreground">
        Screen readers will skip over it.
      </p>
    </div>
  ),
}
