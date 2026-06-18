import type { Meta, StoryObj } from "@storybook/nextjs"
import { expect, screen, userEvent, within } from "storybook/test"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const meta = {
  title: "UI/Sheet",
  component: Sheet,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Sheet>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Sheet defaultOpen>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Sheet Title</SheetTitle>
          <SheetDescription>
            This is the sheet description providing context about the content.
          </SheetDescription>
        </SheetHeader>
        <div className="px-4">
          <p className="text-sm text-muted-foreground">
            Sheet body content goes here. This panel slides in from the side.
          </p>
        </div>
        <SheetFooter>
          <SheetClose render={<Button variant="outline" />}>Cancel</SheetClose>
          <Button>Save changes</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
}

export const SlideFromLeft: Story = {
  render: () => (
    <Sheet defaultOpen>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>Navigation</SheetTitle>
          <SheetDescription>
            Site navigation and links.
          </SheetDescription>
        </SheetHeader>
        <nav className="flex flex-col gap-1 px-4">
          {["Dashboard", "Projects", "Team", "Settings"].map((item) => (
            <button
              key={item}
              className="flex w-full items-center rounded-md px-2 py-2 text-sm font-medium hover:bg-muted"
            >
              {item}
            </button>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  ),
}

export const SlideFromTop: Story = {
  render: () => (
    <Sheet defaultOpen>
      <SheetContent side="top">
        <SheetHeader>
          <SheetTitle>Announcement</SheetTitle>
          <SheetDescription>
            Important information from the top.
          </SheetDescription>
        </SheetHeader>
        <div className="px-4">
          <p className="text-sm text-muted-foreground">
            This sheet slides down from the top of the screen.
          </p>
        </div>
      </SheetContent>
    </Sheet>
  ),
}

export const SlideFromBottom: Story = {
  render: () => (
    <Sheet defaultOpen>
      <SheetContent side="bottom">
        <SheetHeader>
          <SheetTitle>Actions</SheetTitle>
          <SheetDescription>
            Choose an action to perform.
          </SheetDescription>
        </SheetHeader>
        <div className="flex flex-col gap-2 px-4">
          <Button variant="outline" className="w-full">
            Share
          </Button>
          <Button variant="outline" className="w-full">
            Duplicate
          </Button>
          <Button variant="destructive" className="w-full">
            Delete
          </Button>
        </div>
        <SheetFooter>
          <SheetClose render={<Button variant="ghost" className="w-full" />}>
            Cancel
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
}

export const WithTrigger: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>
        Open Sheet
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Edit Settings</SheetTitle>
          <SheetDescription>
            Make changes to your settings here.
          </SheetDescription>
        </SheetHeader>
        <div className="flex flex-col gap-4 px-4">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium" htmlFor="sheet-name">
              Name
            </label>
            <input
              id="sheet-name"
              className="h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              defaultValue="My Project"
            />
          </div>
        </div>
        <SheetFooter>
          <SheetClose render={<Button variant="outline" />}>Cancel</SheetClose>
          <Button>Save</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
}

export const WithoutCloseButton: Story = {
  render: () => (
    <Sheet defaultOpen>
      <SheetContent side="right" showCloseButton={false}>
        <SheetHeader>
          <SheetTitle>No Close Button</SheetTitle>
          <SheetDescription>
            This sheet has no X button — close via footer only.
          </SheetDescription>
        </SheetHeader>
        <SheetFooter>
          <SheetClose render={<Button variant="outline" />}>Close</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
}

export const OpenViaTrigger: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger render={<Button />}>Open Sheet</SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Interaction Test Sheet</SheetTitle>
          <SheetDescription>Opened via interaction test.</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const trigger = canvas.getByRole("button", { name: "Open Sheet" })
    await userEvent.click(trigger)
    const dialog = await screen.findByRole("dialog")
    await expect(dialog).toBeInTheDocument()
    await expect(
      within(dialog).getByText("Interaction Test Sheet")
    ).toBeVisible()
  },
}
