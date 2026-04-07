import BreadcrumbsTrail from "../components/BreadcrumbsTrail";
import { Button, Card, CardBody, CardHeader, Input, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, Select, SelectItem, Switch, Tooltip } from "@heroui/react";
import React, { useState } from "react";

export default function Generatereport() {
    const [title, setTitle] = useState("");
    const [format, setFormat] = useState("pdf");
    const [from, setFrom] = useState("");
    const [to, setTo] = useState("");
    const [withCharts, setWithCharts] = useState(true);
    const [open, setOpen] = useState(false);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section className="space-y-4">
      <BreadcrumbsTrail items={["Home", "Reports", "Generate"]} />
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-4 pb-0">
      <h1 className="text-[var(--color-text)] text-lg font-semibold">Generate a custom report</h1>
      </CardHeader>
      <CardBody className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
      <Input label="Title" value={title} onValueChange={setTitle} placeholder="e.g., April 2026 Report" classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <Select label="Format" selectedKeys={format ? [format] : []} onSelectionChange={(keys) => setFormat(Array.from(keys)[0] || "")} classNames={{ trigger: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12", popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl", label: "text-[var(--color-text)]" }}>
      <SelectItem key="pdf" className="text-[var(--color-text)]">PDF</SelectItem>
      <SelectItem key="csv" className="text-[var(--color-text)]">CSV</SelectItem>
      </Select>
      <Input label="From" type="date" value={from} onValueChange={setFrom} classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <Input label="To" type="date" value={to} onValueChange={setTo} classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <div className="md:col-span-2 flex items-center justify-between">
      <Switch isSelected={withCharts} onValueChange={setWithCharts} size="sm" classNames={{ thumb: "text-[var(--color-text)]" }}>
      <span className="text-[var(--color-text)] text-sm">Include charts</span>
      </Switch>
      <div className="flex gap-3">
      <Button variant="bordered" className="rounded-xl border-[var(--color-text)] text-[var(--color-text)]" onPress={() => setOpen(true)}>Preview</Button>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={() => setOpen(true)}>Generate</Button>
      </div>
      </div>
      </CardBody>
      </Card>

      <Modal isOpen={open} onOpenChange={setOpen}>
      <ModalContent className="bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border)]">
      {(onClose) => (
      <>
      <ModalHeader className="text-[var(--color-text)]">{title || 'Report preview'}</ModalHeader>
      <ModalBody>
      <p className="text-[var(--color-text)]/80 text-sm">{format?.toUpperCase() || 'PDF'} • {from || '—'} → {to || '—'} • {withCharts ? 'With' : 'No'} charts</p>
      </ModalBody>
      <ModalFooter>
      <Button variant="light" className="rounded-xl text-[var(--color-text)]" onPress={onClose}>Close</Button>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={onClose}>Export</Button>
      </ModalFooter>
      </>
      )}
      </ModalContent>
      </Modal>
      </section>
          )
      </div>
    </div>
  );
}
