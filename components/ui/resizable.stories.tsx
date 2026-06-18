import type { Meta, StoryObj } from "@storybook/react"
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "./resizable"

const meta = {
  title: "UI/Resizable",
  component: ResizablePanelGroup,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
} satisfies Meta<typeof ResizablePanelGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <ResizablePanelGroup
      direction="horizontal"
      className="min-h-48 max-w-lg rounded-lg border"
    >
      <ResizablePanel defaultSize={50}>
        <div className="flex h-full items-center justify-center p-6">
          <span className="text-sm font-medium text-muted-foreground">Left panel</span>
        </div>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize={50}>
        <div className="flex h-full items-center justify-center p-6">
          <span className="text-sm font-medium text-muted-foreground">Right panel</span>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  ),
}

export const WithHandle: Story = {
  render: () => (
    <ResizablePanelGroup
      direction="horizontal"
      className="min-h-48 max-w-lg rounded-lg border"
    >
      <ResizablePanel defaultSize={50}>
        <div className="flex h-full items-center justify-center p-6">
          <span className="text-sm font-medium text-muted-foreground">Left panel</span>
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={50}>
        <div className="flex h-full items-center justify-center p-6">
          <span className="text-sm font-medium text-muted-foreground">Right panel</span>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  ),
}

export const ThreeColumns: Story = {
  render: () => (
    <ResizablePanelGroup
      direction="horizontal"
      className="min-h-48 max-w-2xl rounded-lg border"
    >
      <ResizablePanel defaultSize={25} minSize={15}>
        <div className="flex h-full items-center justify-center p-4">
          <span className="text-sm font-medium text-muted-foreground">Sidebar</span>
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={50}>
        <div className="flex h-full items-center justify-center p-4">
          <span className="text-sm font-medium text-muted-foreground">Main content</span>
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={25} minSize={15}>
        <div className="flex h-full items-center justify-center p-4">
          <span className="text-sm font-medium text-muted-foreground">Details</span>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  ),
}

export const Vertical: Story = {
  render: () => (
    <ResizablePanelGroup
      direction="vertical"
      className="min-h-64 max-w-sm rounded-lg border"
    >
      <ResizablePanel defaultSize={50}>
        <div className="flex h-full items-center justify-center p-6">
          <span className="text-sm font-medium text-muted-foreground">Top panel</span>
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={50}>
        <div className="flex h-full items-center justify-center p-6">
          <span className="text-sm font-medium text-muted-foreground">Bottom panel</span>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  ),
}

export const IDELayout: Story = {
  render: () => (
    <ResizablePanelGroup
      direction="horizontal"
      className="min-h-72 max-w-2xl rounded-lg border bg-muted/10"
    >
      <ResizablePanel defaultSize={20} minSize={12}>
        <div className="flex flex-col h-full border-r">
          <div className="p-2 border-b">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Explorer</span>
          </div>
          <div className="p-2 flex flex-col gap-1">
            {["src/", "components/", "pages/", "styles/", "utils/"].map((f) => (
              <div key={f} className="text-xs text-muted-foreground px-1 py-0.5 rounded hover:bg-muted cursor-pointer">
                {f}
              </div>
            ))}
          </div>
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={60}>
        <ResizablePanelGroup direction="vertical">
          <ResizablePanel defaultSize={70}>
            <div className="flex flex-col h-full">
              <div className="p-2 border-b bg-muted/30">
                <span className="text-xs text-muted-foreground">index.tsx</span>
              </div>
              <div className="p-4 font-mono text-xs text-muted-foreground">
                <div>{"import React from 'react'"}</div>
                <div>&nbsp;</div>
                <div>{"export default function App() {"}</div>
                <div>{"  return <div>Hello</div>"}</div>
                <div>{"}"}</div>
              </div>
            </div>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={30}>
            <div className="flex flex-col h-full">
              <div className="p-2 border-b bg-muted/30">
                <span className="text-xs text-muted-foreground">Terminal</span>
              </div>
              <div className="p-4 font-mono text-xs text-muted-foreground">
                <div>$ npm run dev</div>
                <div className="text-green-500">Ready on http://localhost:3000</div>
              </div>
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={20} minSize={12}>
        <div className="flex flex-col h-full border-l">
          <div className="p-2 border-b">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Outline</span>
          </div>
          <div className="p-2 text-xs text-muted-foreground">No symbols found.</div>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  ),
}
