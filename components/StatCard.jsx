
        import React from "react";
import { Card, CardHeader, CardBody, CardFooter, Chip, Tooltip, Button } from "@heroui/react";
        export default function StatCard({ title, value, subtitle, delta, deltaColor = 'success', hint, actionLabel }) {
        return (
            <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl shadow-primary hover:shadow-[var(--color-primary)]/20 transition-shadow">
    <CardHeader className="flex items-center justify-between p-4">
    <p className="text-sm font-medium text-[var(--color-text)]">{title}</p>
    {hint && (
    <Tooltip content={hint}>
    <Chip size="sm" variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Info</Chip>
    </Tooltip>
    )}
    </CardHeader>
    <CardBody className="px-4 pb-2 pt-0">
    <div className="flex items-end justify-between">
    <p className="text-3xl font-semibold text-[var(--color-text)]">{value}</p>
    {delta && (
    <Chip size="sm" color={deltaColor} variant="flat" className="rounded-xl">{delta}</Chip>
    )}
    </div>
    {subtitle && <p className="text-xs mt-2 text-[var(--color-text)]/70">{subtitle}</p>}
    </CardBody>
    {actionLabel && (
    <CardFooter className="p-4 pt-0">
    <Button size="sm" variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)] hover:bg-[var(--color-primary)]/20">{actionLabel}</Button>
    </CardFooter>
    )}
    </Card>
        );
        }
