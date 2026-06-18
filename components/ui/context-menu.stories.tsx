import type { Meta, StoryObj } from "@storybook/react"
import { screen, userEvent, within, expect } from "storybook/test"
import * as React from "react"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuTrigger,
  ContextMenuCheckboxItem,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuGroup,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubTrigger,
  ContextMenuSubContent,
} from "./context-menu"
import {
  CopyIcon,
  ClipboardIcon,
  TrashIcon,
  EditIcon,
  PlusIcon,
  EyeIcon,
} from "lucide-react"

const meta = {
  title: "UI/ContextMenu",
  component: ContextMenu,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof ContextMenu>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-36 w-72 items-center justify-center rounded-lg border border-dashed bg-muted/30 text-sm text-muted-foreground">
        Right-click here
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>View</ContextMenuItem>
        <ContextMenuItem>Edit</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem>Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
}

export const WithIcons: Story = {
  render: () => (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-36 w-72 items-center justify-center rounded-lg border border-dashed bg-muted/30 text-sm text-muted-foreground">
        Right-click for file actions
      </ContextMenuTrigger>
      <ContextMenuContent className="w-52">
        <ContextMenuItem>
          <EyeIcon />
          View
          <ContextMenuShortcut>⌘V</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <EditIcon />
          Edit
          <ContextMenuShortcut>⌘E</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <CopyIcon />
          Copy
          <ContextMenuShortcut>⌘C</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <ClipboardIcon />
          Paste
          <ContextMenuShortcut>⌘V</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">
          <TrashIcon />
          Delete
          <ContextMenuShortcut>⌫</ContextMenuShortcut>
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
}

export const WithCheckboxItems: Story = {
  render: () => {
    const [showGrid, setShowGrid] = React.useState(true)
    const [snapToGrid, setSnapToGrid] = React.useState(false)
    const [showRulers, setShowRulers] = React.useState(false)

    return (
      <ContextMenu>
        <ContextMenuTrigger className="flex h-36 w-72 items-center justify-center rounded-lg border border-dashed bg-muted/30 text-sm text-muted-foreground">
          Right-click for view options
        </ContextMenuTrigger>
        <ContextMenuContent className="w-52">
          <ContextMenuLabel>View Options</ContextMenuLabel>
          <ContextMenuSeparator />
          <ContextMenuCheckboxItem checked={showGrid} onCheckedChange={setShowGrid}>
            Show Grid
          </ContextMenuCheckboxItem>
          <ContextMenuCheckboxItem checked={snapToGrid} onCheckedChange={setSnapToGrid}>
            Snap to Grid
          </ContextMenuCheckboxItem>
          <ContextMenuCheckboxItem checked={showRulers} onCheckedChange={setShowRulers}>
            Show Rulers
          </ContextMenuCheckboxItem>
        </ContextMenuContent>
      </ContextMenu>
    )
  },
}

export const WithRadioItems: Story = {
  render: () => {
    const [zoom, setZoom] = React.useState("100")

    return (
      <ContextMenu>
        <ContextMenuTrigger className="flex h-36 w-72 items-center justify-center rounded-lg border border-dashed bg-muted/30 text-sm text-muted-foreground">
          Right-click for zoom options
        </ContextMenuTrigger>
        <ContextMenuContent className="w-44">
          <ContextMenuLabel>Zoom Level</ContextMenuLabel>
          <ContextMenuSeparator />
          <ContextMenuRadioGroup value={zoom} onValueChange={setZoom}>
            <ContextMenuRadioItem value="50">50%</ContextMenuRadioItem>
            <ContextMenuRadioItem value="75">75%</ContextMenuRadioItem>
            <ContextMenuRadioItem value="100">100%</ContextMenuRadioItem>
            <ContextMenuRadioItem value="150">150%</ContextMenuRadioItem>
            <ContextMenuRadioItem value="200">200%</ContextMenuRadioItem>
          </ContextMenuRadioGroup>
        </ContextMenuContent>
      </ContextMenu>
    )
  },
}

export const WithSubMenu: Story = {
  render: () => (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-36 w-72 items-center justify-center rounded-lg border border-dashed bg-muted/30 text-sm text-muted-foreground">
        Right-click for actions
      </ContextMenuTrigger>
      <ContextMenuContent className="w-48">
        <ContextMenuItem>Open</ContextMenuItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger>
            <PlusIcon />
            Share
          </ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem>Via link</ContextMenuItem>
            <ContextMenuItem>Via email</ContextMenuItem>
            <ContextMenuItem>Export as PDF</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">
          <TrashIcon />
          Move to trash
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
}

export const ImageContextMenu: Story = {
  render: () => (
    <ContextMenu>
      <ContextMenuTrigger>
        <img
          src="https://placehold.co/288x160/e2e8f0/94a3b8?text=Right-click+me"
          alt="Right-click target"
          className="rounded-lg cursor-context-menu"
        />
      </ContextMenuTrigger>
      <ContextMenuContent className="w-48">
        <ContextMenuItem>
          <EyeIcon />
          View full size
        </ContextMenuItem>
        <ContextMenuItem>
          <CopyIcon />
          Copy image
        </ContextMenuItem>
        <ContextMenuItem>
          <ClipboardIcon />
          Copy image URL
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem>Save image as...</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
}

export const OpenViaRightClick: Story = {
  render: () => (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-36 w-72 items-center justify-center rounded-lg border border-dashed bg-muted/30 text-sm text-muted-foreground">
        Right-click here
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>View</ContextMenuItem>
        <ContextMenuItem>Edit</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem>Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const trigger = canvas.getByText("Right-click here")
    await userEvent.pointer({ keys: "[MouseRight]", target: trigger })
    const menu = await screen.findByRole("menu")
    await expect(menu).toBeInTheDocument()
    const viewItem = await screen.findByText("View")
    await expect(viewItem).toBeVisible()
  },
}
