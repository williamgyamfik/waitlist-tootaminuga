export type WaitlistEntryType = "customer" | "service-provider";

export interface WaitlistEntry {
  id: string;
  email: string;
  name?: string;
  type: WaitlistEntryType;
  signedUpAt: Date;
  notified?: boolean;
}
