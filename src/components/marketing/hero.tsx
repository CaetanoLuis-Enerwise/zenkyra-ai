"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  CalendarCheck,
  CheckCircle2,
  ShieldCheck,
  Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDemoDialog } from "@/components/marketing/demo-dialog";

export function Hero() {
  const open = useDemoDialog((s) => s.openDialog);
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.4] mask-fade-b" />
      <div className="container relative grid gap-14 py-24 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16 lg:py-36 xl:py-[10rem]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm"
          >
            <span>EU-first. Private knowledge, your tenant.</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="mt-8 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-[64px]"
          >
            Hire your first
            <span className="block text-brand-600 dark:text-brand-400">
              digital workforce.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-6 max-w-xl text-balance text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            Zenkyra AI gives companies autonomous AI agents that reduce workload, increase speed and scale operations, privately, in your tenant. We do not publish a claimed ROI or uptime SLA.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <Button
              size="xl"
              onClick={() => open("hero")}
              className="group relative overflow-hidden"
            >
              <CalendarCheck className="h-4 w-4" />
              Book Executive Demo
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
            <Button size="xl" variant="outline" onClick={() => open("hero", "pilot")}>
              Start €149 pilot
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4"
          >
            <span className="inline-flex w-fit items-center rounded-full border border-brand/25 bg-brand/5 px-3 py-1 text-xs font-semibold text-brand">
              Paid pilot · invoice
            </span>
            <p className="text-xs text-muted-foreground">
              14-day paid technical pilot, €149, invoice. DPA before any customer PDF.
            </p>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground"
          >
            <li className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-brand" />
              No SOC 2 yet. Each company has its own tenant. Document processing uses Google Gemini.
            </li>
            <li className="flex items-center gap-1.5">
              <Building2 className="h-4 w-4 text-brand" />
              Private tenant per company
            </li>
          </motion.ul>
        </div>

        <HeroPreview />
      </div>
    </section>
  );
}

function HeroPreview() {
  const agents = [
    { name: "Sales Agent", status: "active", tasks: "Qualifies leads · drafts follow-ups" },
    { name: "Support Agent", status: "active", tasks: "Answers from your documents" },
    { name: "Ops Agent", status: "active", tasks: "Routes internal requests" },
    { name: "Finance Agent", status: "planned", tasks: "Not in the API yet" },
    { name: "Executive Analyst", status: "planned", tasks: "Not in the API yet" },
  ];
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
      className="relative"
    >
      <div className="rounded-2xl border border-border bg-card shadow-elev transition-colors duration-500 hover:border-brand/25">
        <div className="flex items-center gap-1.5 border-b border-border px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
          <span className="ml-3 text-xs text-muted-foreground">preview · Zenkyra workforce</span>
          <span className="ml-auto inline-flex items-center gap-1 text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            Product preview · demo data
          </span>
        </div>
        <div className="space-y-3 p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-muted-foreground">
              Active workforce
            </p>
            <span className="text-xs text-muted-foreground">3 in the API · 2 planned</span>
          </div>

          <ul className="space-y-1.5">
            {agents.map((a, i) => (
              <motion.li
                key={a.name}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.3 + i * 0.06 }}
                className="relative flex items-center gap-3 overflow-hidden rounded-lg border border-border bg-card/60 px-3 py-2"
              >
                <span className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-card text-foreground/80">
                  <Bot className="h-3.5 w-3.5" />
                </span>
                <div className="relative min-w-0 flex-1">
                  <p className="truncate text-xs font-medium">{a.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{a.tasks}</p>
                </div>
                <span className="relative inline-flex items-center gap-1 text-xs text-muted-foreground">
                  <span className={`h-1.5 w-1.5 rounded-full ${a.status === "active" ? "bg-success" : "bg-muted-foreground/40"}`} />
                  {a.status === "active" ? "Demo" : "Planned"}
                </span>
              </motion.li>
            ))}
          </ul>

          <div className="rounded-lg border border-dashed border-border bg-secondary/40 p-3">
            <p className="text-xs font-semibold text-muted-foreground">
              Sample activity · not a live tenant
            </p>
            <p className="mt-1 flex items-start gap-2 text-xs leading-5">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" />
              <span>
                <b>Sales Agent</b> qualified a sample inbound lead and drafted a follow-up email for human approval.
              </span>
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
