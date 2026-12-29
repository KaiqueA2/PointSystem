import { useEffect, useRef } from "react";
import "../../js/graphify-init.js";

export default function GraphifyWrapper({
  nodes = [],
  edges = [],
  id = "graphify-diagram",
  onNodeClick,
  markStudy,
  gateId,
}) {
  const ref = useRef(null);
  const marked = useRef(new Set());

  useEffect(() => {
    const graphify = window.GraphifyInit;
    if (graphify && ref.current)
      graphify.renderFlowDiagram(id, nodes, edges, { width: 900, height: 230 });
    if (!ref.current || (!onNodeClick && !markStudy)) return undefined;
    const container = ref.current;
    const handler = (event) => {
      const target = event.target.closest(".graphify-node");
      if (!target || !container.contains(target)) return;
      const index = Array.from(
        container.querySelectorAll(".graphify-node"),
      ).indexOf(target);
      const nodeId = index >= 0 ? nodes[index]?.id : null;
      if (!nodeId || marked.current.has(nodeId)) return;
      marked.current.add(nodeId);
      nodes[index]?.onClick?.(nodeId);
      onNodeClick?.(nodeId);
      if (markStudy) markStudy(nodeId);
    };
    container.addEventListener("click", handler);
    return () => {
      marked.current.clear();
      container.removeEventListener("click", handler);
    };
  }, [id, onNodeClick, markStudy, gateId]);

  return (
    <div
      ref={ref}
      id={id}
      className="scmvs-diagram"
      aria-label="Diagrama interativo"
    />
  );
}
