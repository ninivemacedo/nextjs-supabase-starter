import type { Meta, StoryObj } from "@storybook/nextjs"
import {
  FileIcon,
  FolderIcon,
  MoreHorizontalIcon,
  StarIcon,
  UserIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/item"

const meta = {
  title: "UI/Item",
  component: Item,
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
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "outline", "muted"],
    },
    size: {
      control: "select",
      options: ["default", "sm", "xs"],
    },
  },
} satisfies Meta<typeof Item>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Item>
      <ItemContent>
        <ItemTitle>Default item</ItemTitle>
        <ItemDescription>Supporting description text goes here.</ItemDescription>
      </ItemContent>
    </Item>
  ),
}

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Item variant="default">
        <ItemContent>
          <ItemTitle>Default variant</ItemTitle>
          <ItemDescription>No border, transparent background.</ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>Outline variant</ItemTitle>
          <ItemDescription>Visible border around the item.</ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="muted">
        <ItemContent>
          <ItemTitle>Muted variant</ItemTitle>
          <ItemDescription>Subtle background, no border.</ItemDescription>
        </ItemContent>
      </Item>
    </div>
  ),
}

export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <Item size="default" variant="outline">
        <ItemContent>
          <ItemTitle>Default size</ItemTitle>
          <ItemDescription>Standard padding and spacing.</ItemDescription>
        </ItemContent>
      </Item>
      <Item size="sm" variant="outline">
        <ItemContent>
          <ItemTitle>Small size</ItemTitle>
          <ItemDescription>Reduced padding.</ItemDescription>
        </ItemContent>
      </Item>
      <Item size="xs" variant="outline">
        <ItemContent>
          <ItemTitle>Extra small size</ItemTitle>
          <ItemDescription>Compact padding.</ItemDescription>
        </ItemContent>
      </Item>
    </div>
  ),
}

export const WithIconMedia: Story = {
  render: () => (
    <Item variant="outline">
      <ItemMedia variant="icon">
        <UserIcon />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>User profile</ItemTitle>
        <ItemDescription>Manage your account settings.</ItemDescription>
      </ItemContent>
    </Item>
  ),
}

export const WithImageMedia: Story = {
  render: () => (
    <Item variant="outline">
      <ItemMedia variant="image">
        <img
          src="https://github.com/shadcn.png"
          alt="User avatar"
        />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>shadcn</ItemTitle>
        <ItemDescription>
          Building the future of design systems.
        </ItemDescription>
      </ItemContent>
    </Item>
  ),
}

export const WithActions: Story = {
  render: () => (
    <Item variant="outline">
      <ItemMedia variant="icon">
        <FileIcon />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Document.pdf</ItemTitle>
        <ItemDescription>Updated 2 hours ago · 1.2 MB</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button size="icon" variant="ghost">
          <StarIcon />
        </Button>
        <Button size="icon" variant="ghost">
          <MoreHorizontalIcon />
        </Button>
      </ItemActions>
    </Item>
  ),
}

export const WithHeader: Story = {
  render: () => (
    <Item variant="outline">
      <ItemHeader>
        <span className="text-xs font-medium text-muted-foreground">
          Project
        </span>
        <span className="text-xs text-muted-foreground">Active</span>
      </ItemHeader>
      <ItemMedia variant="icon">
        <FolderIcon />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>My Project</ItemTitle>
        <ItemDescription>3 collaborators · 12 files</ItemDescription>
      </ItemContent>
    </Item>
  ),
}

export const WithFooter: Story = {
  render: () => (
    <Item variant="outline">
      <ItemMedia variant="icon">
        <FolderIcon />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Design System</ItemTitle>
        <ItemDescription>55 components · 12 stories</ItemDescription>
      </ItemContent>
      <ItemFooter>
        <span className="text-xs text-muted-foreground">
          Last updated: today
        </span>
        <Button size="xs" variant="outline">
          Open
        </Button>
      </ItemFooter>
    </Item>
  ),
}

export const ItemGroupWithSeparator: Story = {
  render: () => (
    <ItemGroup>
      <Item variant="outline">
        <ItemMedia variant="icon">
          <FolderIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Projects</ItemTitle>
          <ItemDescription>Browse all projects</ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline">
        <ItemMedia variant="icon">
          <FileIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Documents</ItemTitle>
          <ItemDescription>View recent documents</ItemDescription>
        </ItemContent>
      </Item>
      <ItemSeparator />
      <Item variant="outline">
        <ItemMedia variant="icon">
          <UserIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Profile</ItemTitle>
          <ItemDescription>Manage account settings</ItemDescription>
        </ItemContent>
      </Item>
    </ItemGroup>
  ),
}

export const SmallWithIcons: Story = {
  render: () => (
    <ItemGroup>
      <Item size="sm" variant="muted">
        <ItemMedia variant="icon">
          <FileIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>report.pdf</ItemTitle>
          <ItemDescription>842 KB</ItemDescription>
        </ItemContent>
      </Item>
      <Item size="sm" variant="muted">
        <ItemMedia variant="icon">
          <FileIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>design.fig</ItemTitle>
          <ItemDescription>3.2 MB</ItemDescription>
        </ItemContent>
      </Item>
      <Item size="sm" variant="muted">
        <ItemMedia variant="icon">
          <FileIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>notes.txt</ItemTitle>
          <ItemDescription>12 KB</ItemDescription>
        </ItemContent>
      </Item>
    </ItemGroup>
  ),
}
