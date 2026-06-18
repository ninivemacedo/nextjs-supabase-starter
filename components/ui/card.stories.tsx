import type { Meta, StoryObj } from "@storybook/nextjs"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const meta = {
  title: "UI/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    size: {
      control: "select",
      options: ["default", "sm"],
    },
  },
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    className: "w-80",
    children: (
      <>
        <CardHeader>
          <CardTitle>Card Title</CardTitle>
          <CardDescription>Card description with supporting text.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            This is the main content area of the card. Add any content here.
          </p>
        </CardContent>
        <CardFooter>
          <Button size="sm" variant="outline" className="ml-auto">
            Action
          </Button>
        </CardFooter>
      </>
    ),
  },
}

export const FullComposition: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Project Overview</CardTitle>
        <CardDescription>Track your project progress and status.</CardDescription>
        <CardAction>
          <Button size="sm" variant="outline">
            Edit
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">
          Everything is on track. 3 tasks remaining this sprint.
        </p>
      </CardContent>
      <CardFooter>
        <span className="text-xs text-muted-foreground">Updated 2 hours ago</span>
        <Button size="sm" className="ml-auto">
          View Details
        </Button>
      </CardFooter>
    </Card>
  ),
}

export const SmallSize: Story = {
  render: () => (
    <Card size="sm" className="w-72">
      <CardHeader>
        <CardTitle>Small Card</CardTitle>
        <CardDescription>Compact card with less spacing.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">Compact content area.</p>
      </CardContent>
    </Card>
  ),
}

export const HeaderOnly: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Simple Header Card</CardTitle>
        <CardDescription>A card with only a header section.</CardDescription>
      </CardHeader>
    </Card>
  ),
}

export const ContentOnly: Story = {
  render: () => (
    <Card className="w-80">
      <CardContent>
        <p className="text-muted-foreground">
          A card with only content — no header or footer.
        </p>
      </CardContent>
    </Card>
  ),
}
