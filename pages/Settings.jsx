import { Avatar, Badge, Button, Card, CardBody, CardFooter, CardHeader, Chip, Input, Listbox, ListboxItem, Select, SelectItem, Switch, Tooltip, User } from "@heroui/react";
import React, { useState } from "react";

export default function Settings() {
    const [name, setName] = useState("Emma Miller");
    const [email, setEmail] = useState("emma@example.com");
    const [currency, setCurrency] = useState("USD");
    const [weekStart, setWeekStart] = useState("Mon");
    const [emailAlerts, setEmailAlerts] = useState(true);
    const [weeklySummary, setWeeklySummary] = useState(true);
    const [notif, setNotif] = useState({ spend: true, budget: true, weekly: false });
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <>
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-4 pb-0">
      <h2 className="text-[var(--color-text)] text-base font-semibold">Profile</h2>
      </CardHeader>
      <CardBody className="p-4 space-y-4">
      <div className="flex items-center gap-4">
      <Avatar name={name || 'U'} className="w-14 h-14" />
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-3">
      <Input label="Full name" value={name} onValueChange={setName} classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <Input label="Email" type="email" value={email} onValueChange={setEmail} classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      </div>
      </div>
      </CardBody>
      <CardFooter className="p-4 pt-0 flex justify-end">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Save profile</Button>
      </CardFooter>
      </Card>

      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-4 pb-0">
      <h2 className="text-[var(--color-text)] text-base font-semibold">Preferences</h2>
      </CardHeader>
      <CardBody className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
      <Select label="Currency" selectedKeys={currency ? [currency] : []} onSelectionChange={(keys) => setCurrency(Array.from(keys)[0] || "")} classNames={{ trigger: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12", popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl", label: "text-[var(--color-text)]" }}>
      <SelectItem key="USD" className="text-[var(--color-text)]">USD</SelectItem>
      <SelectItem key="EUR" className="text-[var(--color-text)]">EUR</SelectItem>
      <SelectItem key="GBP" className="text-[var(--color-text)]">GBP</SelectItem>
      </Select>
      <Select label="First day of week" selectedKeys={weekStart ? [weekStart] : []} onSelectionChange={(keys) => setWeekStart(Array.from(keys)[0] || "")} classNames={{ trigger: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12", popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl", label: "text-[var(--color-text)]" }}>
      <SelectItem key="Sun" className="text-[var(--color-text)]">Sunday</SelectItem>
      <SelectItem key="Mon" className="text-[var(--color-text)]">Monday</SelectItem>
      </Select>
      <div className="flex items-center gap-3 md:col-span-2">
      <Switch isSelected={emailAlerts} onValueChange={setEmailAlerts} size="sm" classNames={{ thumb: "text-[var(--color-text)]" }}>
      <span className="text-[var(--color-text)] text-sm">Email alerts</span>
      </Switch>
      <Switch isSelected={weeklySummary} onValueChange={setWeeklySummary} size="sm" classNames={{ thumb: "text-[var(--color-text)]" }}>
      <span className="text-[var(--color-text)] text-sm">Weekly summary</span>
      </Switch>
      </div>
      </CardBody>
      <CardFooter className="p-4 pt-0 flex justify-end">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Save preferences</Button>
      </CardFooter>
      </Card>
      </>
  <>
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-4 pb-0 flex items-center justify-between">
      <h2 className="text-[var(--color-text)] text-base font-semibold">Notifications</h2>
      <Badge content="3" color="secondary" />
      </CardHeader>
      <CardBody className="p-2">
      <Listbox aria-label="Notifications" className="text-[var(--color-text)]">
      <ListboxItem key="spend" endContent={<Switch isSelected={notif.spend} onValueChange={(v)=>setNotif({...notif, spend:v})} size="sm" classNames={{ thumb: 'text-[var(--color-text)]' }} />}>Spending alerts</ListboxItem>
      <ListboxItem key="budget" endContent={<Switch isSelected={notif.budget} onValueChange={(v)=>setNotif({...notif, budget:v})} size="sm" classNames={{ thumb: 'text-[var(--color-text)]' }} />}>Budget threshold</ListboxItem>
      <ListboxItem key="weekly" endContent={<Switch isSelected={notif.weekly} onValueChange={(v)=>setNotif({...notif, weekly:v})} size="sm" classNames={{ thumb: 'text-[var(--color-text)]' }} />}>Weekly summary</ListboxItem>
      </Listbox>
      </CardBody>
      <CardFooter className="p-4 pt-0 flex justify-end">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Save</Button>
      </CardFooter>
      </Card>

      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-4 pb-0 flex items-center justify-between">
      <h2 className="text-[var(--color-text)] text-base font-semibold">Subscription</h2>
      <Chip className="rounded-xl bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]">Free</Chip>
      </CardHeader>
      <CardBody className="p-4">
      <p className="text-[var(--color-text)]/80 text-sm">Upgrade to unlock unlimited reports and advanced analytics.</p>
      </CardBody>
      <CardFooter className="p-4 pt-0">
      <Button className="rounded-xl bg-[var(--color-accent)] text-[var(--color-text)]">Upgrade</Button>
      </CardFooter>
      </Card>
      </>
      </div>
    </div>
  );
}
