import React, { useMemo } from "react";
import { Card, CardHeader, CardBody, Progress, Chip } from "@heroui/react";

export default function BudgetProgress({ label, value = 0, max = 100, status, statusColor = 'success', currency }) {
  const percent = useMemo(() => {
    if (!max || max === 0) return 0;
    return Math.min(100, Math.round((value / max) * 100));
  }, [value, max]);

  const valueLabel = `${Intl.NumberFormat(undefined, { style: 'currency', currency: currency || 'USD' }).format(value)} / ${Intl.NumberFormat(undefined, { style: 'currency', currency: currency || 'USD' }).format(max)}`;

  const statusColorClass = statusColor === 'warning'
    ? 'bg-[var(--color-accent)]/20 text-[var(--color-accent)]'
    : statusColor === 'danger'
    ? 'bg-[var(--color-accent)]/25 text-[var(--color-accent)]'
    : 'bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]';

  return (
    <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-4">
      <CardHeader className="pb-2 pt-1 flex items-center justify-between">
        <p className="text-sm font-medium text-[var(--color-text)]">{label}</p>
        {status && (
          <Chip size="sm" variant="flat" className={`rounded-xl ${statusColorClass}`}>{status}</Chip>
        )}
      </CardHeader>
      <CardBody className="pt-0">
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs text-[var(--color-text)]/70">{valueLabel}</p>
          <p className="text-xs text-[var(--color-text)]/70">{Math.round(percent)}%</p>
        </div>
        <Progress
          aria-label={`${label} progress`}
          value={percent}
          classNames={{
            indicator: "bg-[var(--color-primary)] rounded-xl",
            track: "bg-[var(--color-border)] rounded-xl"
          }}
        />
      </CardBody>
    </Card>
  );
}