"use client";

import { Diagram } from "@/components/diagram";

export function PartsDiagram() {
  return (
    <Diagram
      nodes={[
        {
          id: "you",
          position: { x: 0, y: 0 },
          data: { label: "You", sub: "in the browser", icon: "User" },
        },
        {
          id: "deplo",
          position: { x: 340, y: 0 },
          data: {
            label: "Deplo",
            sub: "the panel",
            icon: "LayoutDashboard",
            art: "dashboard",
            accent: true,
          },
        },
        {
          id: "srv",
          type: "frame",
          position: { x: 310, y: 130 },
          style: { width: 620, height: 150 },
          data: { label: "Each of your servers" },
        },
        {
          id: "agent",
          parentId: "srv",
          position: { x: 30, y: 45 },
          data: {
            label: "Server agent",
            sub: "connects to Deplo",
            icon: "Cpu",
            art: "terminal",
            accent: true,
          },
        },
        {
          id: "apps",
          parentId: "srv",
          position: { x: 350, y: 45 },
          data: {
            label: "Your apps",
            sub: "and their data",
            icon: "Container",
            art: "docker",
          },
        },
      ]}
      edges={[
        {
          id: "e1",
          source: "you",
          target: "deplo",
          sourceHandle: "r",
          targetHandle: "l",
          label: "deploy",
        },
        {
          id: "e2",
          source: "agent",
          target: "deplo",
          sourceHandle: "t",
          targetHandle: "b",
          label: "connects out",
          variant: "flow",
        },
        {
          id: "e3",
          source: "agent",
          target: "apps",
          sourceHandle: "r",
          targetHandle: "l",
          label: "runs",
          variant: "flow",
        },
      ]}
    />
  );
}
