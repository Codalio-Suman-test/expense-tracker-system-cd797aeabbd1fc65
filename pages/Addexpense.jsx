import { Badge, Button, Card, CardBody, CardFooter, CardHeader, Chip, Input, Kbd, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, Select, SelectItem, Switch, Textarea, Tooltip } from "@heroui/react";
import React, { useState } from "react";

export default function Addexpense() {
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [category, setCategory] = useState("");
  const [account, setAccount] = useState("");
  const [note, setNote] = useState("");
  const [recurring, setRecurring] = useState(false);
  const [open, setOpen] = useState(false);

  const categories = ["Groceries", "Transport", "Dining Out", "Health", "Shopping", "Utilities"];
  const accounts = ["Cash", "Visa •••• 1234", "Mastercard •••• 9876", "Checking Account"];

  function resetForm() {
    setAmount("");
    setDate("");
    setCategory("");
    setAccount("");
    setNote("");
    setRecurring(false);
  }

  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <section className="lg:col-span-2">
            <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
              <CardHeader className="p-4 pb-0">
                <h1 className="text-[var(--color-text)] text-lg font-semibold">Expense details</h1>
              </CardHeader>
              <CardBody className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Amount"
                  type="number"
                  value={amount}
                  onValueChange={setAmount}
                  placeholder="0.00"
                  startContent={<span className="text-[var(--color-text)] text-sm">$</span>}
                  classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }}
                />
                <Input
                  label="Date"
                  type="date"
                  value={date}
                  onValueChange={setDate}
                  classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }}
                />
                <Select
                  label="Category"
                  selectedKeys={category ? [category] : []}
                  onSelectionChange={(keys) => setCategory(Array.from(keys)[0] || "")}
                  classNames={{ trigger: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12", popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl", label: "text-[var(--color-text)]" }}
                >
                  {categories.map((c) => (
                    <SelectItem key={c} className="text-[var(--color-text)]">{c}</SelectItem>
                  ))}
                </Select>
                <Select
                  label="Account"
                  selectedKeys={account ? [account] : []}
                  onSelectionChange={(keys) => setAccount(Array.from(keys)[0] || "")}
                  classNames={{ trigger: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12", popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl", label: "text-[var(--color-text)]" }}
                >
                  {accounts.map((a) => (
                    <SelectItem key={a} className="text-[var(--color-text)]">{a}</SelectItem>
                  ))}
                </Select>
                <div className="md:col-span-2">
                  <Textarea
                    label="Notes"
                    value={note}
                    onValueChange={setNote}
                    placeholder="Add an optional note"
                    classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }}
                  />
                </div>
                <div className="md:col-span-2 flex items-center justify-between">
                  <Switch isSelected={recurring} onValueChange={setRecurring} size="sm" classNames={{ thumb: "text-[var(--color-text)]" }}>
                    <span className="text-[var(--color-text)] text-sm">Recurring expense</span>
                  </Switch>
                  <div className="flex gap-3">
                    <Button variant="bordered" className="rounded-xl border-[var(--color-text)] text-[var(--color-text)]" onPress={resetForm}>Reset</Button>
                    <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={() => setOpen(true)}>Save expense</Button>
                  </div>
                </div>
              </CardBody>
            </Card>

            <section className="mt-6">
              <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
                <CardHeader className="p-4 pb-0 flex items-center justify-between">
                  <h3 className="text-[var(--color-text)] text-base font-semibold">Preview</h3>
                  <Badge content="Draft" color="warning" />
                </CardHeader>
                <CardBody className="p-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-[var(--color-text)]/70">Amount</p>
                    <p className="text-[var(--color-text)] font-medium">${amount || "0.00"}</p>
                  </div>
                  <div>
                    <p className="text-[var(--color-text)]/70">Category</p>
                    <p className="text-[var(--color-text)] font-medium">{category || "—"}</p>
                  </div>
                  <div>
                    <p className="text-[var(--color-text)]/70">Date</p>
                    <p className="text-[var(--color-text)] font-medium">{date || "—"}</p>
                  </div>
                  <div>
                    <p className="text-[var(--color-text)]/70">Account</p>
                    <p className="text-[var(--color-text)] font-medium">{account || "—"}</p>
                  </div>
                </CardBody>
              </Card>
            </section>
          </section>

          <aside className="lg:col-span-1 space-y-4">
            <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
              <CardHeader className="p-4 pb-0">
                <h2 className="text-[var(--color-text)] text-base font-semibold">Attachments</h2>
              </CardHeader>
              <CardBody className="p-4">
                <p className="text-[var(--color-text)]/80 text-sm mb-3">
                  Drag and drop files here or press <Kbd className="text-[var(--color-text)] bg-[var(--color-background)] border border-[var(--color-border)] rounded-md">Ctrl</Kbd> + <Kbd className="text-[var(--color-text)] bg-[var(--color-background)] border border-[var(--color-border)] rounded-md">U</Kbd> to upload.
                </p>
                <Chip className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">PNG, JPG, PDF up to 10MB</Chip>
              </CardBody>
            </Card>
            <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
              <CardHeader className="p-4 pb-0">
                <h2 className="text-[var(--color-text)] text-base font-semibold">Tips</h2>
              </CardHeader>
              <CardBody className="p-4 space-y-2">
                <p className="text-[var(--color-text)]/80 text-sm">• Use categories to better organize your spending.</p>
                <p className="text-[var(--color-text)]/80 text-sm">• Mark recurring expenses to auto-fill next month.</p>
              </CardBody>
            </Card>
          </aside>
        </div>

        <Modal isOpen={open} onOpenChange={setOpen}>
          <ModalContent className="bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border)]">
            {(onClose) => (
              <>
                <ModalHeader className="text-[var(--color-text)]">Save expense</ModalHeader>
                <ModalBody>
                  <p className="text-[var(--color-text)] text-sm">
                    Expense of ${amount || "0.00"} in {category || "Uncategorized"} on {date || "today"} will be saved.
                  </p>
                </ModalBody>
                <ModalFooter>
                  <Button variant="light" className="rounded-xl text-[var(--color-text)]" onPress={onClose}>Cancel</Button>
                  <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={() => { onClose(); resetForm(); }}>Confirm</Button>
                </ModalFooter>
              </>
            )}
          </ModalContent>
        </Modal>
      </div>
    </div>
  );
}
