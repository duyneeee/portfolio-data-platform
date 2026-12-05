-- Failable test: ensure every session_id follows the canonical sess_<token> contract
SELECT
  event_id,
  session_id
FROM {{ source('raw', 'web_events') }}
WHERE session_id !~ '^sess_[a-zA-Z0-9_-]{4,40}$'
