"use client";

import { cn } from "cn";

declare global {
  interface Window {
    AskAggy?: {
      open?: (request?: unknown) => void;
      _open?: (parsed: unknown) => void;
      _queue?: unknown[];
    };
  }
}

function openAskAggyWidget() {
  if (typeof window === "undefined") return;

  const askAggy = window.AskAggy;
  if (askAggy && typeof askAggy.open === "function") {
    askAggy.open("open");
    return;
  }

  const launcher = document.getElementById("afdWidgetLauncher");
  if (launcher instanceof HTMLElement) {
    launcher.click();
    launcher.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
}

export function OpenAskAggyButton({
  className,
  children = "Send us a message",
}: {
  className?: string;
  children?: string;
}) {
  return (
    <button
      type="button"
      className={cn("btn btn-primary", className)}
      onClick={openAskAggyWidget}
    >
      {children}
    </button>
  );
}