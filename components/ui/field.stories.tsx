import type { Meta, StoryObj } from "@storybook/nextjs"

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldTitle,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

const meta = {
  title: "UI/Field",
  component: Field,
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
    orientation: {
      control: "select",
      options: ["vertical", "horizontal", "responsive"],
    },
  },
} satisfies Meta<typeof Field>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Field>
      <FieldLabel htmlFor="email-default">Email</FieldLabel>
      <Input id="email-default" type="email" placeholder="you@example.com" />
    </Field>
  ),
}

export const WithDescription: Story = {
  render: () => (
    <Field>
      <FieldLabel htmlFor="email-desc">Email address</FieldLabel>
      <Input id="email-desc" type="email" placeholder="you@example.com" />
      <FieldDescription>
        We will send a confirmation link to this address.
      </FieldDescription>
    </Field>
  ),
}

export const WithError: Story = {
  render: () => (
    <Field data-invalid="true">
      <FieldLabel htmlFor="email-error">Email address</FieldLabel>
      <Input
        id="email-error"
        type="email"
        defaultValue="notanemail"
        aria-invalid
      />
      <FieldError>Please enter a valid email address.</FieldError>
    </Field>
  ),
}

export const WithErrorFromErrors: Story = {
  render: () => (
    <Field data-invalid="true">
      <FieldLabel htmlFor="password-errors">Password</FieldLabel>
      <Input id="password-errors" type="password" aria-invalid />
      <FieldError
        errors={[
          { message: "Must be at least 8 characters" },
          { message: "Must contain a number" },
        ]}
      />
    </Field>
  ),
}

export const Horizontal: Story = {
  render: () => (
    <Field orientation="horizontal">
      <FieldTitle>Notifications</FieldTitle>
      <Input type="text" placeholder="Enter value" className="max-w-48" />
    </Field>
  ),
}

export const Disabled: Story = {
  render: () => (
    <Field data-disabled="true">
      <FieldLabel htmlFor="disabled-field">Username</FieldLabel>
      <Input id="disabled-field" type="text" placeholder="johndoe" disabled />
      <FieldDescription>Your public display name.</FieldDescription>
    </Field>
  ),
}
