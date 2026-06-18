import type { Meta, StoryObj } from "@storybook/nextjs"

import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"

const meta = {
  title: "UI/HoverCard",
  component: HoverCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof HoverCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <HoverCard defaultOpen>
      <HoverCardTrigger
        className="cursor-pointer text-sm font-medium underline underline-offset-4 hover:text-foreground"
        render={<span />}
      >
        @janedoe
      </HoverCardTrigger>
      <HoverCardContent>
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-full bg-muted text-sm font-medium">
              JD
            </div>
            <div>
              <p className="text-sm font-medium leading-none">Jane Doe</p>
              <p className="text-xs text-muted-foreground">@janedoe</p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            Designer and developer. Building things on the web.
          </p>
          <p className="text-xs text-muted-foreground">Joined December 2021</p>
        </div>
      </HoverCardContent>
    </HoverCard>
  ),
}

export const WithAvatar: Story = {
  render: () => (
    <HoverCard defaultOpen>
      <HoverCardTrigger
        className="cursor-pointer text-sm font-medium underline underline-offset-4"
        render={<span />}
      >
        @acmecorp
      </HoverCardTrigger>
      <HoverCardContent side="right">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-md bg-primary text-sm font-bold text-primary-foreground">
              A
            </div>
            <div>
              <p className="text-sm font-medium">Acme Corp</p>
              <p className="text-xs text-muted-foreground">@acmecorp</p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            Building the future, one product at a time.
          </p>
          <div className="flex gap-3 text-xs text-muted-foreground">
            <span>
              <strong className="text-foreground">128</strong> Following
            </span>
            <span>
              <strong className="text-foreground">4.2k</strong> Followers
            </span>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  ),
}

export const SideLeft: Story = {
  render: () => (
    <div className="ml-80">
      <HoverCard defaultOpen>
        <HoverCardTrigger
          className="cursor-pointer text-sm font-medium underline underline-offset-4"
          render={<span />}
        >
          Hover me
        </HoverCardTrigger>
        <HoverCardContent side="left">
          <p className="text-sm font-medium">Left Positioned</p>
          <p className="text-xs text-muted-foreground">
            This card appears to the left of the trigger.
          </p>
        </HoverCardContent>
      </HoverCard>
    </div>
  ),
}

export const SideTop: Story = {
  render: () => (
    <div className="mt-32">
      <HoverCard defaultOpen>
        <HoverCardTrigger
          className="cursor-pointer text-sm font-medium underline underline-offset-4"
          render={<span />}
        >
          Hover me
        </HoverCardTrigger>
        <HoverCardContent side="top">
          <p className="text-sm font-medium">Top Positioned</p>
          <p className="text-xs text-muted-foreground">
            This card appears above the trigger.
          </p>
        </HoverCardContent>
      </HoverCard>
    </div>
  ),
}
