-- Failable test: confirm Silver view never leaks bots or owner/internal traffic
SELECT
  s.event_id
FROM {{ ref('stg_web_events_clean') }} AS s
JOIN {{ source('raw', 'web_events') }} AS r
  ON s.event_id = r.event_id
WHERE r.is_bot = TRUE
   OR LOWER(COALESCE(r.metadata->>'is_internal', 'false')) IN ('true', 't', '1', 'yes', 'y', 'on')
