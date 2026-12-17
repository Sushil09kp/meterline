CREATE TABLE IF NOT EXISTS usage (
  day   date    NOT NULL,
  key   text    NOT NULL,
  count integer NOT NULL DEFAULT 0,
  PRIMARY KEY (day, key)
);

CREATE TABLE IF NOT EXISTS reports (
  id              text PRIMARY KEY,
  inputs          jsonb       NOT NULL,
  monthly_savings numeric     NOT NULL,
  created_at      timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS leads (
  id         serial PRIMARY KEY,
  email      text        NOT NULL,
  company    text,
  role       text,
  spend_band text,
  report_id  text REFERENCES reports (id),
  created_at timestamptz NOT NULL DEFAULT now()
);
