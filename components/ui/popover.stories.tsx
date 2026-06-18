import type { Meta, StoryObj } from "@storybook/nextjs"
import { expect, screen, userEvent, within } from "storybook/test"

import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"

const meta = {
  title: "UI/Popover",
  component: Popover,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Popover>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Popover defaultOpen>
      <PopoverTrigger render={<Button variant="outline" />}>
        Open Popover
      </PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Popover Title</PopoverTitle>
          <PopoverDescription>
            This is a description inside the popover.
          </PopoverDescription>
        </PopoverHeader>
        <p className="text-sm text-muted-foreground">
          Additional content can go here.
        </p>
      </PopoverContent>
    </Popover>
  ),
}

export const WithForm: Story = {
  render: () => (
    <Popover defaultOpen>
      <PopoverTrigger render={<Button variant="outline" />}>
        Edit Profile
      </PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Edit Profile</PopoverTitle>
          <PopoverDescription>
            Update your display name and username.
          </PopoverDescription>
        </PopoverHeader>
        <div className="flex flex-col gap-2">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-foreground" htmlFor="display-name">
              Display Name
            </label>
            <input
              id="display-name"
              className="h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              defaultValue="Jane Doe"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-foreground" htmlFor="username">
              Username
            </label>
            <input
              id="username"
              className="h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              defaultValue="@janedoe"
            />
          </div>
          <Button size="sm" className="mt-1">
            Save changes
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  ),
}

export const WithOptionsList: Story = {
  render: () => (
    <Popover defaultOpen>
      <PopoverTrigger render={<Button variant="outline" />}>
        Options
      </PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Actions</PopoverTitle>
        </PopoverHeader>
        <div className="flex flex-col gap-1">
          {["Edit", "Duplicate", "Archive", "Delete"].map((action) => (
            <button
              key={action}
              className="flex w-full items-center rounded-md px-2 py-1.5 text-sm text-foreground hover:bg-muted"
            >
              {action}
            </button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  ),
}

export const SideTop: Story = {
  render: () => (
    <div className="mt-40">
      <Popover defaultOpen>
        <PopoverTrigger render={<Button variant="outline" />}>
          Open Top
        </PopoverTrigger>
        <PopoverContent side="top">
          <PopoverTitle>Top Popover</PopoverTitle>
          <PopoverDescription>Positioned above the trigger.</PopoverDescription>
        </PopoverContent>
      </Popover>
    </div>
  ),
}

export const WithTrigger: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>
        Click to open
      </PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Popover</PopoverTitle>
          <PopoverDescription>Opened via trigger click.</PopoverDescription>
        </PopoverHeader>
      </PopoverContent>
    </Popover>
  ),
}

export const OpenViaTrigger: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>
        Open
      </PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>Interaction Popover</PopoverTitle>
        <PopoverDescription>Opened via interaction test.</PopoverDescription>
      </PopoverContent>
    </Popover>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const trigger = canvas.getByRole("button", { name: "Open" })
    await userEvent.click(trigger)
    const title = await screen.findByText("Interaction Popover")
    await expect(title).toBeVisible()
  },
}
