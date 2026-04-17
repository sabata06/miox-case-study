import { Check } from "lucide-react";

import { InsertNodeButton } from "@/components/claim/insert-node-button";
import { ProcessNode } from "@/components/claim/process-node";
import type { TimelineNode } from "@/lib/schemas/claim";

type SourceNode = Extract<TimelineNode, { origin: "source" }>;
type InsertedNode = Extract<TimelineNode, { origin: "inserted" }>;

export function ProcessTimeline({
  sourceNodes,
  insertedNodes,
}: {
  sourceNodes: SourceNode[];
  insertedNodes: InsertedNode[];
}) {
  return (
    <section className="relative">
      <div className="absolute left-[1.15rem] top-6 hidden h-[calc(100%-3rem)] w-px bg-slate-200 md:block" />
      <div className="space-y-4">
        {sourceNodes.map((node, index) => {
          const additions = insertedNodes
            .filter((item) => item.insertAfterIndex === index)
            .sort((left, right) => left.insertedAt.localeCompare(right.insertedAt));

          return (
            <div key={node.id} className="space-y-4">
              <div className="relative">
                <div className="absolute left-0 top-6 z-10 hidden size-9 items-center justify-center rounded-full border border-primary/15 bg-white text-primary shadow-sm md:flex">
                  <Check className="size-4" />
                </div>
                <div className="md:pl-16">
                  <ProcessNode node={node} />
                </div>
              </div>
              {additions.map((item) => (
                <div key={item.id} className="md:pl-16">
                  <ProcessNode node={item} />
                </div>
              ))}
              <div className="md:pl-16">
                <InsertNodeButton insertAfterIndex={index} />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
