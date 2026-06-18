import type { Meta, StoryObj } from "@storybook/nextjs"

import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "@/components/ui/native-select"

const meta = {
  title: "UI/NativeSelect",
  component: NativeSelect,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <div className="w-56">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    size: {
      control: "select",
      options: ["default", "sm"],
    },
    disabled: {
      control: "boolean",
    },
  },
} satisfies Meta<typeof NativeSelect>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <NativeSelect {...args}>
      <NativeSelectOption value="">Select an option...</NativeSelectOption>
      <NativeSelectOption value="apple">Apple</NativeSelectOption>
      <NativeSelectOption value="banana">Banana</NativeSelectOption>
      <NativeSelectOption value="cherry">Cherry</NativeSelectOption>
    </NativeSelect>
  ),
}

export const WithSelectedValue: Story = {
  render: () => (
    <NativeSelect defaultValue="banana">
      <NativeSelectOption value="apple">Apple</NativeSelectOption>
      <NativeSelectOption value="banana">Banana</NativeSelectOption>
      <NativeSelectOption value="cherry">Cherry</NativeSelectOption>
    </NativeSelect>
  ),
}

export const WithOptGroups: Story = {
  render: () => (
    <NativeSelect defaultValue="">
      <NativeSelectOption value="">Select a fruit or vegetable</NativeSelectOption>
      <NativeSelectOptGroup label="Fruits">
        <NativeSelectOption value="apple">Apple</NativeSelectOption>
        <NativeSelectOption value="banana">Banana</NativeSelectOption>
        <NativeSelectOption value="mango">Mango</NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOptGroup label="Vegetables">
        <NativeSelectOption value="carrot">Carrot</NativeSelectOption>
        <NativeSelectOption value="broccoli">Broccoli</NativeSelectOption>
        <NativeSelectOption value="spinach">Spinach</NativeSelectOption>
      </NativeSelectOptGroup>
    </NativeSelect>
  ),
}

export const SmallSize: Story = {
  render: () => (
    <NativeSelect size="sm">
      <NativeSelectOption value="">Select...</NativeSelectOption>
      <NativeSelectOption value="option1">Option 1</NativeSelectOption>
      <NativeSelectOption value="option2">Option 2</NativeSelectOption>
      <NativeSelectOption value="option3">Option 3</NativeSelectOption>
    </NativeSelect>
  ),
}

export const Disabled: Story = {
  render: () => (
    <NativeSelect disabled defaultValue="banana">
      <NativeSelectOption value="apple">Apple</NativeSelectOption>
      <NativeSelectOption value="banana">Banana</NativeSelectOption>
      <NativeSelectOption value="cherry">Cherry</NativeSelectOption>
    </NativeSelect>
  ),
}

export const WithDisabledOption: Story = {
  render: () => (
    <NativeSelect defaultValue="">
      <NativeSelectOption value="">Select a country</NativeSelectOption>
      <NativeSelectOption value="br">Brazil</NativeSelectOption>
      <NativeSelectOption value="us">United States</NativeSelectOption>
      <NativeSelectOption value="na" disabled>
        Not available
      </NativeSelectOption>
      <NativeSelectOption value="pt">Portugal</NativeSelectOption>
    </NativeSelect>
  ),
}

export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <span className="text-xs text-muted-foreground">Default</span>
        <NativeSelect>
          <NativeSelectOption value="1">Option 1</NativeSelectOption>
          <NativeSelectOption value="2">Option 2</NativeSelectOption>
        </NativeSelect>
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-xs text-muted-foreground">Small</span>
        <NativeSelect size="sm">
          <NativeSelectOption value="1">Option 1</NativeSelectOption>
          <NativeSelectOption value="2">Option 2</NativeSelectOption>
        </NativeSelect>
      </div>
    </div>
  ),
}

export const CountryList: Story = {
  render: () => (
    <NativeSelect aria-label="Country">
      <NativeSelectOption value="">Select a country</NativeSelectOption>
      <NativeSelectOptGroup label="Americas">
        <NativeSelectOption value="br">Brazil</NativeSelectOption>
        <NativeSelectOption value="ca">Canada</NativeSelectOption>
        <NativeSelectOption value="mx">Mexico</NativeSelectOption>
        <NativeSelectOption value="us">United States</NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOptGroup label="Europe">
        <NativeSelectOption value="de">Germany</NativeSelectOption>
        <NativeSelectOption value="fr">France</NativeSelectOption>
        <NativeSelectOption value="pt">Portugal</NativeSelectOption>
        <NativeSelectOption value="es">Spain</NativeSelectOption>
      </NativeSelectOptGroup>
    </NativeSelect>
  ),
}
