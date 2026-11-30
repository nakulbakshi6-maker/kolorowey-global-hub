CREATE TABLE public.playbook_leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  campaign text NOT NULL,
  first_name text NOT NULL,
  last_name text NOT NULL,
  email text NOT NULL,
  company text NOT NULL,
  job_title text,
  company_type text NOT NULL,
  monthly_traffic text,
  message text NOT NULL,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_term text,
  utm_content text,
  page_url text,
  notification_sent boolean NOT NULL DEFAULT false
);
GRANT ALL ON public.playbook_leads TO service_role;
ALTER TABLE public.playbook_leads ENABLE ROW LEVEL SECURITY;
CREATE INDEX playbook_leads_created_at_idx ON public.playbook_leads (created_at DESC);