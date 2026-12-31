"use client";

import { useEffect } from "react";
import { finishCheckout } from "@/lib/store";

export function FinishCheckout({ reference }: { reference: string }) {
  useEffect(() => finishCheckout(reference), [reference]);
  return null;
}
