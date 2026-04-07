import BudgetProgress from "../components/BudgetProgress";
import ExpenseTable from "../components/ExpenseTable";
import { Badge, Button, Card, CardBody, CardHeader, Chip, Image, Input, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, Progress, Select, SelectItem, Switch, Textarea, Tooltip } from "@heroui/react";
import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Landing() {
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("");
    const [date, setDate] = useState("");
    const [account, setAccount] = useState("");
    const [note, setNote] = useState("");
    const [recurring, setRecurring] = useState(false);
    const [open, setOpen] = useState(false);
    const defaultCategories = ["Food", "Transport", "Utilities", "Shopping", "Health", "Travel"];
    function handleSubmit() {
      // In a real app, submit to API then close modal
      setOpen(false);
      setAmount(""); setCategory(""); setDate(""); setAccount(""); setNote(""); setRecurring(false);
    }
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] p-6 md:p-10">
      <div className="absolute inset-0 opacity-20" aria-hidden="true" />
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
      <div className="space-y-4">
      <Badge color="secondary" className="rounded-xl bg-[var(--color-background)]/20 text-[var(--color-text)] w-fit">Expense Tracker System</Badge>
      <h1 className="text-3xl md:text-5xl font-extrabold leading-tight text-[var(--color-text)]">Track your spending with clarity</h1>
      <p className="text-[var(--color-text)]/90 text-sm md:text-base max-w-xl">Stay on top of your budget, log expenses in seconds, and visualize where your money goes. Built for speed, clarity, and confidence.</p>
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
      <Link to="/add-expense">
      <Button size="md" className="rounded-xl bg-[var(--color-background)] text-[var(--color-primary)] font-semibold px-6">Add an expense</Button>
      </Link>
      <Link to="/reports">
      <Button size="md" variant="bordered" className="rounded-xl border-[var(--color-text)] text-[var(--color-text)] px-6">View reports</Button>
      </Link>
      </div>
      <div className="flex gap-4 pt-4">
      <Tooltip content="Budget status at a glance">
      <Card className="bg-[var(--color-background)]/20 border border-[var(--color-border)] rounded-2xl p-3">
      <CardBody className="p-2">
      <p className="text-xs text-[var(--color-text)]/80">Budgets</p>
      <p className="text-[var(--color-text)] font-semibold">$2,350 / $3,000</p>
      </CardBody>
      </Card>
      </Tooltip>
      <Tooltip content="Recent expenses">
      <Card className="bg-[var(--color-background)]/20 border border-[var(--color-border)] rounded-2xl p-3">
      <CardBody className="p-2">
      <p className="text-xs text-[var(--color-text)]/80">This week</p>
      <p className="text-[var(--color-text)] font-semibold">12 expenses</p>
      </CardBody>
      </Card>
      </Tooltip>
      </div>
      </div>
      <Card className="bg-[var(--color-background)]/30 border border-[var(--color-border)] rounded-2xl shadow-primary">
      <CardHeader className="p-4 pb-0">
      <p className="text-sm text-[var(--color-text)]/80">Preview</p>
      </CardHeader>
      <CardBody className="p-4 grid grid-cols-2 gap-3">
      {/* Image mosaic */}
      <Image removeWrapper src="https://pixabay.com/get/g90dee8a6ee54969a2fd7a2b8c9fb0253eb721f5643452142a19abeff01bf7010bd0330c35a5acafca97cc4f497b2a8c0add7808930f41b62cfa3562e19638864_640.jpg" alt="budgeting" className="rounded-xl h-28 object-cover" />
      <Image removeWrapper src="https://pixabay.com/get/g6587552e3d9773b6bfca4ebdffa9cbecfcc208456e421ed5cbc01bb13a8e4f25c8935a5a3e737b370e842c18bed83c6e912ba0076b1ce81bf5188c829f7a2f91_640.jpg" alt="budgeting" className="rounded-xl h-28 object-cover" />
      <Image removeWrapper src="https://pixabay.com/get/gbe4525c52ff8823b53dd81a9c1de4289f8fd56583255113e584d907b5af537a3c657da37e3ce18d11aac6061d38f49a2d15ca59aeb8e9a83f03530845f62c6c4_640.jpg" alt="budgeting" className="rounded-xl h-28 object-cover" />
      <Image removeWrapper src="https://pixabay.com/get/g33479dac01ac9c883636806bd87957953a649367e7a190aa3d7eeb82933cf6237133e11aedbc93a2d4e46575247521aedaf285416ac627d462ff703f159357b0_640.jpg" alt="budgeting" className="rounded-xl h-28 object-cover" />
      </CardBody>
      </Card>
      </div>
      </section>
  <section>
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-4 pb-0 flex items-center justify-between">
      <div>
      <h2 className="text-[var(--color-text)] text-lg font-semibold">Quick Add Expense</h2>
      <p className="text-[var(--color-text)]/70 text-sm">Log an expense in seconds.</p>
      </div>
      {recurring && <Chip size="sm" className="rounded-xl bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]">Recurring</Chip>}
      </CardHeader>
      <CardBody className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
      <Input
      label="Amount"
      type="number"
      value={amount}
      onValueChange={setAmount}
      placeholder="0.00"
      classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }}
      startContent={<span className="text-[var(--color-text)] text-sm">$</span>}
      />
      <Select
      label="Category"
      selectedKeys={category ? [category] : []}
      onSelectionChange={(keys) => setCategory(Array.from(keys)[0] || "")}
      classNames={{ trigger: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12", popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl", label: "text-[var(--color-text)]" }}
      >
      {defaultCategories.map((c) => <SelectItem key={c} className="text-[var(--color-text)]">{c}</SelectItem>)}
      </Select>
      <Input
      label="Date"
      type="date"
      value={date}
      onValueChange={setDate}
      classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }}
      />
      <Input
      label="Account"
      value={account}
      onValueChange={setAccount}
      placeholder="e.g., Visa **** 1234"
      classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }}
      />
      <div className="md:col-span-2">
      <Textarea
      label="Notes"
      value={note}
      onValueChange={setNote}
      placeholder="Add an optional note"
      classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }}
      />
      </div>
      <div className="flex items-center justify-between md:col-span-2">
      <Switch isSelected={recurring} onValueChange={setRecurring} size="sm" classNames={{ thumb: "text-[var(--color-text)]" }}>
      <span className="text-[var(--color-text)] text-sm">Mark as recurring</span>
      </Switch>
      <Button onPress={() => setOpen(true)} className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Add expense</Button>
      </div>
      </CardBody>
      </Card>

      <Modal isOpen={open} onOpenChange={setOpen}>
      <ModalContent className="bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border)]">
      {(onClose) => (
      <>
      <ModalHeader className="text-[var(--color-text)]">Confirm expense</ModalHeader>
      <ModalBody>
      <p className="text-[var(--color-text)] text-sm">Add ${amount || '0.00'} to {category || 'Uncategorized'} on {date || 'today'}?</p>
      </ModalBody>
      <ModalFooter>
      <Button variant="light" onPress={onClose} className="rounded-xl text-[var(--color-text)]">Cancel</Button>
      <Button onPress={handleSubmit} className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Confirm</Button>
      </ModalFooter>
      </>
      )}
      </ModalContent>
      </Modal>
      </section>
  <>
      <div className="space-y-4">
      <h3 className="text-[var(--color-text)] text-base font-semibold">Budgets</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <BudgetProgress label="Groceries" value={230} max={400} status="On track" statusColor="success" />
      <BudgetProgress label="Transport" value={120} max={150} status="Near limit" statusColor="warning" />
      <BudgetProgress label="Dining Out" value={310} max={300} status="Over" statusColor="danger" />
      <BudgetProgress label="Utilities" value={95} max={200} status="On track" statusColor="success" />
      </div>
      <Button size="sm" variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)] w-fit">Manage budgets</Button>
      </div>

      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-4 pb-0 flex items-center justify-between">
      <h3 className="text-[var(--color-text)] text-base font-semibold">Spending vs Income</h3>
      <Chip size="sm" className="rounded-xl bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]">This month</Chip>
      </CardHeader>
      <CardBody className="p-4 space-y-4">
      <div>
      <div className="flex items-center justify-between mb-1">
      <p className="text-[var(--color-text)] text-sm">Spent</p>
      <p className="text-[var(--color-text)] text-sm">$1,240</p>
      </div>
      <Progress value={62} aria-label="Spent" classNames={{ indicator: "bg-[var(--color-accent)] rounded-xl", track: "bg-[var(--color-border)] rounded-xl" }} />
      </div>
      <div>
      <div className="flex items-center justify-between mb-1">
      <p className="text-[var(--color-text)] text-sm">Income</p>
      <p className="text-[var(--color-text)] text-sm">$2,600</p>
      </div>
      <Progress value={100} aria-label="Income" classNames={{ indicator: "bg-[var(--color-secondary)] rounded-xl", track: "bg-[var(--color-border)] rounded-xl" }} />
      </div>
      <div className="flex gap-3 pt-2">
      <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">View full report</Button>
      <Button size="sm" variant="bordered" className="rounded-xl border-[var(--color-text)] text-[var(--color-text)]">Export</Button>
      </div>
      </CardBody>
      </Card>
      </>
  <>
      <h3 className="text-[var(--color-text)] text-base font-semibold">Recent expenses</h3>
      <ExpenseTable data={[
      { date: "2026-04-01", category: "Groceries", amount: "$54.20", note: "Whole Foods" },
      { date: "2026-04-02", category: "Transport", amount: "$15.00", note: "Metro" },
      { date: "2026-04-03", category: "Dining Out", amount: "$32.10", note: "Sushi" },
      { date: "2026-04-04", category: "Health", amount: "$20.00", note: "Pharmacy" },
      { date: "2026-04-05", category: "Shopping", amount: "$85.39", note: "Clothes" },
      { date: "2026-04-06", category: "Utilities", amount: "$120.00", note: "Electricity" }
      ]} />
      </>
      </div>
    </div>
  );
}
