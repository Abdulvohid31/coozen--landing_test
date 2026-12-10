import {
  type Lead,
  type LeadDelivery,
  LeadDeliveryError,
} from "@/lib/server/lead-delivery";

const TELEGRAM_TEXT_LIMIT = 4000;
const TELEGRAM_TIMEOUT_MS = 8000;

function formatLead(lead: Lead): string {
  const header = [
    lead.kind,
    `locale: ${lead.locale}`,
    `received: ${lead.receivedAt.toISOString()}`,
  ];
  const body = Object.entries(lead.fields)
    .filter(([, value]) => value !== undefined)
    .map(([key, value]) => `${key}: ${String(value)}`);

  return [...header, "", ...body].join("\n").slice(0, TELEGRAM_TEXT_LIMIT);
}

export function createTelegramDelivery(): LeadDelivery {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    throw new LeadDeliveryError("Telegram delivery is not configured");
  }

  return {
    async deliver(lead) {
      let response: Response;
      try {
        response = await fetch(
          `https://api.telegram.org/bot${token}/sendMessage`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ chat_id: chatId, text: formatLead(lead) }),
            signal: AbortSignal.timeout(TELEGRAM_TIMEOUT_MS),
            cache: "no-store",
          },
        );
      } catch {
        // The original error may embed the request URL, which contains the token.
        throw new LeadDeliveryError("Telegram request failed");
      }
      if (!response.ok) {
        throw new LeadDeliveryError(`Telegram responded ${response.status}`);
      }
    },
  };
}
