import BreadcrumbsTrail from "../components/BreadcrumbsTrail";
import ExpenseTable from "../components/ExpenseTable";
import FilterBar from "../components/FilterBar";
import StatCard from "../components/StatCard";
import { Button, Card, CardBody, CardHeader, Chip, Tab, Tabs } from "@heroui/react";
import React, { useState } from "react";

export default function Reports() {
    const [timeA, setTimeA] = useState('month');
    const [timeB, setTimeB] = useState('month');
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <>
      <BreadcrumbsTrail items={["Home", "Reports"]} />
      <FilterBar categories={["All", "Groceries", "Transport", "Dining Out", "Shopping", "Utilities", "Health"]} onApply={() => {}} />
      <Card className="bg-[var(--color-background)] border border-[var(--color-border)] rounded-2xl">
      <CardBody>
      <p className="text-[var(--color-text)]/80 text-sm">Use filters above to customize your report.</p>
      </CardBody>
      </Card>
      </>
  <>
      <StatCard title="Total Spent" value="$1,240" delta="+5%" deltaColor="danger" subtitle="vs last month" />
      <StatCard title="Total Income" value="$2,600" delta="+2%" deltaColor="success" subtitle="vs last month" />
      <StatCard title="Avg. Expense" value="$42.30" delta="-3%" deltaColor="success" subtitle="per day" />
      <StatCard title="Transactions" value="86" delta="+12" deltaColor="success" subtitle="this month" />
      </>
  <>
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-4 pb-0 flex items-center justify-between">
      <h3 className="text-[var(--color-text)] text-base font-semibold">Spending over time</h3>
      <Chip size="sm" className="rounded-xl bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]">Month</Chip>
      </CardHeader>
      <CardBody className="p-4">
      <Tabs selectedKey={timeA} onSelectionChange={setTimeA} classNames={{ tabList: "bg-[var(--color-background)] rounded-xl p-1", cursor: "bg-[var(--color-primary)] rounded-lg", tab: "rounded-lg text-[var(--color-text)]" }}>
      <Tab key="week" title="Week">
      <div className="h-56 rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] flex items-center justify-center">
      <p className="text-[var(--color-text)]/70 text-sm">Line chart (weekly)</p>
      </div>
      </Tab>
      <Tab key="month" title="Month">
      <div className="h-56 rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] flex items-center justify-center">
      <p className="text-[var(--color-text)]/70 text-sm">Line chart (monthly)</p>
      </div>
      </Tab>
      <Tab key="year" title="Year">
      <div className="h-56 rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] flex items-center justify-center">
      <p className="text-[var(--color-text)]/70 text-sm">Line chart (yearly)</p>
      </div>
      </Tab>
      </Tabs>
      </CardBody>
      </Card>

      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-4 pb-0 flex items-center justify-between">
      <h3 className="text-[var(--color-text)] text-base font-semibold">Category breakdown</h3>
      <Chip size="sm" className="rounded-xl bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]">Month</Chip>
      </CardHeader>
      <CardBody className="p-4">
      <Tabs selectedKey={timeB} onSelectionChange={setTimeB} classNames={{ tabList: "bg-[var(--color-background)] rounded-xl p-1", cursor: "bg-[var(--color-primary)] rounded-lg", tab: "rounded-lg text-[var(--color-text)]" }}>
      <Tab key="week" title="Week">
      <div className="h-56 rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] flex items-center justify-center">
      <p className="text-[var(--color-text)]/70 text-sm">Donut chart (weekly)</p>
      </div>
      </Tab>
      <Tab key="month" title="Month">
      <div className="h-56 rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] flex items-center justify-center">
      <p className="text-[var(--color-text)]/70 text-sm">Donut chart (monthly)</p>
      </div>
      </Tab>
      <Tab key="year" title="Year">
      <div className="h-56 rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] flex items-center justify-center">
      <p className="text-[var(--color-text)]/70 text-sm">Donut chart (yearly)</p>
      </div>
      </Tab>
      </Tabs>
      </CardBody>
      </Card>
      </>
  <>
      <h3 className="text-[var(--color-text)] text-base font-semibold">All transactions</h3>
      <ExpenseTable data={[
      { date: "2026-04-01", category: "Groceries", amount: "$54.20", note: "Whole Foods" },
      { date: "2026-04-01", category: "Utilities", amount: "$120.00", note: "Electricity" },
      { date: "2026-04-02", category: "Transport", amount: "$15.00", note: "Metro" },
      { date: "2026-04-03", category: "Dining Out", amount: "$32.10", note: "Sushi" },
      { date: "2026-04-03", category: "Shopping", amount: "$85.39", note: "Clothes" },
      { date: "2026-04-04", category: "Health", amount: "$20.00", note: "Pharmacy" },
      { date: "2026-04-05", category: "Groceries", amount: "$44.18", note: "Trader Joe's" },
      { date: "2026-04-06", category: "Transport", amount: "$22.50", note: "Rideshare" }
      ]} />
      </>
      </div>
    </div>
  );
}
