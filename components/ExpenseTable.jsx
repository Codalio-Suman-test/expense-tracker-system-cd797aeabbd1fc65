
        import React, { useMemo, useState } from "react";
import { Table, TableHeader, TableColumn, TableBody, TableRow, TableCell, Pagination, Tooltip, Button, Card, CardBody } from "@heroui/react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
        export default function ExpenseTable({ data }) {
  const [page, setPage] = useState(1);
  const rowsPerPage = 5;
  const totalPages = Math.max(1, Math.ceil((data?.length || 0) / rowsPerPage));

  const pagedData = useMemo(() => {
  const start = (page - 1) * rowsPerPage;
  return (data || []).slice(start, start + rowsPerPage);
  }, [data, page]);
        return (
            <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
    <CardBody className="p-0">
    <Table
    aria-label="Recent expenses"
    className="rounded-2xl overflow-hidden"
    classNames={{
    base: "bg-[var(--color-surface)]",
    th: "text-[var(--color-text)] text-xs",
    td: "text-[var(--color-text)] text-sm"
    }}
    >
    <TableHeader>
    <TableColumn className="text-[var(--color-text)]">DATE</TableColumn>
    <TableColumn className="text-[var(--color-text)]">CATEGORY</TableColumn>
    <TableColumn className="text-[var(--color-text)]">AMOUNT</TableColumn>
    <TableColumn className="text-[var(--color-text)]">NOTE</TableColumn>
    <TableColumn className="text-[var(--color-text)]">ACTIONS</TableColumn>
    </TableHeader>
    <TableBody>
    {pagedData.map((row, idx) => (
    <TableRow key={`exp-${idx}`}> 
    <TableCell className="text-[var(--color-text)]">{row.date}</TableCell>
    <TableCell className="text-[var(--color-text)]">{row.category}</TableCell>
    <TableCell className="text-[var(--color-text)]">{row.amount}</TableCell>
    <TableCell className="text-[var(--color-text)]/80">{row.note}</TableCell>
    <TableCell>
    <div className="flex gap-2">
    <Tooltip content="Edit">
    <Button size="sm" variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Edit</Button>
    </Tooltip>
    <Tooltip content="Delete">
    <Button size="sm" variant="flat" className="rounded-xl bg-[var(--color-accent)]/15 text-[var(--color-accent)]">Delete</Button>
    </Tooltip>
    </div>
    </TableCell>
    </TableRow>
    ))}
    </TableBody>
    </Table>
    <div className="flex items-center justify-between px-4 py-3 border-t border-[var(--color-border)]">
    <p className="text-xs text-[var(--color-text)]/70">Page {page} of {totalPages}</p>
    <Pagination page={page} total={totalPages} onChange={setPage} className="text-[var(--color-text)]" />
    </div>
    </CardBody>
    </Card>
        );
        }
