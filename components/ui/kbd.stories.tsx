import type { Meta, StoryObj } from "@storybook/nextjs"
import { CommandIcon, OptionIcon } from "lucide-react"

import { Kbd, KbdGroup } from "@/components/ui/kbd"

const meta = {
  title: "UI/Kbd",
  component: Kbd,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Kbd>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: "K",
  },
}

export const SingleLetter: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Kbd>A</Kbd>
      <Kbd>B</Kbd>
      <Kbd>C</Kbd>
    </div>
  ),
}

export const WithSymbol: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Kbd>
        <CommandIcon />
      </Kbd>
      <Kbd>⌥</Kbd>
      <Kbd>⇧</Kbd>
      <Kbd>⌃</Kbd>
    </div>
  ),
}

export const KeyCombination: Story = {
  render: () => (
    <KbdGroup>
      <Kbd>
        <CommandIcon />
      </Kbd>
      <Kbd>K</Kbd>
    </KbdGroup>
  ),
}

export const CommonShortcuts: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <KbdGroup>
          <Kbd>
            <CommandIcon />
          </Kbd>
          <Kbd>C</Kbd>
        </KbdGroup>
        <span className="text-sm text-muted-foreground">Copy</span>
      </div>
      <div className="flex items-center gap-2">
        <KbdGroup>
          <Kbd>
            <CommandIcon />
          </Kbd>
          <Kbd>V</Kbd>
        </KbdGroup>
        <span className="text-sm text-muted-foreground">Paste</span>
      </div>
      <div className="flex items-center gap-2">
        <KbdGroup>
          <Kbd>⇧</Kbd>
          <Kbd>
            <CommandIcon />
          </Kbd>
          <Kbd>Z</Kbd>
        </KbdGroup>
        <span className="text-sm text-muted-foreground">Redo</span>
      </div>
    </div>
  ),
}

export const InlineWithText: Story = {
  render: () => (
    <p className="text-sm text-muted-foreground">
      Press <Kbd>⌘</Kbd> <Kbd>K</Kbd> to open the command palette, or{" "}
      <Kbd>Esc</Kbd> to close it.
    </p>
  ),
}

export const FunctionKeys: Story = {
  render: () => (
    <div className="flex items-center gap-1">
      <Kbd>F1</Kbd>
      <Kbd>F2</Kbd>
      <Kbd>F3</Kbd>
      <Kbd>F4</Kbd>
    </div>
  ),
}

export const SpecialKeys: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Kbd>Enter</Kbd>
      <Kbd>Tab</Kbd>
      <Kbd>Esc</Kbd>
      <Kbd>Del</Kbd>
      <Kbd>Backspace</Kbd>
    </div>
  ),
}
