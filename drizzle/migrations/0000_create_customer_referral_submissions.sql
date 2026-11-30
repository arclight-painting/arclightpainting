CREATE TABLE public.customer_referral_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  referrer_name text NOT NULL CHECK (char_length(referrer_name) BETWEEN 1 AND 100),
  referrer_email text NOT NULL CHECK (char_length(referrer_email) BETWEEN 3 AND 255),
  referrer_phone text NOT NULL CHECK (char_length(referrer_phone) BETWEEN 10 AND 30),
  project_service text NOT NULL CHECK (project_service IN ('Interior Painting', 'Exterior Painting', 'Cabinet Refinishing', 'Drywall Repair', 'Popcorn Ceiling Removal', 'Pressure Washing', 'Commercial Painting', 'One Day Painting', 'Color Consultation')),
  project_details text NOT NULL CHECK (char_length(project_details) BETWEEN 1 AND 5000)
);
GRANT ALL ON public.customer_referral_submissions TO service_role;
ALTER TABLE public.customer_referral_submissions ENABLE ROW LEVEL SECURITY;
-- No visitor access policies: only the server's privileged connection may access submissions.
