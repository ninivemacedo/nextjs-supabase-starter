import type { Meta, StoryObj } from "@storybook/nextjs"

import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress"

const meta = {
  title: "UI/Progress",
  component: Progress,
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
    value: {
      control: { type: "range", min: 0, max: 100, step: 1 },
      description: "Progress value from 0 to 100",
    },
  },
} satisfies Meta<typeof Progress>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    value: 33,
  },
}

export const Empty: Story = {
  args: {
    value: 0,
  },
}

export const Quarter: Story = {
  args: {
    value: 25,
  },
}

export const Half: Story = {
  args: {
    value: 50,
  },
}

export const ThreeQuarters: Story = {
  args: {
    value: 75,
  },
}

export const Complete: Story = {
  args: {
    value: 100,
  },
}

export const WithLabel: Story = {
  render: () => (
    <Progress value={60}>
      <ProgressLabel>Loading assets</ProgressLabel>
    </Progress>
  ),
}

export const WithLabelAndValue: Story = {
  render: () => (
    <Progress value={42}>
      <ProgressLabel>Uploading files</ProgressLabel>
      <ProgressValue />
    </Progress>
  ),
}

export const AllSteps: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div>
        <p className="mb-1 text-xs text-muted-foreground">0%</p>
        <Progress value={0} />
      </div>
      <div>
        <p className="mb-1 text-xs text-muted-foreground">25%</p>
        <Progress value={25} />
      </div>
      <div>
        <p className="mb-1 text-xs text-muted-foreground">50%</p>
        <Progress value={50} />
      </div>
      <div>
        <p className="mb-1 text-xs text-muted-foreground">75%</p>
        <Progress value={75} />
      </div>
      <div>
        <p className="mb-1 text-xs text-muted-foreground">100%</p>
        <Progress value={100} />
      </div>
    </div>
  ),
}
