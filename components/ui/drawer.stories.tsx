import type { Meta, StoryObj } from "@storybook/nextjs"
import { expect, screen, userEvent, within } from "storybook/test"

import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"

const meta = {
  title: "UI/Drawer",
  component: Drawer,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Drawer>

export default meta
type Story = StoryObj<typeof meta>

// Vaul Drawer uses `open` prop for controlled state.
// For canvas display we use open={true} with a no-op onOpenChange.

export const Default: Story = {
  render: () => (
    <Drawer open onOpenChange={() => {}}>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Drawer Title</DrawerTitle>
          <DrawerDescription>
            This drawer slides up from the bottom of the screen.
          </DrawerDescription>
        </DrawerHeader>
        <div className="px-4">
          <p className="text-sm text-muted-foreground">
            Drawer body content goes here. Pull down to dismiss or click the
            close button.
          </p>
        </div>
        <DrawerFooter>
          <Button>Submit</Button>
          <DrawerClose asChild><Button variant="outline">Cancel</Button></DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
}

export const WithForm: Story = {
  render: () => (
    <Drawer open onOpenChange={() => {}}>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Create new project</DrawerTitle>
          <DrawerDescription>
            Fill in the details to create a new project.
          </DrawerDescription>
        </DrawerHeader>
        <div className="flex flex-col gap-4 px-4">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-foreground" htmlFor="project-name">
              Project name
            </label>
            <input
              id="project-name"
              className="h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              placeholder="My awesome project"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-foreground" htmlFor="project-desc">
              Description
            </label>
            <textarea
              id="project-desc"
              rows={3}
              className="rounded-lg border border-input bg-transparent px-2.5 py-1.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              placeholder="What is this project about?"
            />
          </div>
        </div>
        <DrawerFooter>
          <Button>Create project</Button>
          <DrawerClose asChild><Button variant="outline">Cancel</Button></DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
}

export const DirectionRight: Story = {
  render: () => (
    <Drawer direction="right" open onOpenChange={() => {}}>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Right Drawer</DrawerTitle>
          <DrawerDescription>
            This drawer slides in from the right side.
          </DrawerDescription>
        </DrawerHeader>
        <div className="px-4">
          <p className="text-sm text-muted-foreground">
            Useful for detail panels or settings.
          </p>
        </div>
        <DrawerFooter>
          <DrawerClose asChild><Button variant="outline">Close</Button></DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
}

export const WithTrigger: Story = {
  render: () => (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">Open Drawer</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Triggered Drawer</DrawerTitle>
          <DrawerDescription>
            This drawer was opened by clicking the trigger button.
          </DrawerDescription>
        </DrawerHeader>
        <DrawerFooter>
          <Button>Confirm</Button>
          <DrawerClose asChild><Button variant="outline">Cancel</Button></DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
}

export const OpenViaTrigger: Story = {
  render: () => (
    <Drawer>
      <DrawerTrigger asChild><Button>Open</Button></DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Interaction Test Drawer</DrawerTitle>
          <DrawerDescription>Opened via interaction test.</DrawerDescription>
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose asChild><Button variant="outline">Close</Button></DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const trigger = canvas.getByRole("button", { name: "Open" })
    await userEvent.click(trigger)
    const title = await screen.findByText("Interaction Test Drawer")
    await expect(title).toBeVisible()
  },
}
