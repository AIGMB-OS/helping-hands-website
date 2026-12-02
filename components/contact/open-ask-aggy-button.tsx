"use client";

import { cn } from "cn";
import type { ReactNode } from "react";

declare global {
  interface Window {
    AskAggy?: {
      open?: (request?: unknown) => void;
      _open?: (parsed: unknown) => void;
      _queue?: unknown[];
      _booted?: boolean;
    };
  }
}

function openAskAggyWidget(buttonLabel?: string) {
  if (typeof window === "undefined") return;

  const button = buttonLabel?.trim().slice(0, 80) || "";
  const request = button ? { button } : "open";
  const askAggy = window.AskAggy;

  if (askAggy && typeof askAggy.open === "function") {
    askAggy.open(request);
    return;
  }

  const stub = (window.AskAggy = askAggy || {});
  stub._queue = Array.isArray(stub._queue) ? stub._queue : [];
  stub._queue.push(request);
}

export function OpenAskAggyButton({
  className,
  children = "Send us a message",
  button,
}: {
  className?: string;
  children?: ReactNode;
  /** Exact Ask Aggy dashboard button label. Omitted opens the widget only. */
  button?: string;
}) {
  return (
    <button
      type="button"
      className={cn("btn btn-primary", className)}
      data-ask-aggy-button={button || "open"}
      onClick={() => openAskAggyWidget(button)}
    >
      {children}
    </button>
  );
}
