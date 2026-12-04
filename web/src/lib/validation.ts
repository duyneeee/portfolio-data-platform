import { z } from "zod";
import { ALLOWED_EVENTS } from "@/types/telemetry";

export const MAX_EVENT_PAYLOAD_BYTES = 8192;

const metadataValueSchema = z.union([
  z.string().max(256),
  z.number().finite(),
  z.boolean(),
  z.null(),
]);

export const eventPayloadSchema = z.object({
  event_id: z.string().uuid(),
  session_id: z.string().trim().min(4).max(128),
  event_name: z.enum(ALLOWED_EVENTS),
  page_path: z
    .string()
    .trim()
    .min(1)
    .max(512)
    .refine((value) => value.startsWith("/"), {
      message: "page_path must start with '/'",
    }),
  target_id: z.string().trim().max(256).nullish(),
  referrer: z.string().trim().max(1024).nullish(),
  client_ts: z.string().datetime({ offset: true }),
  metadata: z
    .record(z.string().max(64), metadataValueSchema)
    .refine((record) => Object.keys(record).length <= 16, {
      message: "metadata cannot contain more than 16 keys",
    })
    .optional(),
});

export type ValidatedEventPayload = z.infer<typeof eventPayloadSchema>;
