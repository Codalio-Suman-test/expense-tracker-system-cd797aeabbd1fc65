
        import React, { useState } from "react";
import { Input, Select, SelectItem, Button, Switch, Popover, PopoverTrigger, PopoverContent, Card, CardBody } from "@heroui/react";
        export default function FilterBar({ categories = [], onApply }) {
  const [kw, setKw] = useState("");
  const [category, setCategory] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [includeIncome, setIncludeIncome] = useState(false);

  function apply() {
  if (onApply) onApply({ kw, category, from, to, includeIncome });
  }
        return (
            <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
    <CardBody className="flex flex-col md:flex-row gap-3 p-4">
    <Input
    label="Search"
    value={kw}
    onValueChange={setKw}
    placeholder="Search..."
    classNames={{
    inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
    input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60",
    label: "text-[var(--color-text)]"
    }}
    />
    <Select
    label="Category"
    selectedKeys={category ? [category] : []}
    onSelectionChange={(keys) => setCategory(Array.from(keys)[0] || "")}
    classNames={{
    trigger: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12",
    popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl",
    label: "text-[var(--color-text)]"
    }}
    >
    {(categories || []).map((c) => (
    <SelectItem key={c} className="text-[var(--color-text)]">{c}</SelectItem>
    ))}
    </Select>
    <Input
    label="From"
    type="date"
    value={from}
    onValueChange={setFrom}
    classNames={{
    inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
    input: "text-[var(--color-text)]",
    label: "text-[var(--color-text)]"
    }}
    />
    <Input
    label="To"
    type="date"
    value={to}
    onValueChange={setTo}
    classNames={{
    inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
    input: "text-[var(--color-text)]",
    label: "text-[var(--color-text)]"
    }}
    />
    <div className="flex items-center gap-3 ml-auto">
    <Switch isSelected={includeIncome} onValueChange={setIncludeIncome} size="sm" classNames={{ thumb: "text-[var(--color-text)]" }}>
    <span className="text-[var(--color-text)] text-sm">Include income</span>
    </Switch>
    <Button onPress={apply} className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Apply</Button>
    </div>
    </CardBody>
    </Card>
        );
        }
