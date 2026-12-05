-- Failable test: ensure every ingested page_path conforms to the application's route whitelist
SELECT
  event_id,
  page_path
FROM {{ source('raw', 'web_events') }}
WHERE page_path !~ '^/(|projects(/[a-z0-9-]+)?|analytics|dbt-docs(/.*)?)$'
