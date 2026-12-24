-- CAL-63 (2026-12-24): close public reads of diagnostic_reports.
-- The policy "Public can view reports by ID" used USING (true), so anyone holding the site's public (anon) key, which
-- every visitor's browser has, could list every report, not just one by its ID. The site no longer reads this table;
-- the edge functions use the service role, which RLS policies do not limit. A report shown to a visitor later should
-- go through an edge function that checks a secret link token, not through an anon policy.
DROP POLICY IF EXISTS "Public can view reports by ID" ON diagnostic_reports;

-- rate_limits holds only hashed identifiers; keep old rows from piling up (run by hand or from a scheduled job):
-- DELETE FROM rate_limits WHERE created_at < NOW() - INTERVAL '7 days';
