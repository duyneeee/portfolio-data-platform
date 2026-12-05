-- Failable test: flag any raw event whose client_ts is > 5 minutes ahead of server ingested_at
SELECT
  event_id,
  client_ts,
  ingested_at
FROM {{ source('raw', 'web_events') }}
WHERE client_ts > ingested_at + INTERVAL '5 minutes'
