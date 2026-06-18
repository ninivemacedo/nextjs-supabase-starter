import type { Meta, StoryObj } from "@storybook/react"
import { ScrollArea, ScrollBar } from "./scroll-area"
import { Separator } from "./separator"

const meta = {
  title: "UI/ScrollArea",
  component: ScrollArea,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof ScrollArea>

export default meta
type Story = StoryObj<typeof meta>

const tags = Array.from({ length: 50 }, (_, i) => `Tag #${i + 1}`)

const files = [
  "README.md",
  "package.json",
  "tsconfig.json",
  "next.config.ts",
  "tailwind.config.ts",
  "components/ui/button.tsx",
  "components/ui/card.tsx",
  "components/ui/input.tsx",
  "components/ui/dialog.tsx",
  "components/ui/select.tsx",
  "app/layout.tsx",
  "app/page.tsx",
  "app/(auth)/login/page.tsx",
  "app/(dashboard)/page.tsx",
  "lib/utils.ts",
  "lib/supabase/client.ts",
  "lib/supabase/server.ts",
]

export const Default: Story = {
  render: () => (
    <ScrollArea className="h-72 w-56 rounded-lg border">
      <div className="p-4">
        <h4 className="mb-4 text-sm font-medium leading-none">Tags</h4>
        {tags.map((tag) => (
          <div key={tag}>
            <div className="text-sm">{tag}</div>
            <Separator className="my-2" />
          </div>
        ))}
      </div>
    </ScrollArea>
  ),
}

export const WithFiles: Story = {
  render: () => (
    <ScrollArea className="h-64 w-64 rounded-lg border">
      <div className="p-4">
        <h4 className="mb-4 text-sm font-medium leading-none">Project files</h4>
        {files.map((file) => (
          <div key={file} className="text-sm py-1 text-muted-foreground hover:text-foreground cursor-pointer">
            {file}
          </div>
        ))}
      </div>
    </ScrollArea>
  ),
}

export const HorizontalScroll: Story = {
  render: () => (
    <ScrollArea className="w-72 rounded-lg border whitespace-nowrap">
      <div className="flex w-max gap-3 p-4">
        {Array.from({ length: 20 }, (_, i) => (
          <div
            key={i}
            className="w-24 h-24 shrink-0 rounded-lg bg-muted flex items-center justify-center text-sm text-muted-foreground"
          >
            Item {i + 1}
          </div>
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  ),
}

export const BothDirections: Story = {
  render: () => (
    <ScrollArea className="h-48 w-72 rounded-lg border">
      <div className="w-[600px] p-4">
        <h4 className="mb-4 text-sm font-medium">Wide content with many rows</h4>
        {Array.from({ length: 20 }, (_, row) => (
          <div key={row} className="flex gap-4 mb-2">
            {Array.from({ length: 8 }, (_, col) => (
              <div
                key={col}
                className="w-20 shrink-0 text-xs text-muted-foreground bg-muted rounded px-2 py-1"
              >
                R{row + 1}C{col + 1}
              </div>
            ))}
          </div>
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  ),
}

export const TallContent: Story = {
  render: () => (
    <ScrollArea className="h-48 w-56 rounded-lg border">
      <div className="p-4">
        {Array.from({ length: 30 }, (_, i) => (
          <p key={i} className="text-sm py-1">
            Item {i + 1}: Some content here
          </p>
        ))}
      </div>
    </ScrollArea>
  ),
}

export const Compact: Story = {
  render: () => (
    <ScrollArea className="h-32 w-48 rounded-lg border">
      <div className="p-2">
        {Array.from({ length: 20 }, (_, i) => (
          <div key={i} className="text-xs py-0.5 text-muted-foreground">
            Entry {i + 1}
          </div>
        ))}
      </div>
    </ScrollArea>
  ),
}
