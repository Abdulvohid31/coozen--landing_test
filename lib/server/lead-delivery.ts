import type { LeadKind } from "@/lib/schemas/guard.schema";

export type LeadFieldValue = string | number | boolean | undefined;

export interface Lead {
  kind: LeadKind;
  locale: string;
  receivedAt: Date;
  fields: Record<string, LeadFieldValue>;
}

// Resolves when the lead reached its destination; rejects otherwise.
export interface LeadDelivery {
  deliver(lead: Lead): Promise<void>;
}

export class LeadDeliveryError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "LeadDeliveryError";
  }
}
