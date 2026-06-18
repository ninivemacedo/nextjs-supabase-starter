import type { Meta, StoryObj } from "@storybook/react"
import { Label } from "./label"
import { Input } from "./input"
import { Checkbox } from "./checkbox"

const meta = {
  title: "UI/Label",
  component: Label,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Label>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: "Email address",
  },
}

export const LinkedToInput: Story = {
  render: () => (
    <div className="flex flex-col gap-1.5 w-64">
      <Label htmlFor="email-input">Email address</Label>
      <Input id="email-input" type="email" placeholder="you@example.com" />
    </div>
  ),
}

export const LinkedToCheckbox: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Checkbox id="terms-checkbox" />
      <Label htmlFor="terms-checkbox">I accept the terms and conditions</Label>
    </div>
  ),
}

export const DisabledState: Story = {
  render: () => (
    <div className="flex flex-col gap-1.5 w-64 group" data-disabled="true">
      <Label htmlFor="disabled-input" className="group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50">
        Username
      </Label>
      <Input id="disabled-input" disabled placeholder="johndoe" />
    </div>
  ),
}

export const WithRequiredIndicator: Story = {
  render: () => (
    <div className="flex flex-col gap-1.5 w-64">
      <Label htmlFor="required-input">
        Full name <span className="text-destructive">*</span>
      </Label>
      <Input id="required-input" placeholder="John Doe" />
    </div>
  ),
}

export const Standalone: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Label>Section title</Label>
      <Label className="text-muted-foreground font-normal">Secondary label</Label>
      <Label className="text-destructive">Error label</Label>
    </div>
  ),
}
