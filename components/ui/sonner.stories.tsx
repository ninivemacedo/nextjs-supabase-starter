import type { Meta, StoryObj } from "@storybook/nextjs"
import { userEvent, within } from "storybook/test"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Toaster } from "@/components/ui/sonner"

// Sonner works as a Toaster (provider) + toast() function calls.
// Each story renders a Toaster and a Button that triggers the toast type.
// The Toaster must be present in the render tree to display toasts.

const meta = {
  title: "UI/Sonner",
  component: Toaster,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <>
        <Toaster position="bottom-center" />
        <Story />
      </>
    ),
  ],
} satisfies Meta<typeof Toaster>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Button
      variant="outline"
      onClick={() => toast("Event has been created.")}
    >
      Show toast
    </Button>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const button = canvas.getByRole("button", { name: "Show toast" })
    await userEvent.click(button)
  },
}

export const Success: Story = {
  render: () => (
    <Button
      variant="outline"
      onClick={() =>
        toast.success("Profile updated successfully.", {
          description: "Your changes have been saved.",
        })
      }
    >
      Show success
    </Button>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const button = canvas.getByRole("button", { name: "Show success" })
    await userEvent.click(button)
  },
}

export const Error: Story = {
  render: () => (
    <Button
      variant="outline"
      onClick={() =>
        toast.error("Something went wrong.", {
          description: "Please try again later or contact support.",
        })
      }
    >
      Show error
    </Button>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const button = canvas.getByRole("button", { name: "Show error" })
    await userEvent.click(button)
  },
}

export const Warning: Story = {
  render: () => (
    <Button
      variant="outline"
      onClick={() =>
        toast.warning("Subscription expiring soon.", {
          description: "Your plan expires in 3 days. Renew to avoid interruption.",
        })
      }
    >
      Show warning
    </Button>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const button = canvas.getByRole("button", { name: "Show warning" })
    await userEvent.click(button)
  },
}

export const Info: Story = {
  render: () => (
    <Button
      variant="outline"
      onClick={() =>
        toast.info("New version available.", {
          description: "Refresh the page to get the latest updates.",
        })
      }
    >
      Show info
    </Button>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const button = canvas.getByRole("button", { name: "Show info" })
    await userEvent.click(button)
  },
}

export const WithAction: Story = {
  render: () => (
    <Button
      variant="outline"
      onClick={() =>
        toast("Message sent.", {
          description: "Your message has been sent to the team.",
          action: {
            label: "Undo",
            onClick: () => toast("Message unsent."),
          },
        })
      }
    >
      Show with action
    </Button>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const button = canvas.getByRole("button", { name: "Show with action" })
    await userEvent.click(button)
  },
}

export const WithPromise: Story = {
  render: () => (
    <Button
      variant="outline"
      onClick={() => {
        const promise = new Promise<{ name: string }>((resolve) =>
          setTimeout(() => resolve({ name: "Sonner" }), 2000)
        )
        toast.promise(promise, {
          loading: "Loading...",
          success: (data) => `${data.name} loaded successfully!`,
          error: "Error loading data.",
        })
      }}
    >
      Show promise toast
    </Button>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const button = canvas.getByRole("button", { name: "Show promise toast" })
    await userEvent.click(button)
  },
}

export const AllTypes: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Button
        size="sm"
        variant="outline"
        onClick={() => toast("Default toast")}
      >
        Default
      </Button>
      <Button
        size="sm"
        variant="outline"
        onClick={() => toast.success("Success!")}
      >
        Success
      </Button>
      <Button
        size="sm"
        variant="outline"
        onClick={() => toast.error("Error!")}
      >
        Error
      </Button>
      <Button
        size="sm"
        variant="outline"
        onClick={() => toast.warning("Warning!")}
      >
        Warning
      </Button>
      <Button
        size="sm"
        variant="outline"
        onClick={() => toast.info("Info!")}
      >
        Info
      </Button>
    </div>
  ),
}
