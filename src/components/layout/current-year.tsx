"use client";

/** Rendered in the browser so the copyright year stays right without a redeploy. */
export function CurrentYear() {
  return <span suppressHydrationWarning>{new Date().getFullYear()}</span>;
}
