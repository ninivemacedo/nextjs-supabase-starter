import type { Meta, StoryObj } from "@storybook/react"
import { AspectRatio } from "./aspect-ratio"

const meta = {
  title: "UI/AspectRatio",
  component: AspectRatio,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    ratio: {
      control: "number",
      description: "Width/height ratio (e.g. 16/9 = 1.777...)",
    },
  },
} satisfies Meta<typeof AspectRatio>

export default meta
type Story = StoryObj<typeof meta>

export const Ratio16x9: Story = {
  render: () => (
    <div className="w-80">
      <AspectRatio ratio={16 / 9} className="bg-muted rounded-lg overflow-hidden">
        <img
          src="https://placehold.co/640x360/e2e8f0/94a3b8?text=16:9"
          alt="16:9 placeholder"
          className="object-cover w-full h-full"
        />
      </AspectRatio>
    </div>
  ),
}

export const Ratio4x3: Story = {
  render: () => (
    <div className="w-80">
      <AspectRatio ratio={4 / 3} className="bg-muted rounded-lg overflow-hidden">
        <img
          src="https://placehold.co/640x480/e2e8f0/94a3b8?text=4:3"
          alt="4:3 placeholder"
          className="object-cover w-full h-full"
        />
      </AspectRatio>
    </div>
  ),
}

export const RatioSquare: Story = {
  render: () => (
    <div className="w-64">
      <AspectRatio ratio={1} className="bg-muted rounded-lg overflow-hidden">
        <img
          src="https://placehold.co/400x400/e2e8f0/94a3b8?text=1:1"
          alt="1:1 square placeholder"
          className="object-cover w-full h-full"
        />
      </AspectRatio>
    </div>
  ),
}

export const RatioPoster: Story = {
  render: () => (
    <div className="w-48">
      <AspectRatio ratio={2 / 3} className="bg-muted rounded-lg overflow-hidden">
        <img
          src="https://placehold.co/400x600/e2e8f0/94a3b8?text=2:3"
          alt="2:3 poster placeholder"
          className="object-cover w-full h-full"
        />
      </AspectRatio>
    </div>
  ),
}

export const AllRatios: Story = {
  render: () => (
    <div className="flex flex-col gap-6 w-80">
      {[
        { label: "16:9 (widescreen)", ratio: 16 / 9 },
        { label: "4:3 (standard)", ratio: 4 / 3 },
        { label: "1:1 (square)", ratio: 1 },
        { label: "9:16 (portrait)", ratio: 9 / 16 },
      ].map(({ label, ratio }) => (
        <div key={label} className="flex flex-col gap-1">
          <span className="text-xs text-muted-foreground">{label}</span>
          <AspectRatio ratio={ratio} className="bg-muted rounded-lg flex items-center justify-center">
            <span className="text-sm text-muted-foreground">{label}</span>
          </AspectRatio>
        </div>
      ))}
    </div>
  ),
}

export const WithContentOverlay: Story = {
  render: () => (
    <div className="w-80">
      <AspectRatio ratio={16 / 9} className="bg-muted rounded-lg overflow-hidden relative">
        <img
          src="https://placehold.co/640x360/1e293b/94a3b8?text=Background"
          alt="background"
          className="object-cover w-full h-full"
        />
        <div className="absolute inset-0 flex items-end p-4 bg-gradient-to-t from-black/60 to-transparent">
          <p className="text-white text-sm font-medium">Content overlay example</p>
        </div>
      </AspectRatio>
    </div>
  ),
}
