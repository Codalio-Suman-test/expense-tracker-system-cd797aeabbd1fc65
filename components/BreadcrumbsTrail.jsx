
        import React from "react";
import { Breadcrumbs, BreadcrumbItem } from "@heroui/react";
        export default function BreadcrumbsTrail({ items = [] }) {
        return (
            <Breadcrumbs className="text-[var(--color-text)]" itemClasses={{ separator: "text-[var(--color-text)]/60" }}>
    {items.map((it, idx) => (
    <BreadcrumbItem key={`bc-${idx}`} className="text-[var(--color-text)]">{it}</BreadcrumbItem>
    ))}
    </Breadcrumbs>
        );
        }
