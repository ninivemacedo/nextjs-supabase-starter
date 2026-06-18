import type { Meta, StoryObj } from "@storybook/nextjs"
import {
  FileSearchIcon,
  FolderIcon,
  InboxIcon,
  LockIcon,
  PackageIcon,
  SearchIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"

const meta = {
  title: "UI/Empty",
  component: Empty,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <div className="w-96">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Empty>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Empty>
      <EmptyHeader>
        <EmptyTitle>No items found</EmptyTitle>
        <EmptyDescription>There are no items to display.</EmptyDescription>
      </EmptyHeader>
    </Empty>
  ),
}

export const WithIcon: Story = {
  render: () => (
    <Empty>
      <EmptyMedia variant="icon">
        <InboxIcon />
      </EmptyMedia>
      <EmptyHeader>
        <EmptyTitle>Your inbox is empty</EmptyTitle>
        <EmptyDescription>
          New messages will appear here when they arrive.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  ),
}

export const WithLargeIcon: Story = {
  render: () => (
    <Empty>
      <EmptyMedia>
        <FileSearchIcon className="size-12 text-muted-foreground" />
      </EmptyMedia>
      <EmptyHeader>
        <EmptyTitle>No results</EmptyTitle>
        <EmptyDescription>
          Try adjusting your search or filters to find what you are looking for.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  ),
}

export const FullComposition: Story = {
  render: () => (
    <Empty>
      <EmptyMedia variant="icon">
        <PackageIcon />
      </EmptyMedia>
      <EmptyHeader>
        <EmptyTitle>No packages yet</EmptyTitle>
        <EmptyDescription>
          Get started by creating your first package. Packages help you organize
          your work.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm">Create package</Button>
        <Button size="sm" variant="ghost">
          Learn more
        </Button>
      </EmptyContent>
    </Empty>
  ),
}

export const NoResults: Story = {
  render: () => (
    <Empty>
      <EmptyMedia variant="icon">
        <SearchIcon />
      </EmptyMedia>
      <EmptyHeader>
        <EmptyTitle>No results for "dashboard"</EmptyTitle>
        <EmptyDescription>
          Try searching for something else or{" "}
          <a href="#">clear your filters</a>.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  ),
}

export const NoAccess: Story = {
  render: () => (
    <Empty>
      <EmptyMedia variant="icon">
        <LockIcon />
      </EmptyMedia>
      <EmptyHeader>
        <EmptyTitle>Access restricted</EmptyTitle>
        <EmptyDescription>
          You do not have permission to view this content. Contact your
          administrator to request access.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm" variant="outline">
          Request access
        </Button>
      </EmptyContent>
    </Empty>
  ),
}

export const EmptyFolder: Story = {
  render: () => (
    <Empty>
      <EmptyMedia>
        <FolderIcon className="size-10 text-muted-foreground" />
      </EmptyMedia>
      <EmptyHeader>
        <EmptyTitle>This folder is empty</EmptyTitle>
        <EmptyDescription>
          Drag and drop files here to get started.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  ),
}

export const TitleOnly: Story = {
  render: () => (
    <Empty>
      <EmptyHeader>
        <EmptyTitle>Nothing here yet</EmptyTitle>
      </EmptyHeader>
    </Empty>
  ),
}
