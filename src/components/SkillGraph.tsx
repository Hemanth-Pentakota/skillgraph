"use client";

import dynamic from "next/dynamic";

const ForceGraph2D = dynamic(
  () => import("react-force-graph-2d"),
  { ssr: false }
);

type Connection = {
  developer: string;
  skill: string;
  project: string;
  technology: string;
};

type GraphNode = {
  id: string;
  name: string;
  type: string;
};

type GraphLink = {
  source: string;
  target: string;
};

export default function SkillGraph({
  connections,
}: {
  connections: Connection[];
}) {
  const nodesMap = new Map<string, GraphNode>();
  const linksMap = new Map<string, GraphLink>();

  function addNode(name: string, type: string) {
    const id = `${type}-${name}`;

    if (!nodesMap.has(id)) {
      nodesMap.set(id, {
        id,
        name,
        type,
      });
    }

    return id;
  }

  function addLink(source: string, target: string) {
    const id = `${source}-${target}`;

    if (!linksMap.has(id)) {
      linksMap.set(id, {
        source,
        target,
      });
    }
  }

  connections.forEach((connection) => {
    const developer = addNode(connection.developer, "Developer");
    const skill = addNode(connection.skill, "Skill");
    const project = addNode(connection.project, "Project");
    const technology = addNode(
      connection.technology,
      "Technology"
    );

    addLink(developer, skill);
    addLink(skill, project);
    addLink(project, technology);
  });

  const graphData = {
    nodes: Array.from(nodesMap.values()),
    links: Array.from(linksMap.values()),
  };

  return (
    <div className="mt-6 h-[600px] overflow-hidden rounded-2xl border bg-white shadow-sm">
      <ForceGraph2D
        graphData={graphData}

        nodeLabel={(node: any) =>
          `${node.type}: ${node.name}`
        }

        linkDirectionalArrowLength={6}
        linkDirectionalArrowRelPos={1}
        linkWidth={1.5}

        /*
         * Keep the force simulation running.
         */
        cooldownTicks={Infinity}
        d3AlphaMin={0}
        d3AlphaDecay={0.01}
        d3VelocityDecay={0.3}

        /*
         * Forces
         */

        onNodeClick={(node: any) => {
          console.log("Selected node:", node);
        }}

        /*
         * Draw nodes and labels
         */
        nodeCanvasObject={(node: any, ctx, globalScale) => {
          const label = node.name;

          const fontSize = Math.max(
            10,
            14 / globalScale
          );

          let nodeSize = 7;

          if (node.type === "Developer") {
            nodeSize = 11;
          }

          // Node circle
          ctx.beginPath();

          ctx.arc(
            node.x,
            node.y,
            nodeSize,
            0,
            2 * Math.PI
          );

          if (node.type === "Developer") {
            ctx.fillStyle = "#111827";
          } else if (node.type === "Skill") {
            ctx.fillStyle = "#2563eb";
          } else if (node.type === "Project") {
            ctx.fillStyle = "#16a34a";
          } else {
            ctx.fillStyle = "#9333ea";
          }

          ctx.fill();

          // Node label
          ctx.font = `${fontSize}px Arial`;
          ctx.textAlign = "center";
          ctx.textBaseline = "top";
          ctx.fillStyle = "#111827";

          ctx.fillText(
            label,
            node.x,
            node.y + nodeSize + 4
          );
        }}
      />
    </div>
  );
}