"use client";

import type { ReactNode } from "react";
import { CloseIcon } from "./icons";

export type PanelId = "bag" | "search" | "menu";

const find = (id: PanelId) =>
  document.getElementById(`panel-${id}`) as HTMLDialogElement | null;

export function openPanel(id: PanelId) {
  const el = find(id);
  if (el && !el.open) el.showModal();
}
export const closePanel = (id: PanelId) => find(id)?.close();

/** A native modal <dialog>: focus trapping and Escape come from the browser. */
export function Panel({
  id,
  side,
  title,
  children,
}: {
  id: PanelId;
  side: "left" | "right" | "top";
  title: string;
  children: ReactNode;
}) {
  return (
    <dialog
      id={`panel-${id}`}
      aria-labelledby={`panel-${id}-title`}
      className={`panel panel-${side}`}
      onClick={(e) => {
        // A click that lands on the dialog itself is a click on its backdrop.
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      <div className="flex h-full flex-col">
        <div className="flex h-(--header) shrink-0 items-center justify-between pr-2 pl-6">
          <h2 id={`panel-${id}-title`} className="font-display text-xl">{title}</h2>
          <button
            type="button"
            aria-label={`Close ${title.toLowerCase()}`}
            className="grid size-11 place-items-center"
            onClick={() => closePanel(id)}
          >
            <CloseIcon />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
