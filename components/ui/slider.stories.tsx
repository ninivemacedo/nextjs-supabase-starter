import type { Meta, StoryObj } from "@storybook/nextjs"

import { Slider } from "@/components/ui/slider"

const meta = {
  title: "UI/Slider",
  component: Slider,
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
    min: { control: { type: "number" } },
    max: { control: { type: "number" } },
    step: { control: { type: "number" } },
    disabled: { control: "boolean" },
    orientation: {
      control: "select",
      options: ["horizontal", "vertical"],
    },
  },
} satisfies Meta<typeof Slider>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    defaultValue: [50],
    min: 0,
    max: 100,
  },
}

export const WithValue: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium">Volume</span>
        <span className="text-muted-foreground">70%</span>
      </div>
      <Slider defaultValue={[70]} min={0} max={100} />
    </div>
  ),
}

export const RangeSlider: Story = {
  args: {
    defaultValue: [25, 75],
    min: 0,
    max: 100,
  },
}

export const WithSteps: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium">Step: 10</span>
      </div>
      <Slider defaultValue={[40]} min={0} max={100} step={10} />
    </div>
  ),
}

export const Disabled: Story = {
  args: {
    defaultValue: [60],
    min: 0,
    max: 100,
    disabled: true,
  },
}

export const MinValue: Story = {
  args: {
    defaultValue: [0],
    min: 0,
    max: 100,
  },
}

export const MaxValue: Story = {
  args: {
    defaultValue: [100],
    min: 0,
    max: 100,
  },
}

export const CustomRange: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium">Temperature</span>
        <span className="text-muted-foreground">18°C – 26°C</span>
      </div>
      <Slider defaultValue={[18, 26]} min={0} max={40} step={1} />
    </div>
  ),
}

export const Vertical: Story = {
  decorators: [
    (Story) => (
      <div className="h-48 w-fit">
        <Story />
      </div>
    ),
  ],
  args: {
    defaultValue: [50],
    min: 0,
    max: 100,
    orientation: "vertical",
  },
}

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-medium text-muted-foreground">Default</span>
        <Slider defaultValue={[50]} />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-xs font-medium text-muted-foreground">Range</span>
        <Slider defaultValue={[20, 80]} />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-xs font-medium text-muted-foreground">With steps (25)</span>
        <Slider defaultValue={[50]} step={25} />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-xs font-medium text-muted-foreground">Disabled</span>
        <Slider defaultValue={[50]} disabled />
      </div>
    </div>
  ),
}
