import type { Meta, StoryObj } from "@storybook/nextjs"
import { useState } from "react"
import { ChevronDownIcon } from "lucide-react"
import { expect, userEvent, within } from "storybook/test"

import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

const meta = {
  title: "UI/Collapsible",
  component: Collapsible,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Collapsible>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Collapsible>
      <CollapsibleTrigger
        render={
          <Button variant="outline" className="w-full justify-between">
            Toggle content
            <ChevronDownIcon className="size-4" />
          </Button>
        }
      />
      <CollapsibleContent>
        <div className="mt-2 rounded-lg border p-4 text-sm text-muted-foreground">
          This content is hidden by default. Click the button above to toggle
          its visibility.
        </div>
      </CollapsibleContent>
    </Collapsible>
  ),
}

export const DefaultOpen: Story = {
  render: () => (
    <Collapsible defaultOpen>
      <CollapsibleTrigger
        render={
          <Button variant="outline" className="w-full justify-between">
            Toggle content
            <ChevronDownIcon className="size-4" />
          </Button>
        }
      />
      <CollapsibleContent>
        <div className="mt-2 rounded-lg border p-4 text-sm text-muted-foreground">
          This content starts visible because defaultOpen is true.
        </div>
      </CollapsibleContent>
    </Collapsible>
  ),
}

export const Controlled: Story = {
  render: function ControlledCollapsible() {
    const [open, setOpen] = useState(false)

    return (
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">
            Status: {open ? "Open" : "Closed"}
          </span>
          <Button size="sm" variant="outline" onClick={() => setOpen(!open)}>
            Toggle externally
          </Button>
        </div>
        <Collapsible open={open} onOpenChange={setOpen}>
          <CollapsibleTrigger
            render={
              <Button variant="outline" className="w-full justify-between">
                Collapsible trigger
                <ChevronDownIcon className="size-4" />
              </Button>
            }
          />
          <CollapsibleContent>
            <div className="mt-2 rounded-lg border p-4 text-sm text-muted-foreground">
              Controlled state: both the trigger and the external button control
              this collapsible.
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>
    )
  },
}

export const WithPlainTrigger: Story = {
  render: () => (
    <Collapsible>
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium">Additional files</span>
        <CollapsibleTrigger className="flex size-6 items-center justify-center rounded border hover:bg-muted">
          <ChevronDownIcon className="size-4" />
          <span className="sr-only">Toggle</span>
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent>
        <ul className="mt-2 divide-y rounded-lg border text-sm">
          {["design.fig", "prototype.pdf", "notes.txt"].map((file) => (
            <li
              key={file}
              className="px-3 py-2 font-mono text-muted-foreground"
            >
              {file}
            </li>
          ))}
        </ul>
      </CollapsibleContent>
    </Collapsible>
  ),
}

export const WithFilterOptions: Story = {
  render: () => (
    <Collapsible>
      <CollapsibleTrigger className="flex w-full items-center justify-between rounded px-2 py-1.5 hover:bg-muted">
        <span className="text-sm font-medium">Filters</span>
        <ChevronDownIcon className="size-4 text-muted-foreground" />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="mt-1 flex flex-col gap-0.5 pl-2">
          {["All", "Active", "Archived", "Draft"].map((filter) => (
            <button
              key={filter}
              className="rounded px-2 py-1.5 text-left text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              {filter}
            </button>
          ))}
        </div>
      </CollapsibleContent>
    </Collapsible>
  ),
}

export const ToggleInteraction: Story = {
  render: () => (
    <Collapsible>
      <CollapsibleTrigger className="flex w-full items-center justify-between rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted">
        Click to toggle
        <ChevronDownIcon className="size-4" />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="mt-2 rounded-lg border p-4 text-sm text-muted-foreground">
          Hidden content revealed after clicking the trigger.
        </div>
      </CollapsibleContent>
    </Collapsible>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    const trigger = canvas.getByRole("button", { name: /click to toggle/i })

    // Initially closed
    await expect(trigger).toHaveAttribute("aria-expanded", "false")

    // Click to open
    await userEvent.click(trigger)
    await expect(trigger).toHaveAttribute("aria-expanded", "true")
    await expect(
      canvas.findByText(/hidden content revealed/i)
    ).resolves.toBeVisible()

    // Click again to close
    await userEvent.click(trigger)
    await expect(trigger).toHaveAttribute("aria-expanded", "false")
  },
}
