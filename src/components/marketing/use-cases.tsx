"use client";

import {
  Briefcase,
  Headphones,
  Users2,
  Settings2,
  ArrowRight,
  PlayCircle,
} from "lucide-react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useDemoDialog } from "@/components/marketing/demo-dialog";
import { cn } from "@/lib/utils";

const cases = [
  {
    icon: Briefcase,
    title: "Sales Agent",
    headline: "Qualify, reply, follow up, 24/7, in your voice.",
    bullets: [
      "Score inbound leads and draft replies for approval",
      "Draft proposals grounded on past closed-won deals",
      "Update your CRM and book the meeting",
    ],
    proof: "Capability: qualify, draft, book, not a published customer result",
    accent:
      "hover:border-brand/40 hover:ring-brand/15",
    glow: "from-brand/35",
  },
  {
    icon: Headphones,
    title: "Support Agent",
    headline: "Resolve tier-1, escalate only what matters.",
    bullets: [
      "Triage tickets by priority, sentiment and SLA",
      "Draft answers grounded in your documents",
      "Escalate intelligently, not when the queue is long",
    ],
    proof: "Capability: grounded tier-1 drafts",
    accent:
      "hover:border-brand/40 hover:ring-brand/15",
    glow: "from-brand/35",
  },
  {
    icon: Settings2,
    title: "Ops Agent",
    headline: "Take the repetitive requests off your team.",
    bullets: [
      "Internal requests routed and resolved on-policy",
      "SOPs and runbooks executed end-to-end",
      "Vendor + procurement triage in Slack and Teams",
    ],
    proof: "Capability: run SOPs and internal requests, no claimed hours SLA",
    accent:
      "hover:border-brand/40 hover:ring-brand/15",
    glow: "from-brand/35",
  },
  {
    icon: Users2,
    title: "Finance + Analyst",
    headline: "Close the books faster. Brief the board weekly.",
    bullets: [
      "Invoice OCR, PO matching and approval routing",
      "Variance analysis the second numbers land",
      "Board-ready briefings drafted every Monday",
    ],
    proof: "Capability: invoice match and Monday briefings, not a customer result",
    accent:
      "hover:border-brand/40 hover:ring-brand/15",
    glow: "from-brand/35",
  },
];

export function UseCases() {
  const open = useDemoDialog((s) => s.openDialog);

  return (
    <section
      id="workflows"
      className="section-marketing border-border bg-secondary/35"
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="marketing-eyebrow">Deep-dive use cases</p>
          <h2 className="marketing-headline">
            One platform. Every department. Measurable outcomes.
          </h2>
          <p className="marketing-sub">
            Hire the agent your pain demands first, then expand the footprint.
            We do not publish a claimed ROI.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
          {cases.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.42, delay: i * 0.05 }}
            >
              <Card
                className={cn(
                  "group relative h-full overflow-hidden border bg-card/95 p-7 shadow-sm ring-1 ring-transparent transition-colors duration-300 hover:-translate-y-0.5 hover:shadow-lg",
                  c.accent
                )}
              >
                <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand/10 text-brand shadow-inner ring-1 ring-brand/15">
                      <c.icon className="h-6 w-6" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-muted-foreground">
                        {c.title}
                      </p>
                      <h3 className="mt-1.5 text-xl font-semibold leading-snug tracking-tight">
                        {c.headline}
                      </h3>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="shrink-0 gap-1 text-brand hover:bg-brand/10 hover:text-brand"
                    onClick={() => open(`use-case-${c.title}`)}
                  >
                    <PlayCircle className="h-3.5 w-3.5" />
                    See demo flow
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Button>
                </div>

                <ul className="relative mt-6 space-y-3 border-t border-border pt-6">
                  {c.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-[15px]">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                      <span className="leading-relaxed text-muted-foreground">
                        {b}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="relative mt-7 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/70 px-4 py-2 text-xs font-medium text-muted-foreground backdrop-blur-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
                  </span>
                  {c.proof}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
