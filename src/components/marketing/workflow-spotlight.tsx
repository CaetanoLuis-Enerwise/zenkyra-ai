"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  CircleDollarSign,
  Headphones,
  Settings2,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const flows = [
  {
    icon: Briefcase,
    title: "Revenue acceleration",
    chain: ["Inbound lead", "Sales Agent", "Draft for review"],
    accent: "from-brand/25 via-brand/5 to-transparent",
    ring: "hover:border-brand/35",
  },
  {
    icon: CircleDollarSign,
    title: "Finance velocity",
    chain: ["Invoice upload", "Finance Agent", "Roadmap"],
    accent: "from-brand/25 via-brand/5 to-transparent",
    ring: "hover:border-brand/35",
  },
  {
    icon: Headphones,
    title: "Customer experience",
    chain: ["Ticket text", "Support Agent", "Summary for review"],
    accent: "from-brand/25 via-brand/5 to-transparent",
    ring: "hover:border-brand/35",
  },
  {
    icon: Settings2,
    title: "Operations backbone",
    chain: ["Internal request", "Ops Agent", "Checklist draft"],
    accent: "from-brand/25 via-brand/5 to-transparent",
    ring: "hover:border-brand/35",
  },
];

export function WorkflowSpotlight() {
  return (
    <section className="section-marketing-tight border-border bg-secondary/25">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="marketing-eyebrow">Example workflows</p>
          <h2 className="marketing-headline">
            Jobs a pilot can draft. Not live integrations.
          </h2>
          <p className="marketing-sub">
            These are examples, not customer deployments. There is no visual
            automation builder, and CRM, ERP and helpdesk actions are not built.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {flows.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-24px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
            >
              <Card
                className={cn(
                  "group relative h-full overflow-hidden border bg-card/80 p-5 shadow-sm ring-1 ring-transparent transition-colors duration-300 hover:-translate-y-0.5 hover:shadow-md",
                  f.ring
                )}
              >
                <div className="relative flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                    <f.icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-muted-foreground">
                      Use case
                    </p>
                    <h3 className="mt-1 text-base font-semibold tracking-tight">
                      {f.title}
                    </h3>
                  </div>
                </div>
                <div className="relative mt-5 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                  {f.chain.map((step, j) => (
                    <span key={step} className="flex items-center gap-1.5">
                      {j > 0 && (
                        <ArrowRight className="h-3 w-3 shrink-0 text-brand/70" />
                      )}
                      <span className="rounded-md border border-border bg-secondary/60 px-2 py-0.5 font-medium text-foreground/90">
                        {step}
                      </span>
                    </span>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
