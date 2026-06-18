import type { Meta, StoryObj } from "@storybook/react"
import { screen, userEvent, within, expect } from "storybook/test"
import * as React from "react"
import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandSeparator,
  CommandShortcut,
  CommandDialog,
} from "./command"
import { Button } from "./button"
import {
  SearchIcon,
  FileIcon,
  SettingsIcon,
  UserIcon,
  CreditCardIcon,
  LogOutIcon,
  CalendarIcon,
  SmileIcon,
  CalculatorIcon,
} from "lucide-react"

const meta = {
  title: "UI/Command",
  component: Command,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <div className="w-[380px]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Command>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Command className="rounded-lg border shadow-md">
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem>
            <CalendarIcon />
            Calendar
          </CommandItem>
          <CommandItem>
            <SmileIcon />
            Search Emoji
          </CommandItem>
          <CommandItem>
            <CalculatorIcon />
            Calculator
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Settings">
          <CommandItem>
            <UserIcon />
            Profile
            <CommandShortcut>⌘P</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <CreditCardIcon />
            Billing
            <CommandShortcut>⌘B</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <SettingsIcon />
            Settings
            <CommandShortcut>⌘S</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
}

export const WithShortcuts: Story = {
  render: () => (
    <Command className="rounded-lg border shadow-md">
      <CommandInput placeholder="Search commands..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="File">
          <CommandItem>
            <FileIcon />
            New File
            <CommandShortcut>⌘N</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <FileIcon />
            Open File
            <CommandShortcut>⌘O</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <FileIcon />
            Save
            <CommandShortcut>⌘S</CommandShortcut>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Account">
          <CommandItem>
            <UserIcon />
            Profile
            <CommandShortcut>⌘P</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <SettingsIcon />
            Settings
            <CommandShortcut>⌘,</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <LogOutIcon />
            Log out
            <CommandShortcut>⇧⌘Q</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
}

export const EmptyState: Story = {
  render: () => (
    <Command className="rounded-lg border shadow-md">
      <CommandInput placeholder="Search..." defaultValue="xyznotfound" />
      <CommandList>
        <CommandEmpty>No results found for your search.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem>Calendar</CommandItem>
          <CommandItem>Settings</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
}

export const WithoutInput: Story = {
  render: () => (
    <Command className="rounded-lg border shadow-md">
      <CommandList>
        <CommandGroup heading="Recent">
          <CommandItem>
            <FileIcon />
            dashboard.tsx
          </CommandItem>
          <CommandItem>
            <FileIcon />
            button.tsx
          </CommandItem>
          <CommandItem>
            <FileIcon />
            sidebar.tsx
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Pinned">
          <CommandItem>
            <SettingsIcon />
            Settings
          </CommandItem>
          <CommandItem>
            <UserIcon />
            Profile
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
}

export const MultipleGroups: Story = {
  render: () => (
    <Command className="rounded-lg border shadow-md">
      <CommandInput placeholder="Search everything..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Pages">
          <CommandItem>Home</CommandItem>
          <CommandItem>Dashboard</CommandItem>
          <CommandItem>Analytics</CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Components">
          <CommandItem>Button</CommandItem>
          <CommandItem>Dialog</CommandItem>
          <CommandItem>Input</CommandItem>
          <CommandItem>Select</CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Actions">
          <CommandItem>
            <UserIcon />
            Invite Team Member
          </CommandItem>
          <CommandItem>
            <SettingsIcon />
            Configure Workspace
          </CommandItem>
          <CommandItem>
            <LogOutIcon />
            Sign Out
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
}

export const AsDialog: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false)

    React.useEffect(() => {
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
          e.preventDefault()
          setOpen((prev) => !prev)
        }
      }
      document.addEventListener("keydown", handleKeyDown)
      return () => document.removeEventListener("keydown", handleKeyDown)
    }, [])

    return (
      <>
        <Button
          variant="outline"
          className="text-muted-foreground"
          onClick={() => setOpen(true)}
        >
          <SearchIcon className="mr-2" />
          Search...
          <kbd className="ml-auto pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100">
            <span>⌘K</span>
          </kbd>
        </Button>
        <CommandDialog open={open} onOpenChange={setOpen}>
          <Command>
            <CommandInput placeholder="Type a command or search..." />
            <CommandList>
              <CommandEmpty>No results found.</CommandEmpty>
              <CommandGroup heading="Suggestions">
                <CommandItem onSelect={() => setOpen(false)}>
                  <CalendarIcon />
                  Calendar
                </CommandItem>
                <CommandItem onSelect={() => setOpen(false)}>
                  <SmileIcon />
                  Search Emoji
                </CommandItem>
                <CommandItem onSelect={() => setOpen(false)}>
                  <CalculatorIcon />
                  Calculator
                </CommandItem>
              </CommandGroup>
              <CommandSeparator />
              <CommandGroup heading="Settings">
                <CommandItem onSelect={() => setOpen(false)}>
                  <UserIcon />
                  Profile
                  <CommandShortcut>⌘P</CommandShortcut>
                </CommandItem>
                <CommandItem onSelect={() => setOpen(false)}>
                  <SettingsIcon />
                  Settings
                  <CommandShortcut>⌘S</CommandShortcut>
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </CommandDialog>
      </>
    )
  },
}

export const SearchInteraction: Story = {
  render: () => (
    <Command className="rounded-lg border shadow-md">
      <CommandInput placeholder="Type to filter..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Items">
          <CommandItem value="apple">Apple</CommandItem>
          <CommandItem value="banana">Banana</CommandItem>
          <CommandItem value="cherry">Cherry</CommandItem>
          <CommandItem value="date">Date</CommandItem>
          <CommandItem value="elderberry">Elderberry</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByPlaceholderText("Type to filter...")
    await expect(input).toBeInTheDocument()
    await userEvent.type(input, "ban")
    const banana = await canvas.findByText("Banana")
    await expect(banana).toBeVisible()
  },
}
