REVOKE ALL ON public.customer_referral_submissions FROM anon, authenticated;
GRANT ALL ON public.customer_referral_submissions TO service_role;