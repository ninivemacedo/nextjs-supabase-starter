import type { Meta, StoryObj } from "@storybook/react"
import * as React from "react"
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  Area,
  AreaChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Pie,
  PieChart,
  Cell,
} from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
} from "./chart"

const meta = {
  title: "UI/Chart",
  component: ChartContainer,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
} satisfies Meta<typeof ChartContainer>

export default meta
type Story = StoryObj<typeof meta>

const monthlyData = [
  { month: "Jan", revenue: 4200, expenses: 2400 },
  { month: "Feb", revenue: 5800, expenses: 2800 },
  { month: "Mar", revenue: 4900, expenses: 3200 },
  { month: "Apr", revenue: 7200, expenses: 3600 },
  { month: "May", revenue: 6400, expenses: 2900 },
  { month: "Jun", revenue: 8100, expenses: 4200 },
]

const barConfig = {
  revenue: {
    label: "Revenue",
    color: "hsl(var(--chart-1))",
  },
  expenses: {
    label: "Expenses",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig

export const BarChartStory: Story = {
  name: "BarChart",
  args: {
    config: barConfig,
    children: (
      <BarChart data={monthlyData}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
        <Bar dataKey="expenses" fill="var(--color-expenses)" radius={4} />
      </BarChart>
    ),
  },
  render: (args) => (
    <ChartContainer config={args.config} className="h-[300px] w-full">
      <BarChart data={monthlyData}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
        <Bar dataKey="expenses" fill="var(--color-expenses)" radius={4} />
      </BarChart>
    </ChartContainer>
  ),
}

const lineData = [
  { month: "Jan", users: 1200, sessions: 3400 },
  { month: "Feb", users: 1900, sessions: 4200 },
  { month: "Mar", users: 1600, sessions: 3800 },
  { month: "Apr", users: 2400, sessions: 5600 },
  { month: "May", users: 2100, sessions: 5000 },
  { month: "Jun", users: 3200, sessions: 7200 },
]

const lineConfig = {
  users: {
    label: "Users",
    color: "hsl(var(--chart-1))",
  },
  sessions: {
    label: "Sessions",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig

export const LineChartStory: Story = {
  name: "LineChart",
  render: () => (
    <ChartContainer config={lineConfig} className="h-[300px] w-full">
      <LineChart data={lineData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" tickLine={false} axisLine={false} />
        <YAxis tickLine={false} axisLine={false} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Line
          type="monotone"
          dataKey="users"
          stroke="var(--color-users)"
          strokeWidth={2}
          dot={false}
        />
        <Line
          type="monotone"
          dataKey="sessions"
          stroke="var(--color-sessions)"
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ChartContainer>
  ),
}

const areaData = [
  { month: "Jan", signups: 400, churn: 100 },
  { month: "Feb", signups: 600, churn: 120 },
  { month: "Mar", signups: 550, churn: 90 },
  { month: "Apr", signups: 800, churn: 150 },
  { month: "May", signups: 750, churn: 130 },
  { month: "Jun", signups: 1000, churn: 180 },
]

const areaConfig = {
  signups: {
    label: "Sign-ups",
    color: "hsl(var(--chart-1))",
  },
  churn: {
    label: "Churn",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig

export const AreaChartStory: Story = {
  name: "AreaChart",
  render: () => (
    <ChartContainer config={areaConfig} className="h-[300px] w-full">
      <AreaChart data={areaData}>
        <defs>
          <linearGradient id="colorSignups" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="5%"
              stopColor="var(--color-signups)"
              stopOpacity={0.3}
            />
            <stop
              offset="95%"
              stopColor="var(--color-signups)"
              stopOpacity={0}
            />
          </linearGradient>
          <linearGradient id="colorChurn" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="5%"
              stopColor="var(--color-churn)"
              stopOpacity={0.3}
            />
            <stop
              offset="95%"
              stopColor="var(--color-churn)"
              stopOpacity={0}
            />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Area
          type="monotone"
          dataKey="signups"
          stroke="var(--color-signups)"
          strokeWidth={2}
          fill="url(#colorSignups)"
        />
        <Area
          type="monotone"
          dataKey="churn"
          stroke="var(--color-churn)"
          strokeWidth={2}
          fill="url(#colorChurn)"
        />
      </AreaChart>
    </ChartContainer>
  ),
}

const pieData = [
  { name: "Desktop", value: 540 },
  { name: "Mobile", value: 370 },
  { name: "Tablet", value: 90 },
]

const pieConfig = {
  Desktop: {
    label: "Desktop",
    color: "hsl(var(--chart-1))",
  },
  Mobile: {
    label: "Mobile",
    color: "hsl(var(--chart-2))",
  },
  Tablet: {
    label: "Tablet",
    color: "hsl(var(--chart-3))",
  },
} satisfies ChartConfig

const PIE_COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
]

export const PieChartStory: Story = {
  name: "PieChart",
  render: () => (
    <ChartContainer config={pieConfig} className="h-[300px] w-full">
      <PieChart>
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Pie
          data={pieData}
          cx="50%"
          cy="45%"
          outerRadius={100}
          dataKey="value"
          nameKey="name"
        >
          {pieData.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={PIE_COLORS[index % PIE_COLORS.length]}
            />
          ))}
        </Pie>
      </PieChart>
    </ChartContainer>
  ),
}

export const WithTooltipIndicators: Story = {
  render: () => (
    <div className="flex flex-col gap-8 w-full max-w-2xl">
      <div>
        <p className="text-sm font-medium mb-2 text-muted-foreground">
          Dot indicator (default)
        </p>
        <ChartContainer config={barConfig} className="h-[200px] w-full">
          <BarChart data={monthlyData}>
            <XAxis dataKey="month" tickLine={false} axisLine={false} />
            <ChartTooltip
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
            <Bar dataKey="expenses" fill="var(--color-expenses)" radius={4} />
          </BarChart>
        </ChartContainer>
      </div>
      <div>
        <p className="text-sm font-medium mb-2 text-muted-foreground">
          Line indicator
        </p>
        <ChartContainer config={lineConfig} className="h-[200px] w-full">
          <LineChart data={lineData}>
            <XAxis dataKey="month" tickLine={false} axisLine={false} />
            <ChartTooltip
              content={<ChartTooltipContent indicator="line" />}
            />
            <Line
              type="monotone"
              dataKey="users"
              stroke="var(--color-users)"
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="sessions"
              stroke="var(--color-sessions)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </div>
    </div>
  ),
  parameters: {
    layout: "padded",
  },
}
