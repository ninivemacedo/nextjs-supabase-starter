import type { Meta, StoryObj } from "@storybook/nextjs"
import { expect, userEvent, within } from "storybook/test"

import { Toggle } from "@/components/ui/toggle"
import {
  BoldIcon,
  ItalicIcon,
  UnderlineIcon,
  AlignLeftIcon,
} from "lucide-react"

const meta = {
  title: "UI/Toggle",
  component: Toggle,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "outline"],
    },
    size: {
      control: "select",
      options: ["sm", "default", "lg"],
    },
    pressed: {
      control: "boolean",
    },
    disabled: {
      control: "boolean",
    },
  },
} satisfies Meta<typeof Toggle>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: "Toggle",
  },
}

export const Pressed: Story = {
  args: {
    children: "Pressed",
    defaultPressed: true,
  },
}

export const Outline: Story = {
  args: {
    variant: "outline",
    children: "Outline",
  },
}

export const OutlinePressed: Story = {
  args: {
    variant: "outline",
    children: "Pressed",
    defaultPressed: true,
  },
}

export const Disabled: Story = {
  args: {
    children: "Disabled",
    disabled: true,
  },
}

export const WithIcon: Story = {
  args: {
    children: <BoldIcon />,
    "aria-label": "Bold",
  },
}

export const WithIconAndText: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Toggle aria-label="Bold">
        <BoldIcon />
        Bold
      </Toggle>
      <Toggle aria-label="Italic">
        <ItalicIcon />
        Italic
      </Toggle>
      <Toggle aria-label="Underline">
        <UnderlineIcon />
        Underline
      </Toggle>
    </div>
  ),
}

export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Toggle size="sm" aria-label="Small">
        <AlignLeftIcon />
        Small
      </Toggle>
      <Toggle size="default" aria-label="Default">
        <AlignLeftIcon />
        Default
      </Toggle>
      <Toggle size="lg" aria-label="Large">
        <AlignLeftIcon />
        Large
      </Toggle>
    </div>
  ),
}

export const AllVariants: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <div className="flex flex-col items-center gap-2">
        <span className="text-xs text-muted-foreground">Default</span>
        <Toggle aria-label="Default toggle">
          <BoldIcon />
        </Toggle>
      </div>
      <div className="flex flex-col items-center gap-2">
        <span className="text-xs text-muted-foreground">Outline</span>
        <Toggle variant="outline" aria-label="Outline toggle">
          <BoldIcon />
        </Toggle>
      </div>
      <div className="flex flex-col items-center gap-2">
        <span className="text-xs text-muted-foreground">Pressed</span>
        <Toggle defaultPressed aria-label="Pressed toggle">
          <BoldIcon />
        </Toggle>
      </div>
      <div className="flex flex-col items-center gap-2">
        <span className="text-xs text-muted-foreground">Disabled</span>
        <Toggle disabled aria-label="Disabled toggle">
          <BoldIcon />
        </Toggle>
      </div>
    </div>
  ),
}

export const PressInteraction: Story = {
  args: {
    children: <BoldIcon />,
    "aria-label": "Bold",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const toggle = canvas.getByRole("button", { name: "Bold" })
    await expect(toggle).toHaveAttribute("aria-pressed", "false")
    await userEvent.click(toggle)
    await expect(toggle).toHaveAttribute("aria-pressed", "true")
    await userEvent.click(toggle)
    await expect(toggle).toHaveAttribute("aria-pressed", "false")
  },
}
