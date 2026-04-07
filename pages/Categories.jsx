import BudgetProgress from "../components/BudgetProgress";
import { Button, Card, CardBody, CardHeader, Chip, Input, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, Pagination, Select, SelectItem, Switch, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Tooltip } from "@heroui/react";
import React, { useMemo, useState } from "react";

export default function Categories() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [parent, setParent] = useState("");
  const [isActive, setIsActive] = useState(true);
  const parents = ["—", "Bills", "Food", "Transport", "Shopping"];
  const [page, setPage] = useState(1);
  const per = 5;
  const rows = [
    { name: "Groceries", parent: "Food", active: true },
    { name: "Dining Out", parent: "Food", active: true },
    { name: "Transport", parent: "", active: true },
    { name: "Shopping", parent: "", active: true },
    { name: "Health", parent: "", active: true },
    { name: "Subscriptions", parent: "Bills", active: false },
    { name: "Utilities", parent: "Bills", active: true },
    { name: "Education", parent: "", active: false },
  ];
  const pages = Math.ceil(rows.length / per);
  const paged = useMemo(() => rows.slice((page - 1) * per, (page - 1) * per + per), [rows, page]);

  function handleCreate(onClose) {
    onClose();
    setName("");
    setParent("");
    setIsActive(true);
  }

  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
        <section>
          <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
            <CardHeader className="p-4 pb-0 flex items-center justify-between">
              <h1 className="text-[var(--color-text)] text-lg font-semibold">Categories</h1>
              <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={() => setOpen(true)}>Add Category</Button>
            </CardHeader>
            <CardBody className="p-4 pt-2">
              <p className="text-[var(--color-text)]/80 text-sm">Create, edit, and organize your expense categories.</p>
            </CardBody>
          </Card>
        </section>

        <Modal isOpen={open} onOpenChange={setOpen}>
          <ModalContent className="bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border)]">
            {(onClose) => (
              <>
                <ModalHeader className="text-[var(--color-text)]">New category</ModalHeader>
                <ModalBody className="grid grid-cols-1 gap-3">
                  <Input label="Name" value={name} onValueChange={setName} placeholder="e.g., Education" classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
                  <Select label="Parent (optional)" selectedKeys={parent ? [parent] : []} onSelectionChange={(keys) => setParent(Array.from(keys)[0] || "")} classNames={{ trigger: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12", popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl", label: "text-[var(--color-text)]" }}>
                    {parents.map((p) => (
                      <SelectItem key={p} className="text-[var(--color-text)]">{p}</SelectItem>
                    ))}
                  </Select>
                  <Switch isSelected={isActive} onValueChange={setIsActive} size="sm" classNames={{ thumb: "text-[var(--color-text)]" }}>
                    <span className="text-[var(--color-text)] text-sm">Active</span>
                  </Switch>
                </ModalBody>
                <ModalFooter>
                  <Button variant="light" className="rounded-xl text-[var(--color-text)]" onPress={onClose}>Cancel</Button>
                  <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={() => handleCreate(onClose)}>Create</Button>
                </ModalFooter>
              </>
            )}
          </ModalContent>
        </Modal>

        <section>
          <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
            <CardBody className="p-0">
              <Table aria-label="Categories table" className="rounded-2xl overflow-hidden" classNames={{ th: "text-[var(--color-text)] text-xs", td: "text-[var(--color-text)] text-sm" }}>
                <TableHeader>
                  <TableColumn className="text-[var(--color-text)]">NAME</TableColumn>
                  <TableColumn className="text-[var(--color-text)]">PARENT</TableColumn>
                  <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
                  <TableColumn className="text-[var(--color-text)]">ACTIONS</TableColumn>
                </TableHeader>
                <TableBody>
                  {paged.map((c, idx) => (
                    <TableRow key={`cat-${idx}`}>
                      <TableCell className="text-[var(--color-text)]">{c.name}</TableCell>
                      <TableCell className="text-[var(--color-text)]/80">{c.parent || "—"}</TableCell>
                      <TableCell>
                        <Chip size="sm" className={`rounded-xl ${c.active ? "bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]" : "bg-[var(--color-border)]/50 text-[var(--color-text)]/70"}`}>{c.active ? "Active" : "Inactive"}</Chip>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Tooltip content="Edit"><Button size="sm" variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Edit</Button></Tooltip>
                          <Tooltip content="Delete"><Button size="sm" variant="flat" className="rounded-xl bg-[var(--color-accent)]/15 text-[var(--color-accent)]">Delete</Button></Tooltip>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <div className="flex items-center justify-between px-4 py-3 border-t border-[var(--color-border)]">
                <p className="text-xs text-[var(--color-text)]/70">Page {page} of {pages}</p>
                <Pagination page={page} total={pages} onChange={setPage} />
              </div>
            </CardBody>
          </Card>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <BudgetProgress label="Groceries" value={230} max={400} status="On track" statusColor="success" />
          <BudgetProgress label="Transport" value={120} max={150} status="Near limit" statusColor="warning" />
          <BudgetProgress label="Dining Out" value={310} max={300} status="Over" statusColor="danger" />
        </section>
      </div>
    </div>
  );
}
