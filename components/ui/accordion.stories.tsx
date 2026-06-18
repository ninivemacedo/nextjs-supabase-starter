import type { Meta, StoryObj } from "@storybook/nextjs"
import { expect, userEvent, within } from "storybook/test"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const meta = {
  title: "UI/Accordion",
  component: Accordion,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <div className="w-96">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Accordion>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Accordion defaultValue={["item-1"]}>
      <AccordionItem value="item-1">
        <AccordionTrigger>What is this component?</AccordionTrigger>
        <AccordionContent>
          An accordion is a vertically stacked set of interactive headings that
          each reveal or hide an associated section of content.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>How do I use it?</AccordionTrigger>
        <AccordionContent>
          Wrap items inside an Accordion root. Each AccordionItem needs a unique
          value prop. Use defaultValue as an array of item values to open
          initially.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>Is it accessible?</AccordionTrigger>
        <AccordionContent>
          Yes. It follows the WAI-ARIA design pattern for accordion components,
          with full keyboard navigation support.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
}

export const AllClosed: Story = {
  render: () => (
    <Accordion>
      <AccordionItem value="item-1">
        <AccordionTrigger>First item</AccordionTrigger>
        <AccordionContent>
          This content is hidden by default. Click the trigger to expand.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Second item</AccordionTrigger>
        <AccordionContent>
          This content is also hidden. By default, only one item stays open at a
          time.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>Third item</AccordionTrigger>
        <AccordionContent>
          Click any trigger to expand its content. The others will collapse.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
}

export const MultipleExpanded: Story = {
  render: () => (
    <Accordion multiple defaultValue={["item-1", "item-3"]}>
      <AccordionItem value="item-1">
        <AccordionTrigger>First item (open)</AccordionTrigger>
        <AccordionContent>
          With multiple=true, multiple items can be open simultaneously. This
          item starts open.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Second item (closed)</AccordionTrigger>
        <AccordionContent>
          Click to open this item without closing the others.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>Third item (open)</AccordionTrigger>
        <AccordionContent>
          This item is also open by default, demonstrating multiple expansion.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
}

export const FAQ: Story = {
  render: () => (
    <Accordion>
      <AccordionItem value="faq-1">
        <AccordionTrigger>Is there a free plan?</AccordionTrigger>
        <AccordionContent>
          Yes! Our free plan includes up to 3 projects and 5 collaborators. You
          can upgrade at any time to unlock more features.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="faq-2">
        <AccordionTrigger>Can I cancel my subscription?</AccordionTrigger>
        <AccordionContent>
          Absolutely. You can cancel your subscription at any time from your
          account settings. You will retain access until the end of your billing
          period.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="faq-3">
        <AccordionTrigger>How does billing work?</AccordionTrigger>
        <AccordionContent>
          We charge monthly or annually, depending on your plan selection. All
          prices are in USD and invoices are sent to your registered email.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="faq-4">
        <AccordionTrigger>Do you offer refunds?</AccordionTrigger>
        <AccordionContent>
          We offer a 30-day money-back guarantee on all plans. Contact our
          support team within 30 days of your purchase if you are not satisfied.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
}

export const SingleItem: Story = {
  render: () => (
    <Accordion>
      <AccordionItem value="only">
        <AccordionTrigger>Click to expand</AccordionTrigger>
        <AccordionContent>
          This is the only item in this accordion.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
}

export const ExpandCollapseInteraction: Story = {
  render: () => (
    <Accordion>
      <AccordionItem value="item-1">
        <AccordionTrigger>Click me to expand</AccordionTrigger>
        <AccordionContent>
          The content is now visible after clicking the trigger.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Another item</AccordionTrigger>
        <AccordionContent>
          Opening this closes the first item in single mode.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    const triggers = canvas.getAllByRole("button")
    const firstTrigger = triggers[0]
    const secondTrigger = triggers[1]

    // Initially both items are closed
    await expect(firstTrigger).toHaveAttribute("aria-expanded", "false")
    await expect(secondTrigger).toHaveAttribute("aria-expanded", "false")

    // Click first trigger to expand
    await userEvent.click(firstTrigger)
    await expect(firstTrigger).toHaveAttribute("aria-expanded", "true")

    // Click second trigger — first should collapse (single mode default)
    await userEvent.click(secondTrigger)
    await expect(secondTrigger).toHaveAttribute("aria-expanded", "true")
    await expect(firstTrigger).toHaveAttribute("aria-expanded", "false")

    // Click second trigger again to collapse it
    await userEvent.click(secondTrigger)
    await expect(secondTrigger).toHaveAttribute("aria-expanded", "false")
  },
}
