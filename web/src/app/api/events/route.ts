import { NextRequest, NextResponse } from "next/server";
import {
  detectBotAndDevice,
  extractClientIp,
  extractGeo,
  hashClientIp,
} from "@/lib/bot-filter";
import { checkRateLimit } from "@/lib/rate-limit";
import { getSupabaseServerClient } from "@/lib/supabase-server";
import { eventPayloadSchema, MAX_EVENT_PAYLOAD_BYTES } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const declaredLength = Number.parseInt(contentLengthHeader, 10);
    if (
      Number.isFinite(declaredLength) &&
      declaredLength > MAX_EVENT_PAYLOAD_BYTES
    ) {
      return NextResponse.json(
        { error: "Payload exceeds 8 KB limit" },
        { status: 413 },
      );
    }
  }

  let rawBody = "";
  try {
    rawBody = await request.text();
  } catch {
    return NextResponse.json(
      { error: "Unable to read request body" },
      { status: 400 },
    );
  }

  if (Buffer.byteLength(rawBody, "utf8") > MAX_EVENT_PAYLOAD_BYTES) {
    return NextResponse.json(
      { error: "Payload exceeds 8 KB limit" },
      { status: 413 },
    );
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawBody);
  } catch {
    return NextResponse.json(
      { error: "Invalid event payload", details: "Malformed JSON body" },
      { status: 400 },
    );
  }

  const parsed = eventPayloadSchema.safeParse(parsedJson);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Invalid event payload",
        details: parsed.error.flatten(),
      },
      { status: 400 },
    );
  }

  const clientIp = extractClientIp(request.headers);
  const ipHash = hashClientIp(clientIp);
  const rateLimit = checkRateLimit(ipHash);

  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: "Too many requests" },
      {
        status: 429,
        headers: {
          "Retry-After": "10",
        },
      },
    );
  }

  const { userAgent, isBot, deviceType } = detectBotAndDevice(
    request.headers.get("user-agent"),
  );
  const { countryCode, city } = extractGeo(request.headers);
  const payload = parsed.data;

  const enrichedEvent = {
    event_id: payload.event_id,
    session_id: payload.session_id,
    event_name: payload.event_name,
    page_path: payload.page_path,
    target_id: payload.target_id ?? null,
    referrer: payload.referrer ?? null,
    country_code: countryCode,
    city,
    device_type: deviceType,
    user_agent: userAgent,
    ip_hash: ipHash,
    is_bot: isBot,
    client_ts: payload.client_ts,
    ingested_at: new Date().toISOString(),
    metadata: payload.metadata ?? {},
  };

  const supabase = getSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Telemetry backend unavailable" },
      { status: 503 },
    );
  }

  try {
    const { data, error } = await supabase.rpc("rpc_ingest_web_event", {
      p_event: enrichedEvent,
    });

    if (error || !data) {
      return NextResponse.json(
        { error: "Telemetry backend unavailable" },
        { status: 503 },
      );
    }

    const rpcResult = data as { deduplicated?: boolean };

    return NextResponse.json(
      {
        status: "accepted",
        event_id: payload.event_id,
        deduplicated: Boolean(rpcResult.deduplicated),
      },
      { status: 202 },
    );
  } catch {
    return NextResponse.json(
      { error: "Telemetry backend unavailable" },
      { status: 503 },
    );
  }
}
