"use client";

import { useTranslations } from "@fuma-translate/react";
import { Diagram } from "@/components/diagram";

export function PartsDiagram() {
  const t = useTranslations();
  return (
    <Diagram
      nodes={[
        {
          id: "you",
          position: { x: 0, y: 0 },
          data: { label: t("You"), sub: t("in the browser"), icon: "User" },
        },
        {
          id: "deplo",
          position: { x: 340, y: 0 },
          data: {
            label: "Deplo",
            sub: t("the panel"),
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
          data: { label: t("Each of your servers") },
        },
        {
          id: "agent",
          parentId: "srv",
          position: { x: 30, y: 45 },
          data: {
            label: t("Server agent"),
            sub: t("connects to Deplo"),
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
            label: t("Your apps"),
            sub: t("and their data"),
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
          label: t("deploy"),
        },
        {
          id: "e2",
          source: "agent",
          target: "deplo",
          sourceHandle: "t",
          targetHandle: "b",
          label: t("connects out"),
          variant: "flow",
        },
        {
          id: "e3",
          source: "agent",
          target: "apps",
          sourceHandle: "r",
          targetHandle: "l",
          label: t("runs"),
          variant: "flow",
        },
      ]}
    />
  );
}
