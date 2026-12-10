import {
  type LeadDelivery,
  LeadDeliveryError,
} from "@/lib/server/lead-delivery";
import { createTelegramDelivery } from "@/lib/server/telegram";

// Used while no destination is configured. Outside production it accepts and
// drops the lead so forms can be exercised locally; in production it fails
// loudly, because a lead that looks delivered but is not is worse than an error.
const disabledDelivery: LeadDelivery = {
  async deliver() {
    if (process.env.NODE_ENV === "production") {
      throw new LeadDeliveryError("Lead delivery is not configured");
    }
  },
};

export function getLeadDelivery(): LeadDelivery {
  switch (process.env.LEAD_DELIVERY) {
    case "telegram":
      return createTelegramDelivery();
    case "log-disabled":
    case undefined:
    case "":
      return disabledDelivery;
    default:
      throw new LeadDeliveryError("Unknown LEAD_DELIVERY value");
  }
}
