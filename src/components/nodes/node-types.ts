import type { TimelineNode } from "@/lib/schemas/claim";

export type NodeComponentProps<TNode extends TimelineNode = TimelineNode> = {
  node: TNode;
};
