import type { Meta, StoryObj } from "@storybook/react"
import * as React from "react"
import { Calendar } from "./calendar"

const meta = {
  title: "UI/Calendar",
  component: Calendar,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    captionLayout: {
      control: "select",
      options: ["label", "dropdown", "dropdown-months", "dropdown-years"],
    },
    showOutsideDays: {
      control: "boolean",
    },
    buttonVariant: {
      control: "select",
      options: ["default", "outline", "ghost", "secondary"],
    },
  },
} satisfies Meta<typeof Calendar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => <Calendar />,
}

export const WithSelectedDate: Story = {
  render: () => {
    const [date, setDate] = React.useState<Date | undefined>(new Date())
    return (
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
      />
    )
  },
}

export const DateRange: Story = {
  render: () => {
    const [range, setRange] = React.useState<{
      from?: Date
      to?: Date
    }>({
      from: new Date(2024, 0, 10),
      to: new Date(2024, 0, 20),
    })
    return (
      <Calendar
        mode="range"
        selected={range}
        onSelect={setRange}
      />
    )
  },
}

export const MultipleSelection: Story = {
  render: () => {
    const [dates, setDates] = React.useState<Date[]>([
      new Date(2024, 0, 5),
      new Date(2024, 0, 12),
      new Date(2024, 0, 19),
    ])
    return (
      <Calendar
        mode="multiple"
        selected={dates}
        onSelect={setDates}
      />
    )
  },
}

export const WithDropdownCaption: Story = {
  render: () => (
    <Calendar
      captionLayout="dropdown"
      fromYear={2020}
      toYear={2030}
    />
  ),
}

export const WithoutOutsideDays: Story = {
  render: () => (
    <Calendar showOutsideDays={false} />
  ),
}

export const TwoMonths: Story = {
  render: () => (
    <Calendar
      mode="range"
      numberOfMonths={2}
    />
  ),
  parameters: {
    layout: "padded",
  },
}

export const WithWeekNumbers: Story = {
  render: () => (
    <Calendar showWeekNumber />
  ),
}

export const WithDisabledDates: Story = {
  render: () => (
    <Calendar
      mode="single"
      disabled={(date) =>
        date < new Date() || date.getDay() === 0 || date.getDay() === 6
      }
    />
  ),
}
