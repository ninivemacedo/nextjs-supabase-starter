import type { Meta, StoryObj } from "@storybook/react"
import { screen, userEvent, within, expect } from "storybook/test"
import * as React from "react"
import {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxGroup,
  ComboboxLabel,
  ComboboxEmpty,
  ComboboxSeparator,
  ComboboxChips,
  ComboboxChip,
  ComboboxChipsInput,
  useComboboxAnchor,
} from "./combobox"

const meta = {
  title: "UI/Combobox",
  component: Combobox,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <div className="w-[280px]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Combobox>

export default meta
type Story = StoryObj<typeof meta>

const FRAMEWORKS = [
  { value: "next", label: "Next.js" },
  { value: "react", label: "React" },
  { value: "vue", label: "Vue" },
  { value: "svelte", label: "Svelte" },
  { value: "angular", label: "Angular" },
  { value: "solid", label: "SolidJS" },
]

const COUNTRIES = [
  { value: "br", label: "Brazil", group: "South America" },
  { value: "ar", label: "Argentina", group: "South America" },
  { value: "cl", label: "Chile", group: "South America" },
  { value: "us", label: "United States", group: "North America" },
  { value: "ca", label: "Canada", group: "North America" },
  { value: "mx", label: "Mexico", group: "North America" },
]

export const Default: Story = {
  render: () => (
    <Combobox>
      <ComboboxInput placeholder="Select framework..." />
      <ComboboxContent>
        <ComboboxList>
          <ComboboxEmpty>No framework found.</ComboboxEmpty>
          {FRAMEWORKS.map((fw) => (
            <ComboboxItem key={fw.value} value={fw.value}>
              {fw.label}
            </ComboboxItem>
          ))}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
}

export const WithDefaultValue: Story = {
  render: () => (
    <Combobox defaultValue="next">
      <ComboboxInput placeholder="Select framework..." />
      <ComboboxContent>
        <ComboboxList>
          <ComboboxEmpty>No framework found.</ComboboxEmpty>
          {FRAMEWORKS.map((fw) => (
            <ComboboxItem key={fw.value} value={fw.value}>
              {fw.label}
            </ComboboxItem>
          ))}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
}

export const WithClearButton: Story = {
  render: () => (
    <Combobox defaultValue="react">
      <ComboboxInput
        placeholder="Select framework..."
        showClear
      />
      <ComboboxContent>
        <ComboboxList>
          <ComboboxEmpty>No framework found.</ComboboxEmpty>
          {FRAMEWORKS.map((fw) => (
            <ComboboxItem key={fw.value} value={fw.value}>
              {fw.label}
            </ComboboxItem>
          ))}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
}

export const WithGroups: Story = {
  render: () => {
    const groups = COUNTRIES.reduce(
      (acc, country) => {
        if (!acc[country.group]) acc[country.group] = []
        acc[country.group].push(country)
        return acc
      },
      {} as Record<string, typeof COUNTRIES>
    )

    return (
      <Combobox>
        <ComboboxInput placeholder="Select country..." />
        <ComboboxContent>
          <ComboboxList>
            <ComboboxEmpty>No country found.</ComboboxEmpty>
            {Object.entries(groups).map(([groupName, countries], idx) => (
              <React.Fragment key={groupName}>
                {idx > 0 && <ComboboxSeparator />}
                <ComboboxGroup>
                  <ComboboxLabel>{groupName}</ComboboxLabel>
                  {countries.map((country) => (
                    <ComboboxItem key={country.value} value={country.value}>
                      {country.label}
                    </ComboboxItem>
                  ))}
                </ComboboxGroup>
              </React.Fragment>
            ))}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    )
  },
}

export const Disabled: Story = {
  render: () => (
    <Combobox disabled>
      <ComboboxInput placeholder="Select framework..." disabled />
      <ComboboxContent>
        <ComboboxList>
          <ComboboxEmpty>No framework found.</ComboboxEmpty>
          {FRAMEWORKS.map((fw) => (
            <ComboboxItem key={fw.value} value={fw.value}>
              {fw.label}
            </ComboboxItem>
          ))}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
}

export const MultipleSelection: Story = {
  render: () => {
    const anchorRef = useComboboxAnchor()

    return (
      <Combobox multiple defaultValue={["next", "react"]}>
        <ComboboxChips ref={anchorRef}>
          <ComboboxChip value="next">Next.js</ComboboxChip>
          <ComboboxChip value="react">React</ComboboxChip>
          <ComboboxChipsInput placeholder="Add framework..." />
        </ComboboxChips>
        <ComboboxContent anchor={anchorRef}>
          <ComboboxList>
            <ComboboxEmpty>No framework found.</ComboboxEmpty>
            {FRAMEWORKS.map((fw) => (
              <ComboboxItem key={fw.value} value={fw.value}>
                {fw.label}
              </ComboboxItem>
            ))}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    )
  },
}

export const WithEmptyState: Story = {
  render: () => (
    <Combobox>
      <ComboboxInput placeholder="Type to search..." />
      <ComboboxContent>
        <ComboboxList>
          <ComboboxEmpty>
            No results found. Try a different search.
          </ComboboxEmpty>
          <ComboboxItem value="existing">Existing Option</ComboboxItem>
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
}

export const OpenAndSelectInteraction: Story = {
  render: () => (
    <Combobox>
      <ComboboxInput placeholder="Select framework..." />
      <ComboboxContent>
        <ComboboxList>
          <ComboboxEmpty>No framework found.</ComboboxEmpty>
          {FRAMEWORKS.map((fw) => (
            <ComboboxItem key={fw.value} value={fw.value}>
              {fw.label}
            </ComboboxItem>
          ))}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByPlaceholderText("Select framework...")
    await userEvent.click(input)
    const nextItem = await screen.findByText("Next.js")
    await expect(nextItem).toBeVisible()
    await userEvent.click(nextItem)
    await expect(input).toHaveValue("Next.js")
  },
}
