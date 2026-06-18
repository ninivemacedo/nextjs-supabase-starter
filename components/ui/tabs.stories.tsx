import type { Meta, StoryObj } from "@storybook/nextjs"
import { expect, userEvent, within } from "storybook/test"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const meta = {
  title: "UI/Tabs",
  component: Tabs,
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
} satisfies Meta<typeof Tabs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Tabs defaultValue="account">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        <p className="py-4 text-sm text-muted-foreground">
          Manage your account information and preferences.
        </p>
      </TabsContent>
      <TabsContent value="password">
        <p className="py-4 text-sm text-muted-foreground">
          Change your password and security settings.
        </p>
      </TabsContent>
      <TabsContent value="settings">
        <p className="py-4 text-sm text-muted-foreground">
          Configure application-wide settings.
        </p>
      </TabsContent>
    </Tabs>
  ),
}

export const LineVariant: Story = {
  render: () => (
    <Tabs defaultValue="overview">
      <TabsList variant="line">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="analytics">Analytics</TabsTrigger>
        <TabsTrigger value="reports">Reports</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        <p className="py-4 text-sm text-muted-foreground">
          Overview of your dashboard metrics.
        </p>
      </TabsContent>
      <TabsContent value="analytics">
        <p className="py-4 text-sm text-muted-foreground">
          Detailed analytics and insights.
        </p>
      </TabsContent>
      <TabsContent value="reports">
        <p className="py-4 text-sm text-muted-foreground">
          Generated reports and exports.
        </p>
      </TabsContent>
    </Tabs>
  ),
}

export const WithDisabledTab: Story = {
  render: () => (
    <Tabs defaultValue="active">
      <TabsList>
        <TabsTrigger value="active">Active</TabsTrigger>
        <TabsTrigger value="disabled" disabled>
          Disabled
        </TabsTrigger>
        <TabsTrigger value="another">Another</TabsTrigger>
      </TabsList>
      <TabsContent value="active">
        <p className="py-4 text-sm text-muted-foreground">Active tab content.</p>
      </TabsContent>
      <TabsContent value="another">
        <p className="py-4 text-sm text-muted-foreground">Another tab content.</p>
      </TabsContent>
    </Tabs>
  ),
}

export const TabChange: Story = {
  render: () => (
    <Tabs defaultValue="tab1">
      <TabsList>
        <TabsTrigger value="tab1">Tab 1</TabsTrigger>
        <TabsTrigger value="tab2">Tab 2</TabsTrigger>
        <TabsTrigger value="tab3">Tab 3</TabsTrigger>
      </TabsList>
      <TabsContent value="tab1">
        <p className="py-4 text-sm text-muted-foreground">Content of Tab 1.</p>
      </TabsContent>
      <TabsContent value="tab2">
        <p className="py-4 text-sm text-muted-foreground">Content of Tab 2.</p>
      </TabsContent>
      <TabsContent value="tab3">
        <p className="py-4 text-sm text-muted-foreground">Content of Tab 3.</p>
      </TabsContent>
    </Tabs>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const tab2 = canvas.getByRole("tab", { name: "Tab 2" })
    await userEvent.click(tab2)
    await expect(tab2).toHaveAttribute("aria-selected", "true")
    const panel = canvas.getByRole("tabpanel")
    await expect(panel).toHaveTextContent("Content of Tab 2.")
  },
}
