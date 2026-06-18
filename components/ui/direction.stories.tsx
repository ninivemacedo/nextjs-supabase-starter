import type { Meta, StoryObj } from "@storybook/react"
import { DirectionProvider, useDirection } from "./direction"

const meta = {
  title: "UI/Direction",
  component: DirectionProvider,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    direction: {
      control: "select",
      options: ["ltr", "rtl"],
      description: "Text direction to apply to all children",
    },
  },
} satisfies Meta<typeof DirectionProvider>

export default meta
type Story = StoryObj<typeof meta>

function DirectionDisplay() {
  const direction = useDirection()
  return (
    <div className="flex flex-col gap-2 p-4 border rounded-lg min-w-64">
      <p className="text-sm text-muted-foreground">
        Current direction:{" "}
        <strong className="text-foreground">{direction ?? "unset"}</strong>
      </p>
      <p>This text respects the direction context.</p>
      <p>
        {direction === "rtl"
          ? "الاتجاه من اليمين إلى اليسار"
          : "Left-to-right direction"}
      </p>
    </div>
  )
}

export const LTR: Story = {
  render: () => (
    <DirectionProvider direction="ltr">
      <div dir="ltr">
        <DirectionDisplay />
      </div>
    </DirectionProvider>
  ),
}

export const RTL: Story = {
  render: () => (
    <DirectionProvider direction="rtl">
      <div dir="rtl">
        <DirectionDisplay />
      </div>
    </DirectionProvider>
  ),
}

export const LTRWithUI: Story = {
  render: () => (
    <DirectionProvider direction="ltr">
      <div dir="ltr" className="flex flex-col gap-2 p-4 border rounded-lg w-72">
        <h3 className="font-medium text-sm">LTR Layout</h3>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-primary flex-shrink-0" />
          <div className="flex flex-col">
            <span className="text-sm font-medium">User Name</span>
            <span className="text-xs text-muted-foreground">user@example.com</span>
          </div>
        </div>
        <nav className="flex gap-2">
          <a href="#" className="text-sm hover:underline">Home</a>
          <span className="text-muted-foreground">/</span>
          <a href="#" className="text-sm hover:underline">About</a>
          <span className="text-muted-foreground">/</span>
          <a href="#" className="text-sm text-muted-foreground">Contact</a>
        </nav>
      </div>
    </DirectionProvider>
  ),
}

export const RTLWithUI: Story = {
  render: () => (
    <DirectionProvider direction="rtl">
      <div dir="rtl" className="flex flex-col gap-2 p-4 border rounded-lg w-72">
        <h3 className="font-medium text-sm">RTL Layout (right-to-left)</h3>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-primary flex-shrink-0" />
          <div className="flex flex-col">
            <span className="text-sm font-medium">اسم المستخدم</span>
            <span className="text-xs text-muted-foreground">user@example.com</span>
          </div>
        </div>
        <nav className="flex gap-2">
          <a href="#" className="text-sm hover:underline">الرئيسية</a>
          <span className="text-muted-foreground">/</span>
          <a href="#" className="text-sm hover:underline">عنا</a>
          <span className="text-muted-foreground">/</span>
          <a href="#" className="text-sm text-muted-foreground">اتصل</a>
        </nav>
      </div>
    </DirectionProvider>
  ),
}

export const NestedProviders: Story = {
  render: () => (
    <div className="flex gap-6">
      <DirectionProvider direction="ltr">
        <div dir="ltr" className="p-4 border rounded-lg">
          <p className="text-xs text-muted-foreground mb-2">LTR context</p>
          <p className="text-sm">Hello, World!</p>
        </div>
      </DirectionProvider>
      <DirectionProvider direction="rtl">
        <div dir="rtl" className="p-4 border rounded-lg">
          <p className="text-xs text-muted-foreground mb-2">RTL context</p>
          <p className="text-sm">مرحباً بالعالم!</p>
        </div>
      </DirectionProvider>
    </div>
  ),
}
