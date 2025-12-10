"use client";

import { LangProvider } from "vern-sdk";
import type { ReactNode } from "react";

export function LangProviderWrapper({ children }: { children: ReactNode }) {
  return <LangProvider>{children}</LangProvider>;
}
