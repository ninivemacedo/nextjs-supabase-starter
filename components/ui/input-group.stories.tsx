import type { Meta, StoryObj } from "@storybook/nextjs"
import { AtSignIcon, LockIcon, SearchIcon, SendIcon } from "lucide-react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group"

const meta = {
  title: "UI/InputGroup",
  component: InputGroup,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <div className="w-72">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof InputGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <InputGroup>
      <InputGroupInput placeholder="Type something..." />
    </InputGroup>
  ),
}

export const WithInlineStartIcon: Story = {
  render: () => (
    <InputGroup>
      <InputGroupAddon align="inline-start">
        <InputGroupText>
          <SearchIcon />
        </InputGroupText>
      </InputGroupAddon>
      <InputGroupInput placeholder="Search..." />
    </InputGroup>
  ),
}

export const WithInlineEndText: Story = {
  render: () => (
    <InputGroup>
      <InputGroupInput placeholder="Enter amount" type="number" />
      <InputGroupAddon align="inline-end">
        <InputGroupText>USD</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  ),
}

export const WithBothAddons: Story = {
  render: () => (
    <InputGroup>
      <InputGroupAddon align="inline-start">
        <InputGroupText>
          <AtSignIcon />
        </InputGroupText>
      </InputGroupAddon>
      <InputGroupInput placeholder="username" />
      <InputGroupAddon align="inline-end">
        <InputGroupText>.com</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  ),
}

export const WithInlineButton: Story = {
  render: () => (
    <InputGroup>
      <InputGroupInput placeholder="Enter your message" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton>
          <SendIcon />
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
}

export const WithStartButton: Story = {
  render: () => (
    <InputGroup>
      <InputGroupAddon align="inline-start">
        <InputGroupButton>
          <SearchIcon />
        </InputGroupButton>
      </InputGroupAddon>
      <InputGroupInput placeholder="Quick search..." />
    </InputGroup>
  ),
}

export const PasswordField: Story = {
  render: () => (
    <InputGroup>
      <InputGroupAddon align="inline-start">
        <InputGroupText>
          <LockIcon />
        </InputGroupText>
      </InputGroupAddon>
      <InputGroupInput type="password" placeholder="Password" />
    </InputGroup>
  ),
}

export const WithBlockStartLabel: Story = {
  render: () => (
    <InputGroup>
      <InputGroupAddon align="block-start" className="border-b">
        <InputGroupText>To</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput placeholder="recipient@email.com" />
    </InputGroup>
  ),
}

export const WithBlockEndHint: Story = {
  render: () => (
    <InputGroup>
      <InputGroupInput placeholder="Search..." />
      <InputGroupAddon align="block-end" className="border-t">
        <InputGroupText>Press Enter to confirm</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  ),
}

export const WithTextarea: Story = {
  render: () => (
    <InputGroup>
      <InputGroupAddon align="block-start" className="border-b">
        <InputGroupText>Message</InputGroupText>
      </InputGroupAddon>
      <InputGroupTextarea rows={4} placeholder="Type your message here..." />
    </InputGroup>
  ),
}

export const Disabled: Story = {
  render: () => (
    <InputGroup data-disabled="true">
      <InputGroupAddon align="inline-start">
        <InputGroupText>
          <SearchIcon />
        </InputGroupText>
      </InputGroupAddon>
      <InputGroupInput placeholder="Search..." disabled />
    </InputGroup>
  ),
}
