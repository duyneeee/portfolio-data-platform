import crypto from "crypto";

const BOT_UA_REGEX =
  /(bot|crawl|spider|slurp|googlebot|bingbot|yandex|baiduspider|duckduckbot|ahrefsbot|semrushbot|facebookexternalhit|twitterbot|linkedinbot|slackbot|discordbot|telegrambot|whatsapp|applebot|petalbot|mediapartners|adsbot|lighthouse|pagespeed|gtmetrix|pingdom|uptimerobot|headlesschrome|phantomjs)/i;

const TABLET_UA_REGEX = /(ipad|tablet|playbook|silk)/i;
const MOBILE_UA_REGEX =
  /(mobile|iphone|ipod|android.*mobile|blackberry|opera mini)/i;

export type DeviceType = "bot" | "tablet" | "mobile" | "desktop" | "unknown";

export function extractClientIp(headers: Headers): string {
  const forwardedFor = headers.get("x-forwarded-for");
  if (forwardedFor) {
    const firstIp = forwardedFor.split(",")[0]?.trim();
    if (firstIp) {
      return firstIp;
    }
  }

  const realIp = headers.get("x-real-ip")?.trim();
  if (realIp) {
    return realIp;
  }

  return "127.0.0.1";
}

export function hashClientIp(ip: string): string {
  const salt = process.env.IP_HASH_SALT ?? "";
  return crypto
    .createHash("sha256")
    .update(`${ip}${salt}`)
    .digest("hex");
}

export function detectBotAndDevice(rawUserAgent: string | null): {
  userAgent: string;
  isBot: boolean;
  deviceType: DeviceType;
} {
  const cleaned = (rawUserAgent ?? "").trim().slice(0, 512);
  const userAgent = cleaned.length > 0 ? cleaned : "UNKNOWN";
  const isBot = userAgent === "UNKNOWN" || BOT_UA_REGEX.test(userAgent);

  let deviceType: DeviceType = "unknown";
  if (isBot) {
    deviceType = "bot";
  } else if (TABLET_UA_REGEX.test(userAgent)) {
    deviceType = "tablet";
  } else if (MOBILE_UA_REGEX.test(userAgent)) {
    deviceType = "mobile";
  } else if (userAgent !== "UNKNOWN") {
    deviceType = "desktop";
  }

  return {
    userAgent,
    isBot,
    deviceType,
  };
}

export function extractGeo(headers: Headers): {
  countryCode: string;
  city: string;
} {
  const rawCountry = headers.get("x-vercel-ip-country")?.trim();
  const countryCode = rawCountry ? rawCountry.slice(0, 16) : "UNKNOWN";

  const rawCity = headers.get("x-vercel-ip-city")?.trim();
  let city = "UNKNOWN";
  if (rawCity) {
    try {
      city = decodeURIComponent(rawCity).slice(0, 128) || "UNKNOWN";
    } catch {
      city = rawCity.slice(0, 128) || "UNKNOWN";
    }
  }

  return { countryCode, city };
}
